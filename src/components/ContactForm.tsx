"use client";

import { Mail } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/content";
import Magnetic from "./Magnetic";
import WhatsAppIcon from "./WhatsAppIcon";

const input =
  "mt-2 w-full rounded-xl border-2 border-line bg-raised px-4 py-3 text-lg transition-colors hover:border-contour focus:border-signal focus:outline-none";

/** Hands the message to WhatsApp or the visitor's mail app, so there is no server that can fail. */
export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [link, setLink] = useState("");

  const compose = () => {
    const data = new FormData(form.current!);
    return { name: String(data.get("name")).trim(), message: String(data.get("message")).trim() };
  };

  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    const { name, message } = compose();
    const url = whatsappLink(`Hi Abuzar, I'm ${name}.\n\n${message}`);
    setLink(url);
    window.open(url, "_blank", "noopener");
  };

  const sendEmail = () => {
    if (!form.current?.reportValidity()) return;
    const { name, message } = compose();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  return (
    <form ref={form} onSubmit={sendWhatsApp} className="grid content-start gap-5">
      <label className="font-semibold">
        Your name
        <input name="name" autoComplete="name" maxLength={100} required className={input} />
      </label>
      <label className="font-semibold">
        Message
        <textarea name="message" rows={5} maxLength={1500} required className={input} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Magnetic>
          <button className="inline-flex items-center gap-2.5 rounded-full bg-signal px-7 py-3.5 text-lg font-semibold text-on-signal">
            <WhatsAppIcon size={22} /> Send on WhatsApp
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
        {link && (
          <>
            Press send in WhatsApp to finish. If it did not open,{" "}
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-signal decoration-2 underline-offset-4"
            >
              open the chat here
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
