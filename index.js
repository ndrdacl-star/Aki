// RYU HUB / Demonic Sect key system - Cloudflare Worker
//
// Routes (all JSON):
//   POST /issue        -> creates a single-use key, publishes it as an unlisted Pastebin paste
//   POST /verify       -> { key, userId } consumes the key if valid and the UserId is not blocked
//   GET  /admin/list   -> list UserId statuses            (Authorization: Bearer <ADMIN_KEY>)
//   POST /admin/set    -> { userId, status, note? }       (Authorization: Bearer <ADMIN_KEY>)
//                         status: "active" | "blocked" | "remove"
// Everything else is served from ./public (the dashboard).
//
// Required bindings (see wrangler.jsonc / README steps):
//   KV namespace   RYU_KEYS
//   Secret         ADMIN_KEY
//   Secret         PASTEBIN_API_DEV_KEY

const KEY_TTL_SECONDS = 30 * 60;      // an issued key is valid for 30 minutes
const ISSUE_COOLDOWN_SECONDS = 60;    // one /issue per IP per minute (KV minimum TTL is 60)
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars, no 0/O/1/I
const KEY_REGEX = /^RYU-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const USERID_REGEX = /^[0-9]{1,15}$/;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function fail(status, error) {
  return json({ success: false, error }, status);
}

async function readJson(request) {
  try {
    const text = await request.text();
    if (text.length > 4096) return null;
    const value = text.trim() === "" ? {} : JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function generateKey() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, (b) => KEY_ALPHABET[b % KEY_ALPHABET.length]);
  return `RYU-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
}

// Constant-time string comparison (hashes first so length is not leaked).
async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(String(a))),
    crypto.subtle.digest("SHA-256", enc.encode(String(b))),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function isAdmin(request, env) {
  if (!env.ADMIN_KEY) return false; // fail closed if the secret is not configured
  const header = request.headers.get("Authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  return safeEqual(match[1].trim(), env.ADMIN_KEY);
}

// ---------------------------------------------------------------- /issue
async function handleIssue(request, env) {
  if (!env.RYU_KEYS || !env.PASTEBIN_API_DEV_KEY) {
    return fail(500, "Key server is not configured yet.");
  }

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const cooldownKey = `rl:${ip}`;
  if (await env.RYU_KEYS.get(cooldownKey)) {
    return fail(429, "Too many requests. Wait a moment and try again.");
  }

  const key = generateKey();
  const body = new URLSearchParams({
    api_dev_key: env.PASTEBIN_API_DEV_KEY,
    api_option: "paste",
    api_paste_code: `Your RYU HUB key:\n\n${key}\n\nPaste it into the key window. It is single-use and expires in 30 minutes.`,
    api_paste_name: "RYU HUB Key",
    api_paste_private: "1", // unlisted
    api_paste_expire_date: "1H",
  });

  let pasteUrl;
  try {
    const res = await fetch("https://pastebin.com/api/api_post.php", { method: "POST", body });
    pasteUrl = (await res.text()).trim();
  } catch {
    return fail(502, "Could not create your key link. Try again later.");
  }

  // Pastebin returns plain text; errors start with "Bad API request".
  if (!/^https:\/\/pastebin\.com\/[A-Za-z0-9]+$/.test(pasteUrl)) {
    console.log("Pastebin rejected request:", pasteUrl.slice(0, 120));
    return fail(502, "Could not create your key link. Try again later.");
  }

  await Promise.all([
    env.RYU_KEYS.put(`key:${key}`, JSON.stringify({ created: Date.now() }), { expirationTtl: KEY_TTL_SECONDS }),
    env.RYU_KEYS.put(cooldownKey, "1", { expirationTtl: ISSUE_COOLDOWN_SECONDS }),
  ]);

  return json({ success: true, pasteUrl });
}

// ---------------------------------------------------------------- /verify
async function handleVerify(request, env) {
  if (!env.RYU_KEYS) return fail(500, "Key server is not configured yet.");

  const data = await readJson(request);
  if (!data) return fail(400, "Invalid request.");

  const key = typeof data.key === "string" ? data.key.trim().toUpperCase() : "";
  const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();

  if (!KEY_REGEX.test(key)) return fail(400, "Wrong format. A key looks like RYU-XXXX-XXXX-XXXX.");
  if (!USERID_REGEX.test(userId)) return fail(400, "Outdated script. Please get the latest RYU HUB.");

  const userRaw = await env.RYU_KEYS.get(`user:${userId}`);
  if (userRaw) {
    let record = null;
    try { record = JSON.parse(userRaw); } catch { /* ignore corrupt record */ }
    if (record && record.status === "blocked") {
      return fail(403, "This account has been blocked.");
    }
  }

  const stored = await env.RYU_KEYS.get(`key:${key}`);
  if (!stored) return fail(401, "Key rejected: invalid, expired or already used.");

  // Single use: delete before answering. (KV is eventually consistent, so two
  // simultaneous verifies of the same key could both succeed - acceptable here.)
  await env.RYU_KEYS.delete(`key:${key}`);
  return json({ success: true });
}

// ---------------------------------------------------------------- /admin
async function handleAdmin(request, env, pathname) {
  if (!(await isAdmin(request, env))) return fail(401, "Unauthorized.");
  if (!env.RYU_KEYS) return fail(500, "Storage is not configured.");

  if (pathname === "/admin/list") {
    if (request.method !== "GET") return fail(405, "Method not allowed.");
    const users = [];
    let cursor;
    do {
      const page = await env.RYU_KEYS.list({ prefix: "user:", cursor });
      for (const k of page.keys) {
        const raw = await env.RYU_KEYS.get(k.name);
        if (!raw) continue;
        try {
          users.push({ userId: k.name.slice(5), ...JSON.parse(raw) });
        } catch { /* skip corrupt */ }
      }
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    users.sort((a, b) => (b.updated || 0) - (a.updated || 0));
    return json({ success: true, users });
  }

  if (pathname === "/admin/set") {
    if (request.method !== "POST") return fail(405, "Method not allowed.");
    const data = await readJson(request);
    if (!data) return fail(400, "Invalid request.");

    const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();
    const status = data.status;
    if (!USERID_REGEX.test(userId)) return fail(400, "userId must be digits only.");
    if (!["active", "blocked", "remove"].includes(status)) {
      return fail(400, 'status must be "active", "blocked" or "remove".');
    }

    if (status === "remove") {
      await env.RYU_KEYS.delete(`user:${userId}`);
      return json({ success: true, userId, status: "removed" });
    }

    const note = typeof data.note === "string" ? data.note.slice(0, 100) : "";
    await env.RYU_KEYS.put(`user:${userId}`, JSON.stringify({ status, note, updated: Date.now() }));
    return json({ success: true, userId, status });
  }

  return fail(404, "Not found.");
}

// ---------------------------------------------------------------- router
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    try {
      if (pathname === "/issue" || pathname === "/verify") {
        if (request.method !== "POST") return fail(405, "Method not allowed.");
        return pathname === "/issue" ? await handleIssue(request, env) : await handleVerify(request, env);
      }
      if (pathname.startsWith("/admin/")) {
        return await handleAdmin(request, env, pathname);
      }
    } catch (err) {
      console.log("Unhandled error:", err && err.message);
      return fail(500, "Key server error. Try again later.");
    }

    // Dashboard and any other static file
    return env.ASSETS.fetch(request);
  },
};
