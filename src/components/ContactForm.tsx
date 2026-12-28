"use client";

import { CircleCheck, Mail } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/content";
import { toInternational } from "@/lib/phone";
import Magnetic from "./Magnetic";
import WhatsAppIcon from "./WhatsAppIcon";

const input =
  "mt-2 w-full rounded-xl border-2 border-line bg-raised px-4 py-3 text-lg transition-colors placeholder:text-muted hover:border-contour focus:border-signal focus:outline-none";
const inlineLink = "underline decoration-signal decoration-2 underline-offset-4";

type Status = "idle" | "sending" | "sent" | "opened" | "failed";

/**
 * With `direct`, one press delivers the message to my WhatsApp and the visitor stays on the page.
 * Without it, or if delivery fails, the visitor can send the same text from their own WhatsApp.
 */
export default function ContactForm({ direct }: { direct: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [link, setLink] = useState("");

  const read = () => {
    const data = new FormData(form.current!);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    return { name: get("name"), phone: get("phone"), message: get("message"), website: get("website") };
  };

  const checkPhone = (el: HTMLInputElement) =>
    el.setCustomValidity(
      !el.value || toInternational(el.value) ? "" : "Start with + and your country code, for example +92 300 1234567",
    );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const values = read();
    const url = whatsappLink(`Hi Abuzar, I'm ${values.name}. I'm writing from your portfolio.\n\n${values.message}`);
    setLink(url);
    if (!direct) {
      window.open(url, "_blank", "noopener");
      setStatus("opened");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const reply = await res.json().catch(() => null);
        setError(reply?.error ?? "The message could not be delivered.");
        setStatus("failed");
        return;
      }
      setStatus("sent");
    } catch {
      setError("You seem to be offline.");
      setStatus("failed");
    }
  };

  const sendEmail = () => {
    if (!form.current?.reportValidity()) return;
    const { name, message } = read();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  if (status === "sent") {
    return (
      <div role="status" className="grid content-center justify-items-start gap-4 rounded-2xl border border-line bg-raised p-8">
        <CircleCheck size={48} className="text-signal" />
        <p className="display text-3xl md:text-4xl">Message sent</p>
        <p className="max-w-[40ch] text-lg text-muted">It is on its way to my WhatsApp. I will reply to the number you gave.</p>
        <button type="button" onClick={() => setStatus("idle")} className={`py-2 font-semibold ${inlineLink}`}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} className="grid content-start gap-5">
      <div className={`grid gap-5 ${direct ? "sm:grid-cols-2" : ""}`}>
        <label className="font-semibold">
          Your name
          <input name="name" autoComplete="name" maxLength={80} required className={input} />
        </label>
        {direct && (
          <label className="font-semibold">
            Your WhatsApp number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+92 300 1234567"
              maxLength={40}
              required
              onChange={(e) => checkPhone(e.currentTarget)}
              className={input}
            />
          </label>
        )}
      </div>
      <label className="font-semibold">
        Message
        <textarea name="message" rows={5} maxLength={700} required className={input} />
      </label>
      <label className="absolute -left-[9999px]" aria-hidden>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Magnetic>
          <button
            disabled={status === "sending"}
            className="inline-flex items-center gap-2.5 rounded-full bg-signal px-7 py-3.5 text-lg font-semibold text-on-signal disabled:opacity-60"
          >
            <WhatsAppIcon size={22} />
            {status === "sending" ? "Sending" : direct ? "Send message" : "Send on WhatsApp"}
          </button>
        </Magnetic>
        <Magnetic>
          <button
            type="button"
            onClick={sendEmail}
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-7 py-3 text-lg font-semibold transition-colors hover:bg-ink hover:text-ground"
          >
            <Mail size={20} /> Send by email
          </button>
        </Magnetic>
      </div>
      <p role="status" className="font-medium">
        {(status === "opened" || status === "failed") && (
          <>
            {status === "opened" ? "Press send in WhatsApp to finish. If it did not open, " : `${error} You can also `}
            <a href={link} target="_blank" rel="noopener noreferrer" className={inlineLink}>
              {status === "opened" ? "open the chat here" : "send it from your own WhatsApp"}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
