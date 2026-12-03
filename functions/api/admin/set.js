
export async function onRequestPost({ request, env }) {
    return new Response("Admin API disabled", { status: 503 });
  // Require Cloudflare Access protection.
  if (!request.headers.get("Cf-Access-Jwt-Assertion")) {
    return new Response("Unauthorized", { status: 401 });
  }

  if (!env.ADMIN_KEY) {
    return new Response("Server configuration error", { status: 500 });
  }

  let data;

  try {
    data = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const userId = String(data.userId || "").trim();
  const status = data.status;

  if (!/^\d+$/.test(userId)) {
    return new Response("Invalid Roblox UserId", { status: 400 });
  }

  if (!["active", "blocked"].includes(status)) {
    return new Response("Invalid status", { status: 400 });
  }

  try {
    const response = await fetch(
      "https://demonic-sect-auth.ndrdacl.workers.dev/admin/set",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.ADMIN_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ userId, status })
      }
    );

    return new Response(await response.text(), {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "application/json"
      }
    });
  } catch {
    return new Response("Authentication service unavailable", {
      status: 502
    });
  }
}
