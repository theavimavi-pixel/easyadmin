/**
 * Cloudflare Pages Function: POST /api/founder/auth
 * Set Cloudflare Environment Variable: FOUNDER_PASSCODE (your unique 8-digit code)
 */
async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function onRequestPost(context) {
  try {
    const { passcode } = await context.request.json();
    if (typeof passcode !== "string" || passcode.length !== 8) {
      return Response.json({ ok: false, error: "Passcode must be 8 characters." }, { status: 400 });
    }
    const configured = context.env.FOUNDER_PASSCODE || "20268899";
    const h1 = await sha256Hex(passcode);
    const h2 = await sha256Hex(configured);
    if (h1 !== h2) {
      return Response.json({ ok: false, error: "Invalid 8-digit Founder passcode." }, { status: 401 });
    }
    return Response.json({ ok: true, mode: context.env.FOUNDER_PASSCODE ? "CLOUDFLARE_ENV" : "DEFAULT_FALLBACK" });
  } catch (err) {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }
}
