/**
 * Cloudflare Pages Function: POST /api/founder/whatsapp
 * Sends real WhatsApp messages to the Founder's phone using Meta WhatsApp Cloud API.
 *
 * Set these 3 Environment Variables in Cloudflare Pages -> Settings -> Environment Variables:
 *   WHATSAPP_PHONE_NUMBER_ID  (from Meta Developer Dashboard -> WhatsApp -> API Setup)
 *   WHATSAPP_ACCESS_TOKEN     (Permanent System User Token)
 *   FOUNDER_WHATSAPP_TO       (Your WhatsApp number with country code, e.g. 9198XXXXXXXX)
 */
export async function onRequestPost(context) {
  try {
    const { title, body, severity = "ALERT", toOverride } = await context.request.json();
    if (!title || !body) {
      return Response.json({ sent: false, error: "title and body required" }, { status: 400 });
    }

    const phoneNumberId = context.env.WHATSAPP_PHONE_NUMBER_ID;
    const accessToken = context.env.WHATSAPP_ACCESS_TOKEN;
    const rawTo = toOverride || context.env.FOUNDER_WHATSAPP_TO || "";
    const to = rawTo.replace(/[^0-9]/g, "");

    if (!phoneNumberId || !accessToken || !to) {
      return Response.json({
        sent: false,
        mode: "PREVIEW_LOCAL",
        message: "WhatsApp Cloud API env vars not set in Cloudflare yet. Showing in-app popup.",
      });
    }

    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: {
          preview_url: false,
          body: `[EasyTrackNow ${severity}]\n${title}\n\n${body}\n— Founder Command Center`,
        },
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return Response.json({ sent: false, status: res.status, error: data }, { status: 502 });
    }
    return Response.json({ sent: true, mode: "LIVE_WHATSAPP", data });
  } catch (err) {
    return Response.json({ sent: false, error: String(err) }, { status: 500 });
  }
}
