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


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

20
const KEY_TTL_SECONDS = 30 * 60;      // an issued key is valid for 30 minutes
21
const ISSUE_COOLDOWN_SECONDS = 60;    // one /issue per IP per minute (KV minimum TTL is 60)
22
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars, no 0/O/1/I
23
const KEY_REGEX = /^RYU-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
24
const USERID_REGEX = /^[0-9]{1,15}$/;
25
const WORKINK_LINK_REGEX = /^https:\/\/work\.ink\/[A-Za-z0-9\/_-]+$/;
26
const TOKEN_REGEX = /^[0-9a-fA-F-]{36}$/; // Work.ink tokens are UUID v4
27

28
function json(data, status = 200, extraHeaders = {}) {
29
  return new Response(JSON.stringify(data), {
30
    status,
31
    headers: {
32
      "Content-Type": "application/json",
33
      "Cache-Control": "no-store",
34
      ...extraHeaders,
35
    },
36
  });
37
}
38

39
function fail(status, error) {
40
  return json({ success: false, error }, status);
41
}
42

43
async function readJson(request) {
44
  try {
45
    const text = await request.text();
46
    if (text.length > 4096) return null;
47
    const value = text.trim() === "" ? {} : JSON.parse(text);
48
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
49
  } catch {
50
    return null;
51
  }
52
}
53

54
function generateKey() {
55
  const bytes = new Uint8Array(12);
56
  crypto.getRandomValues(bytes);
57
  const chars = Array.from(bytes, (b) => KEY_ALPHABET[b % KEY_ALPHABET.length]);
58
  return `RYU-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
59
}
60

61
// Constant-time string comparison (hashes first so length is not leaked).
62
async function safeEqual(a, b) {
63
  const enc = new TextEncoder();
64
  const [ha, hb] = await Promise.all([
65
    crypto.subtle.digest("SHA-256", enc.encode(String(a))),
66
    crypto.subtle.digest("SHA-256", enc.encode(String(b))),
67
  ]);
68
  const x = new Uint8Array(ha);
69
  const y = new Uint8Array(hb);
70
  let diff = 0;
71
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
72
  return diff === 0;
73
}
74

75
async function isAdmin(request, env) {
76
  if (!env.ADMIN_KEY) return false; // fail closed if the secret is not configured
77
  const header = request.headers.get("Authorization") || "";
78
  const match = header.match(/^Bearer\s+(.+)$/i);
79
  if (!match) return false;
80
  return safeEqual(match[1].trim(), env.ADMIN_KEY);
81
}
82

83
// ---------------------------------------------------------------- /issue
84
async function handleIssue(request, env) {
85
  // Work.ink mode: the player must finish the Work.ink checkpoints; /key then issues the key.
86
  if (env.WORKINK_LINK) {
87
    if (!WORKINK_LINK_REGEX.test(env.WORKINK_LINK)) return fail(500, "Key server is not configured yet.");
88
    return json({ success: true, pasteUrl: env.WORKINK_LINK });
89
  }
90

91
  if (!env.RYU_KEYS || !env.PASTEBIN_API_DEV_KEY) {
92
    return fail(500, "Key server is not configured yet.");
93
  }
94

95
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
96
  const cooldownKey = `rl:${ip}`;
97
  if (await env.RYU_KEYS.get(cooldownKey)) {
98
    return fail(429, "Too many requests. Wait a moment and try again.");
99
  }
100

101
  const key = generateKey();
102
  const body = new URLSearchParams({
103
    api_dev_key: env.PASTEBIN_API_DEV_KEY,
104
    api_option: "paste",
105
    api_paste_code: `Your RYU HUB key:\n\n${key}\n\nPaste it into the key window. It is single-use and expires in 30 minutes.`,
106
    api_paste_name: "RYU HUB Key",
107
    api_paste_private: "1", // unlisted
108
    api_paste_expire_date: "1H",
109
  });
110

111
  let pasteUrl;
112
  try {
113
    const res = await fetch("https://pastebin.com/api/api_post.php", { method: "POST", body });
114
    pasteUrl = (await res.text()).trim();
115
  } catch {
116
    return fail(502, "Could not create your key link. Try again later.");
117
  }
118

119
  // Pastebin returns plain text; errors start with "Bad API request".
120
  if (!/^https:\/\/pastebin\.com\/[A-Za-z0-9]+$/.test(pasteUrl)) {
121
    console.log("Pastebin rejected request:", pasteUrl.slice(0, 120));
122
    return fail(502, "Could not create your key link. Try again later.");
123
  }
124

125
  await Promise.all([
126
    env.RYU_KEYS.put(`key:${key}`, JSON.stringify({ created: Date.now() }), { expirationTtl: KEY_TTL_SECONDS }),
127
    env.RYU_KEYS.put(cooldownKey, "1", { expirationTtl: ISSUE_COOLDOWN_SECONDS }),
128
  ]);
129

130
  return json({ success: true, pasteUrl });
131
}
132

133
// ---------------------------------------------------------------- /key (Work.ink landing page)
134
function escapeHtml(text) {
135
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
136
}
137

138
function keyPage(status, title, body, extra = "") {
139
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
140
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
141
<title>RYU HUB Key</title>
142
<style>
143
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0e0b14;color:#ece6f5;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color-scheme:dark}
144
  .box{max-width:460px;width:100%;margin:16px;padding:24px;background:#17121f;border:1px solid #2c2340;border-radius:14px;text-align:center}
145
  h1{font-size:20px;margin:0 0 8px}p{color:#9a8fb0;margin:8px 0}
146
  .key{font:700 22px ui-monospace,Menlo,Consolas,monospace;letter-spacing:1px;background:#0e0b14;border:1px solid #2c2340;border-radius:10px;padding:14px;margin:16px 0;user-select:all;word-break:break-all}
147
  button{padding:10px 16px;border:0;border-radius:8px;background:#8b5cf6;color:#fff;font:inherit;font-weight:600;cursor:pointer}
148
  small{display:block;margin-top:16px;color:#6b6180}
149
</style></head><body><div class="box"><h1>${escapeHtml(title)}</h1>${body}${extra}</div></body></html>`;
150
  return new Response(html, {
151
    status,
152
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
153
  });
154
}
155

156
async function handleKeyPage(request, env) {
157
  const bad = (msg) => keyPage(400, "Key link problem", `<p>${escapeHtml(msg)}</p>`);
158
  if (!env.RYU_KEYS || !env.WORKINK_LINK) return keyPage(500, "Not configured", "<p>The key server is not configured yet.</p>");
159

160
  const token = (new URL(request.url).searchParams.get("token") || "").trim();
161
  if (!TOKEN_REGEX.test(token)) return bad("Missing or invalid token. Go back to RYU HUB and press Get Key again.");
162

163
  const copyUi = (key) => `<p>Copy this key and paste it into RYU HUB.</p><div class="key" id="k">${escapeHtml(key)}</div>
164
<button type="button" id="c">Copy key</button><p>Single-use. Expires in 30 minutes.</p>
165
<script>document.getElementById("c").addEventListener("click",function(){var t=document.getElementById("k").textContent;
166
if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){document.getElementById("c").textContent="Copied!"},function(){})}});</script>`;
167

168
  // Refreshing the page shows the same key instead of burning a new Work.ink token.
169
  const existing = await env.RYU_KEYS.get(`wt:${token}`);
170
  if (existing && KEY_REGEX.test(existing)) return keyPage(200, "Your RYU HUB key", copyUi(existing));
171

172
  let result;
173
  try {
174
    const res = await fetch(`https://work.ink/_api/v2/token/isValid/${token}?deleteToken=1`);
175
    result = await res.json();
176
  } catch {
177
    return keyPage(502, "Key link problem", "<p>Could not reach the verification service. Try again in a moment.</p>");
178
  }
179

180
  if (!result || result.valid !== true) {
181
    return bad("This link is invalid or already used. Go back to RYU HUB and press Get Key again.");
182
  }
183

184
  // Work.ink returns details about the link that produced the token (field layout may vary).
185
  const info = (result.info && typeof result.info === "object") ? result.info : result;
186
  const linkId = info.linkId !== undefined ? String(info.linkId) : "";
187

188
  // Anyone can create their own Work.ink link pointing at this site. Pin tokens to YOUR link.
189
  if (env.WORKINK_LINK_ID && linkId !== String(env.WORKINK_LINK_ID).trim()) {
190
    return bad("This token did not come from the official RYU HUB link.");
191
  }
192

193
  const key = generateKey();
194
  await Promise.all([
195
    env.RYU_KEYS.put(`key:${key}`, JSON.stringify({ created: Date.now(), via: "workink" }), { expirationTtl: KEY_TTL_SECONDS }),
196
    env.RYU_KEYS.put(`wt:${token}`, key, { expirationTtl: KEY_TTL_SECONDS }),
197
  ]);
198

199
  // Show the link id so the owner can copy it into WORKINK_LINK_ID (harmless to show).
200
  const extra = !env.WORKINK_LINK_ID && linkId ? `<small>Link ID: ${escapeHtml(linkId)}</small>` : "";
201
  return keyPage(200, "Your RYU HUB key", copyUi(key), extra);
202
}
203

204
// ---------------------------------------------------------------- /verify
205
async function handleVerify(request, env) {
206
  if (!env.RYU_KEYS) return fail(500, "Key server is not configured yet.");
207

208
  const data = await readJson(request);
209
  if (!data) return fail(400, "Invalid request.");
210

211
  const key = typeof data.key === "string" ? data.key.trim().toUpperCase() : "";
212
  const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();
213

214
  if (!KEY_REGEX.test(key)) return fail(400, "Wrong format. A key looks like RYU-XXXX-XXXX-XXXX.");
215
  if (!USERID_REGEX.test(userId)) return fail(400, "Outdated script. Please get the latest RYU HUB.");
216

217
  const userRaw = await env.RYU_KEYS.get(`user:${userId}`);
218
  if (userRaw) {
219
    let record = null;
220
    try { record = JSON.parse(userRaw); } catch { /* ignore corrupt record */ }
221
    if (record && record.status === "blocked") {
222
      return fail(403, "This account has been blocked.");
223
    }
224
  }
225

226
  const stored = await env.RYU_KEYS.get(`key:${key}`);
227
  if (!stored) return fail(401, "Key rejected: invalid, expired or already used.");
228

229
  // Single use: delete before answering. (KV is eventually consistent, so two
230
  // simultaneous verifies of the same key could both succeed - acceptable here.)
231
  await env.RYU_KEYS.delete(`key:${key}`);
232
  return json({ success: true });
233
}
234

235
// ---------------------------------------------------------------- /admin
236
async function handleAdmin(request, env, pathname) {
237
  if (!(await isAdmin(request, env))) return fail(401, "Unauthorized.");
238
  if (!env.RYU_KEYS) return fail(500, "Storage is not configured.");
239

240
  if (pathname === "/admin/list") {
241
    if (request.method !== "GET") return fail(405, "Method not allowed.");
242
    const users = [];
243
    let cursor;
244
    do {
245
      const page = await env.RYU_KEYS.list({ prefix: "user:", cursor });
246
      for (const k of page.keys) {
247
        const raw = await env.RYU_KEYS.get(k.name);
248
        if (!raw) continue;
249
        try {
250
          users.push({ userId: k.name.slice(5), ...JSON.parse(raw) });
251
        } catch { /* skip corrupt */ }
252
      }
253
      cursor = page.list_complete ? undefined : page.cursor;
254
    } while (cursor);
255
    users.sort((a, b) => (b.updated || 0) - (a.updated || 0));
256
    return json({ success: true, users });
257
  }
258

259
  if (pathname === "/admin/set") {
260
    if (request.method !== "POST") return fail(405, "Method not allowed.");
261
    const data = await readJson(request);
262
    if (!data) return fail(400, "Invalid request.");
263

264
    const userId = data.userId === undefined || data.userId === null ? "" : String(data.userId).trim();
265
    const status = data.status;
266
    if (!USERID_REGEX.test(userId)) return fail(400, "userId must be digits only.");
267
    if (!["active", "blocked", "remove"].includes(status)) {
268
      return fail(400, 'status must be "active", "blocked" or "remove".');
269
    }
270

271
    if (status === "remove") {
272
      await env.RYU_KEYS.delete(`user:${userId}`);
273
      return json({ success: true, userId, status: "removed" });
274
    }
275

276
    const note = typeof data.note === "string" ? data.note.slice(0, 100) : "";
277
    await env.RYU_KEYS.put(`user:${userId}`, JSON.stringify({ status, note, updated: Date.now() }));
278
    return json({ success: true, userId, status });
279
  }
280

281
  return fail(404, "Not found.");
282
}
283

284
// ---------------------------------------------------------------- router
285
export default {
286
  async fetch(request, env) {
287
    const { pathname } = new URL(request.url);
288

289
    try {
290
      if (pathname === "/issue" || pathname === "/verify") {
291
        if (request.method !== "POST") return fail(405, "Method not allowed.");
292
        return pathname === "/issue" ? await handleIssue(request, env) : await handleVerify(request, env);
293
      }
294
      if (pathname === "/key") {
295
        if (request.method !== "GET") return fail(405, "Method not allowed.");
296
        return await handleKeyPage(request, env);
297
      }
298
      if (pathname.startsWith("/admin/")) {
299
        return await handleAdmin(request, env, pathname);
300
      }
301
    } catch (err) {
302
      console.log("Unhandled error:", err && err.message);
303
      return fail(500, "Key server error. Try again later.");
304
    }
305

306
    // Dashboard and any other static file
307
    return env.ASSETS.fetch(request);
308
  },
309
};
310
