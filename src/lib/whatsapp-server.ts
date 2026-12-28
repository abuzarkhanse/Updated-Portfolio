import "server-only";

const { WHATSAPP_TOKEN, WHATSAPP_PHONE_ID } = process.env;

/** True once the WhatsApp keys are set in Vercel. Until then the form opens WhatsApp instead. */
export const canSendWhatsApp = Boolean(WHATSAPP_TOKEN && WHATSAPP_PHONE_ID);

// Template variables may not contain line breaks, tabs or long runs of spaces.
const oneLine = (s: string) => s.replace(/\s*\n\s*/g, " / ").replace(/\s+/g, " ").trim();

/** Sends the approved template (see README) to the site owner's own WhatsApp. */
export async function sendWhatsApp(to: string, values: string[]) {
  const res = await fetch(`https://graph.facebook.com/v24.0/${WHATSAPP_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "template",
      template: {
        name: process.env.WHATSAPP_TEMPLATE || "portfolio_message",
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en" },
        components: [{ type: "body", parameters: values.map((v) => ({ type: "text", text: oneLine(v) })) }],
      },
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = await res.json().catch(() => null);
    throw new Error(`WhatsApp returned ${res.status}: ${detail?.error?.message ?? "no details"}`);
  }
}
