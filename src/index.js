// RYU HUB / Demonic Sect key system - Cloudflare Worker
2
//
3
// Routes (all JSON):
4
//   POST /issue        -> if WORKINK_LINK is set: returns that Work.ink link (the key is issued only after
5
//                         the player completes it). Otherwise: creates a key + unlisted Pastebin paste.
6
//   GET  /key?token=   -> Work.ink redirect target: validates the token with Work.ink, shows a single-use key
7
//   POST /verify       -> { key, userId } consumes the key if valid and the UserId is not blocked
8
//   GET  /admin/list   -> list UserId statuses            (Authorization: Bearer <ADMIN_KEY>)
9
//   POST /admin/set    -> { userId, status, note? }       (Authorization: Bearer <ADMIN_KEY>)
10
//                         status: "active" | "blocked" | "remove"
11
// Everything else is served from ./public (the dashboard).
12
//
13
// Required bindings (see wrangler.jsonc / README steps):
14
//   KV namespace   RYU_KEYS
15
//   Secret         ADMIN_KEY
16
//   Secret         PASTEBIN_API_DEV_KEY    (only used when WORKINK_LINK is not set)
17
//   Secret         WORKINK_LINK            (optional) e.g. https://work.ink/1234/ryu-hub
18
//   Secret         WORKINK_LINK_ID         (optional but recommended) numeric id of that link
19
const KEY_TTL_SECONDS = 24 * 60 * 60; // an issued key is valid for 24 hours
20
const ISSUE_COOLDOWN_SECONDS = 60;    // one /issue per IP per minute (KV minimum TTL is 60)
21
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars, no 0/O/1/I
22
const KEY_REGEX = /^RYU-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
23
const USERID_REGEX = /^[0-9]{1,15}$/;
24
const WORKINK_LINK_REGEX = /^https:\/\/work\.ink\/[A-Za-z0-9\/_-]+$/;
25
const TOKEN_REGEX = /^[0-9a-fA-F-]{36}$/; // Work.ink tokens are UUID v4
26
function json(data, status = 200, extraHeaders = {}) {
27
  return new Response(JSON.stringify(data), {
28
    status,
29
    headers: {
30
      "Content-Type": "application/json",
31
      "Cache-Control": "no-store",
32
      ...extraHeaders,
33
    },
34
  });
35
}
36
function fail(status, error) {
37
  return json({ success: false, error }, status);
38
}
39
async function readJson(request) {
40
  try {
41
    const text = await request.text();
42
    if (text.length > 4096) return null;
43
    const value = text.trim() === "" ? {} : JSON.parse(text);
44
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
45
  } catch {
46
    return null;
47
  }
48
}
49
function generateKey() {
50
  const bytes = new Uint8Array(12);
51
  crypto.getRandomValues(bytes);
52
  const chars = Array.from(bytes, (b) => KEY_ALPHABET[b % KEY_ALPHABET.length]);
53
  return `RYU-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
54
}
55
// Constant-time string comparison (hashes first so length is not leaked).
56
async function safeEqual(a, b) {
57
  const enc = new TextEncoder();
58
  const [ha, hb] = await Promise.all([
59
    crypto.subtle.digest("SHA-256", enc.encode(String(a))),
60
    crypto.subtle.digest("SHA-256", enc.encode(String(b))),
61
  ]);
62
  const x = new Uint8Array(ha);
63
  const y = new Uint8Array(hb);
64
  let diff = 0;
65
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
66
  return diff === 0;
67
}
68
async function isAdmin(request, env) {
69
  if (!env.ADMIN_KEY) return false; // fail closed if the secret is not configured
70
  const header = request.headers.get("Authorization") || "";
71
  const match = header.match(/^Bearer\s+(.+)$/i);
72
  if (!match) return false;
73
  return safeEqual(match[1].trim(), env.ADMIN_KEY);
74
}
75
// ---------------------------------------------------------------- /issue
76
async function handleIssue(request, env) {
77
  // Work.ink mode: the player must finish the Work.ink checkpoints; /key then issues the key.
78
  if (env.WORKINK_LINK) {
79
    if (!WORKINK_LINK_REGEX.test(env.WORKINK_LINK)) return fail(500, "Key server is not configured yet.");
80
    return json({ success: true, pasteUrl: env.WORKINK_LINK });
81
  }
82
  if (!env.RYU_KEYS || !env.PASTEBIN_API_DEV_KEY) {
83
    return fail(500, "Key server is not configured yet.");
84
  }
85
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
86
  const cooldownKey = `rl:${ip}`;
87
  if (await env.RYU_KEYS.get(cooldownKey)) {
88
    return fail(429, "Too many requests. Wait a moment and try again.");
89
  }
90
  const key = generateKey();
91
  const body = new URLSearchParams({
92


    api_dev_key: env.PASTEBIN_API_DEV_KEY,
93
    api_option: "paste",
94
    api_paste_code: `Your RYU HUB key:\n\n${key}\n\nPaste it into the key window. It is single-use and expires in 24 hours.`,
95
    api_paste_name: "RYU HUB Key",
96
    api_paste_private: "1", // unlisted
97
    api_paste_expire_date: "1D",
98
  });
99
  let pasteUrl;
100
  try {
101
    const res = await fetch("https://pastebin.com/api/api_post.php", { method: "POST", body });
102
    pasteUrl = (await res.text()).trim();
103
  } catch {
104
    return fail(502, "Could not create your key link. Try again later.");
105
  }
106
  // Pastebin returns plain text; errors start with "Bad API request".
107
  if (!/^https:\/\/pastebin\.com\/[A-Za-z0-9]+$/.test(pasteUrl)) {
108
    console.log("Pastebin rejected request:", pasteUrl.slice(0, 120));
109
    return fail(502, "Could not create your key link. Try again later.");
110
  }
111
  await Promise.all([
112
    env.RYU_KEYS.put(`key:${key}`, JSON.stringify({ created: Date.now() }), { expirationTtl: KEY_TTL_SECONDS }),
113
    env.RYU_KEYS.put(cooldownKey, "1", { expirationTtl: ISSUE_COOLDOWN_SECONDS }),
114
  ]);
115
  return json({ success: true, pasteUrl });
116
}
117
// ---------------------------------------------------------------- /key (Work.ink landing page)
118
function escapeHtml(text) {
119
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
120
}
121
function keyPage(status, title, body, extra = "") {
122
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
123
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
124
<title>RYU HUB Key</title>
125
<style>
126
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0e0b14;color:#ece6f5;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color-scheme:dark}
127
  .box{max-width:460px;width:100%;margin:16px;padding:24px;background:#17121f;border:1px solid #2c2340;border-radius:14px;text-align:center}
128
  h1{font-size:20px;margin:0 0 8px}p{color:#9a8fb0;margin:8px 0}
129
  .key{font:700 22px ui-monospace,Menlo,Consolas,monospace;letter-spacing:1px;background:#0e0b14;border:1px solid #2c2340;border-radius:10px;padding:14px;margin:16px 0;user-select:all;word-break:break-all}
130
  button{padding:10px 16px;border:0;border-radius:8px;background:#8b5cf6;color:#fff;font:inherit;font-weight:600;cursor:pointer}
131
  small{display:block;margin-top:16px;color:#6b6180}
132
</style></head><body><div class="box"><h1>${escapeHtml(title)}</h1>${body}${extra}</div></body></html>`;
133
  return new Response(html, {
134
    status,
135
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
136
  });
137
}
138
async function handleKeyPage(request, env) {
139
  const bad = (msg) => keyPage(400, "Key link problem", `<p>${escapeHtml(msg)}</p>`);
140
  if (!env.RYU_KEYS || !env.WORKINK_LINK) return keyPage(500, "Not configured", "<p>The key server is not configured yet.</p>");
141
  const token = (new URL(request.url).searchParams.get("token") || "").trim();
142
  if (!TOKEN_REGEX.test(token)) return bad("Missing or invalid token. Go back to RYU HUB and press Get Key again.");
143
  const copyUi = (key) => `<p>Copy this key and paste it into RYU HUB.</p><div class="key" id="k">${escapeHtml(key)}</div>
144
<button type="button" id="c">Copy key</button><p>Single-use. Expires in 24 hours.</p>
145
<script>document.getElementById("c").addEventListener("click",function(){var t=document.getElementById("k").textContent;
146
if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){document.getElementById("c").textContent="Copied!"},function(){})}});</script>`;
147
  // Refreshing the page shows the same key instead of burning a new Work.ink token.
148
  const existing = await env.RYU_KEYS.get(`wt:${token}`);
149
  if (existing && KEY_REGEX.test(existing)) return keyPage(200, "Your RYU HUB key", copyUi(existing));
150
  let result;
151
  try {
152
    const res = await fetch(`https://work.ink/_api/v2/token/isValid/${token}?deleteToken=1`);
153
    result = await res.json();
154
  } catch {
155
    return keyPage(502, "Key link problem", "<p>Could not reach the verification service. Try again in a moment.</p>");
156
  }
157
  if (!result || result.valid !== true) {
158
    return bad("This link is invalid or already used. Go back to RYU HUB and press Get Key again.");
159
  }
160
  // Work.ink returns details about the link that produced the token (field layout may vary).
161
  const info = (result.info && typeof result.info === "object") ? result.info : result;
162
  const linkId = info.linkId !== undefined ? String(info.linkId) : "";
163
  // Anyone can create their own Work.ink link pointing at this site. Pin tokens to YOUR link.
164
  if (env.WORKINK_LINK_ID && linkId !== String(env.WORKINK_LINK_ID).trim()) {
165
    return bad("This token did not come from the official RYU HUB link.");
166
  }
167
  const key = generateKey();
168
  await Promise.all([
169
    env.RYU_KEYS.put(`key:${key}`, JSON.stringify({ created: Date.now(), via: "workink" }), { expirationTtl: KEY_TTL_SECONDS }),
170
    env.RYU_KEYS.put(`wt:${token}`, key, { expirationTtl: KEY_TTL_SECONDS }),
171
  ]);
172
  // Show the link id so the owner can copy it into WORKINK_LINK_ID (harmless to show).
173
  const extra = !env.WORKINK_LINK_ID && linkId ? `<small>Link ID: ${escapeHtml(linkId)}</small>` : "";
174
  return keyPage(200, "Your RYU HUB key", copyUi(key), extra);
175
}
176
// ---------------------------------------------------------------- /verify
177
async function handleVerify(request, env) {
178
  if (!env.RYU_KEYS) return fail(500, "Key server is not configured yet.");
179
  const data = await readJson(request);
180
  if (!data) return fail(400, "Invalid request.");
181
  const key = typeof data.key === "string" ? data.key.trim().toUpperCase() : "";
182
  const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();
183
  if (!KEY_REGEX.test(key)) return fail(400, "Wrong format. A key looks like RYU-XXXX-XXXX-XXXX.");
184
  if (!USERID_REGEX.test(userId)) return fail(400, "Outdated script. Please get the latest RYU HUB.");
185
  const userRaw = await env.RYU_KEYS.get(`user:${userId}`);
186
  if (userRaw) {
187
    let record = null;
188
    try { record = JSON.parse(userRaw); } catch { /* ignore corrupt record */ }
189
    if (record && record.status === "blocked") {
190
      return fail(403, "This account has been blocked.");
191
    }
192
  }
193
  const stored = await env.RYU_KEYS.get(`key:${key}`);
194
  if (!stored) return fail(401, "Key rejected: invalid, expired or already used.");
195
  // Single use: delete before answering. (KV is eventually consistent, so two
196
  // simultaneous verifies of the same key could both succeed - acceptable here.)
197
  await env.RYU_KEYS.delete(`key:${key}`);
198
  return json({ success: true });
199
}
200
// ---------------------------------------------------------------- /admin
201
async function handleAdmin(request, env, pathname) {
202
  if (!(await isAdmin(request, env))) return fail(401, "Unauthorized.");
203
  if (!env.RYU_KEYS) return fail(500, "Storage is not configured.");
204
  if (pathname === "/admin/list") {
205
    if (request.method !== "GET") return fail(405, "Method not allowed.");
206
    const users = [];
207
    let cursor;
208
    do {
209
      const page = await env.RYU_KEYS.list({ prefix: "user:", cursor });
210
      for (const k of page.keys) {
211
        const raw = await env.RYU_KEYS.get(k.name);
212
        if (!raw) continue;
213
        try {
214
          users.push({ userId: k.name.slice(5), ...JSON.parse(raw) });
215
        } catch { /* skip corrupt */ }
216
      }
217
      cursor = page.list_complete ? undefined : page.cursor;
218
    } while (cursor);
219
    users.sort((a, b) => (b.updated || 0) - (a.updated || 0));
220
    return json({ success: true, users });
221
  }
222
  if (pathname === "/admin/set") {
223
    if (request.method !== "POST") return fail(405, "Method not allowed.");
224
    const data = await readJson(request);
225
    if (!data) return fail(400, "Invalid request.");
226
    const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();
227
    const status = data.status;
228
    if (!USERID_REGEX.test(userId)) return fail(400, "userId must be digits only.");
229
    if (!["active", "blocked", "remove"].includes(status)) {
230
      return fail(400, 'status must be "active", "blocked" or "remove".');
231
    }
232
    if (status === "remove") {
233
      await env.RYU_KEYS.delete(`user:${userId}`);
234
      return json({ success: true, userId, status: "removed" });
235
    }
236
    const note = typeof data.note === "string" ? data.note.slice(0, 100) : "";
237
    await env.RYU_KEYS.put(`user:${userId}`, JSON.stringify({ status, note, updated: Date.now() }));
238
    return json({ success: true, userId, status });
239
  }
240
  return fail(404, "Not found.");
241
}
242
// ---------------------------------------------------------------- router
243
export default {
244
  async fetch(request, env) {
245
    const { pathname } = new URL(request.url);
246
    try {
247
      if (pathname === "/issue" || pathname === "/verify") {
248
        if (request.method !== "POST") return fail(405, "Method not allowed.");
249
        return pathname === "/issue" ? await handleIssue(request, env) : await handleVerify(request, env);
250
      }
251
      if (pathname === "/key") {
252
        if (request.method !== "GET") return fail(405, "Method not allowed.");
253
        return await handleKeyPage(request, env);
254
      }
255
      if (pathname.startsWith("/admin/")) {
256
        return await handleAdmin(request, env, pathname);
257
      }
258
    } catch (err) {
259
      console.log("Unhandled error:", err && err.message);
260
      return fail(500, "Key server error. Try again later.");
261
    }
262
    // Dashboard and any other static file
263
    return env.ASSETS.fetch(request);
264
  },
265
};
266
