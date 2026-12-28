import { site } from "@/lib/content";
import { toInternational } from "@/lib/phone";
import { canSendWhatsApp, sendWhatsApp } from "@/lib/whatsapp-server";

const field = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const fail = (status: number, error: string) => Response.json({ error }, { status });

// Slows down one visitor sending many messages. Each server instance keeps its own count.
const WINDOW = 10 * 60_000;
const LIMIT = 4;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function POST(req: Request) {
  const body: Record<string, unknown> = (await req.json().catch(() => null)) ?? {};

  // Hidden from people, so only bots fill it in. Pretend it worked.
  if (field(body.website, 200)) return Response.json({ ok: true });

  const name = field(body.name, 80);
  const phone = toInternational(field(body.phone, 40));
  const message = field(body.message, 700);
  if (!name || !message) return fail(400, "Please fill in every field.");
  if (!phone) return fail(400, "Please check your WhatsApp number.");

  if (!canSendWhatsApp) return fail(503, "Direct sending is not set up.");
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown")) {
    return fail(429, "You have sent several messages already. Please try again in a few minutes.");
  }

  try {
    await sendWhatsApp(site.whatsapp, [name, phone, message]);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form:", error);
    return fail(502, "The message could not be delivered.");
  }
}
