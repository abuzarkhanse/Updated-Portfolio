import { toInternational } from "./phone";

export type ContactMessage = { name: string; phone: string; message: string; website: string };

/** Delivers a message to my WhatsApp through the site. Returns what went wrong, or null once it is sent. */
export async function sendMessage(values: ContactMessage): Promise<string | null> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (res.ok) return null;
    const reply = await res.json().catch(() => null);
    return reply?.error ?? "The message could not be delivered.";
  } catch {
    return "You seem to be offline.";
  }
}

/** Shows the browser's own hint on a phone field that has no country code. */
export const checkPhone = (el: HTMLInputElement) =>
  el.setCustomValidity(
    !el.value || toInternational(el.value) ? "" : "Start with + and your country code, for example +92 300 1234567",
  );
