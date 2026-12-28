"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/content";
import Magnetic from "./Magnetic";

type Status = "idle" | "sending" | "sent" | "failed";

const input =
  "mt-2 w-full rounded-xl border-2 border-line bg-raised px-4 py-3 text-lg transition-colors hover:border-contour focus:border-signal focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`Contact form returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="font-semibold">
        Your name
        <input name="name" autoComplete="name" maxLength={100} required className={input} />
      </label>
      <label className="font-semibold">
        Your email
        <input name="email" type="email" autoComplete="email" maxLength={200} required className={input} />
      </label>
      <label className="font-semibold sm:col-span-2">
        Message
        <textarea name="message" rows={5} maxLength={5000} required className={input} />
      </label>
      <label className="absolute -left-[9999px]" aria-hidden>
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <Magnetic>
          <button
            disabled={status === "sending"}
            className="rounded-full bg-signal px-8 py-3.5 text-lg font-semibold text-on-signal disabled:opacity-60"
          >
            {status === "sending" ? "Sending" : "Send message"}
          </button>
        </Magnetic>
        <p role="status" className="font-medium">
          {status === "sent" && "Message sent. I will reply by email."}
          {status === "failed" && (
            <>
              That did not send. Email me at{" "}
              <a className="underline decoration-signal decoration-2 underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
