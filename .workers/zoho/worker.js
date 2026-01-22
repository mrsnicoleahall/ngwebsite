// Cloudflare Worker (module syntax)

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Basic CORS for your Vite frontend
    if (request.method === "OPTIONS") {
      return corsResponse(null, 204);
    }

    try {
      // 1) OAuth callback: exchange code -> tokens
      if (request.method === "GET" && url.pathname === "/zoho/callback") {
        return await handleZohoCallback(url, env);
      }

      // 2) Form endpoints
      if (request.method === "POST" && url.pathname === "/api/leads/contact-message") {
        const body = await request.json();
        return await handleLeadInsert("contact-message", body, env);
      }

      if (request.method === "POST" && url.pathname === "/api/leads/demo-request") {
        const body = await request.json();
        return await handleLeadInsert("demo-request", body, env);
      }

      return corsResponse({ error: "Not found" }, 404);
    } catch (err) {
      return corsResponse({ error: "Server error", detail: String(err?.message || err) }, 500);
    }
  }
};

function corsResponse(data, status = 200) {
  const headers = {
    "Access-Control-Allow-Origin": "*", // tighten later to your domain
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Content-Type": "application/json",
  };
  if (data === null) return new Response(null, { status, headers });
  return new Response(JSON.stringify(data), { status, headers });
}

async function handleZohoCallback(url, env) {
  const code = url.searchParams.get("code");
  if (!code) return corsResponse({ error: "Missing code param" }, 400);

  const tokenUrl = `${env.ZOHO_ACCOUNTS_BASE_URL}/oauth/v2/token`;

  const form = new URLSearchParams();
  form.set("grant_type", "authorization_code");
  form.set("client_id", env.ZOHO_CLIENT_ID);
  form.set("client_secret", env.ZOHO_CLIENT_SECRET);
  form.set("redirect_uri", env.ZOHO_REDIRECT_URI);
  form.set("code", code);

  const resp = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  });

  const data = await resp.json();

  // IMPORTANT:
  // - refresh_token may only appear the first time unless prompt=consent is used again
  // - DO NOT leave this endpoint publicly usable after setup
  return corsResponse({
    message: "Zoho OAuth exchange complete. Copy refresh_token into Cloudflare secret env var ZOHO_REFRESH_TOKEN.",
    tokens: {
      access_token_present: Boolean(data.access_token),
      refresh_token: data.refresh_token || null,
      expires_in_sec: data.expires_in || null,
      raw: data,
    }
  });
}

async function getZohoAccessToken(env) {
  // Optional KV caching if you add env.TOKEN_KV
  const kv = env.TOKEN_KV;

  if (kv) {
    const cached = await kv.get("zoho_access_token", { type: "json" });
    if (cached?.token && cached?.exp && Date.now() < cached.exp) {
      return cached.token;
    }
  }

  if (!env.ZOHO_REFRESH_TOKEN) {
    throw new Error("Missing ZOHO_REFRESH_TOKEN. Run OAuth callback once to obtain it.");
  }

  const tokenUrl = `${env.ZOHO_ACCOUNTS_BASE_URL}/oauth/v2/token`;

  const form = new URLSearchParams();
  form.set("grant_type", "refresh_token");
  form.set("client_id", env.ZOHO_CLIENT_ID);
  form.set("client_secret", env.ZOHO_CLIENT_SECRET);
  form.set("refresh_token", env.ZOHO_REFRESH_TOKEN);

  const resp = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  });

  const data = await resp.json();
  if (!data.access_token) throw new Error(`Failed to refresh Zoho access token: ${JSON.stringify(data)}`);

  // Cache for ~50 minutes if KV exists
  if (kv) {
    const exp = Date.now() + (50 * 60 * 1000);
    await kv.put("zoho_access_token", JSON.stringify({ token: data.access_token, exp }));
  }

  return data.access_token;
}

async function handleLeadInsert(kind, body, env) {
  // Validate minimums
  const fullName = (body.fullName || "").trim();
  const email = (body.email || body.workEmail || "").trim();
  if (!fullName || !email) {
    return corsResponse({ error: "Missing required fields: fullName, email/workEmail" }, 400);
  }

  const { firstName, lastName } = splitName(fullName);

  // Map fields to Zoho Lead fields
  const lead = {
    First_Name: firstName,
    Last_Name: lastName,                 // required
    Email: email,
    Phone: (body.phone || body.phoneNumber || "").trim() || undefined,
    Company: (body.company || body.companyName || "").trim() || "Unknown",
    Description: buildDescription(kind, body),
  };

  // Remove undefined keys
  Object.keys(lead).forEach(k => lead[k] === undefined && delete lead[k]);

  const accessToken = await getZohoAccessToken(env);

  const insertUrl = `${env.ZOHO_CRM_API_BASE_URL}/crm/v2/Leads`;

  const resp = await fetch(insertUrl, {
    method: "POST",
    headers: {
      "Authorization": `Zoho-oauthtoken ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [lead] }),
  });

  const data = await resp.json();

  if (!resp.ok) {
    return corsResponse({ error: "Zoho insert failed", detail: data }, 502);
  }

  return corsResponse({ success: true, kind, zoho: data });
}

function splitName(fullName) {
  const parts = fullName.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return { firstName: parts[0], lastName: parts[0] };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

function buildDescription(kind, body) {
  if (kind === "contact-message") {
    return [
      "Website Contact Message",
      `Message: ${body.message || ""}`,
    ].join("\n");
  }

  if (kind === "demo-request") {
    const times = Array.isArray(body.preferredDemoTime) ? body.preferredDemoTime.join(", ") : (body.preferredDemoTime || "");
    return [
      "Website Demo Request",
      `Users: ${body.numberOfUsers || ""}`,
      `Preferred time: ${times}`,
    ].join("\n");
  }

  return "Website lead";
}
