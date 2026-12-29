"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SendHorizontal, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import portrait from "@/assets/me.jpg";
import { whatsappLink } from "@/lib/content";
import { checkPhone, sendMessage } from "@/lib/send-message";
import Magnetic from "./Magnetic";
import WhatsAppIcon from "./WhatsAppIcon";

const field =
  "w-full rounded-2xl border-2 border-line bg-ground px-4 py-2 placeholder:text-muted focus:border-[#25d366] focus:outline-none";
const theirs = "w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-ground px-4 py-3";
const empty = { name: "", phone: "", message: "", website: "" };

const starters = ["I have a job opening", "I have a project for you", "Just saying hi"];

/**
 * Chat button in the corner. With `direct`, the window delivers the message to my WhatsApp and the
 * visitor stays on the page. Without it, the message opens in the visitor's own WhatsApp.
 */
export default function WhatsAppChat({ direct }: { direct: boolean }) {
  const [open, setOpen] = useState(false);
  // Kept here, not in the window, so closing it by accident does not lose the text.
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const messageBox = useRef<HTMLTextAreaElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // On short screens the reason for a failure would otherwise sit below the fold.
  useEffect(() => {
    if (error) scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [error]);

  const set = (key: keyof typeof empty, value: string) => setValues((v) => ({ ...v, [key]: value }));
  const link = whatsappLink(`Hi Abuzar! ${values.name ? `I'm ${values.name}. ` : ""}${values.message}`);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!direct) {
      window.open(link, "_blank", "noopener");
      setOpen(false);
      return;
    }
    setStatus("sending");
    setError("");
    const problem = await sendMessage(values);
    setError(problem ?? "");
    setStatus(problem ? "idle" : "sent");
  };

  const writeAnother = () => {
    set("message", "");
    setStatus("idle");
  };

  return (
    <div ref={root} className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-chat"
            role="dialog"
            aria-label="Message Abuzar on WhatsApp"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 20 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="absolute right-0 bottom-[calc(100%+0.75rem)] w-[min(21rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl shadow-black/30"
          >
            <div className="flex items-center gap-3 bg-[#075e54] p-4 text-white">
              <span className="size-12 shrink-0 overflow-hidden rounded-full">
                <Image src={portrait} alt="" sizes="96px" className="size-12 origin-[50%_3%] scale-200 object-cover object-[50%_12%]" />
              </span>
              <div>
                <p className="font-bold">Abuzar Khan</p>
                <p className="text-sm">{direct ? "Replies on WhatsApp" : "Chat on WhatsApp"}</p>
              </div>
            </div>
            <div ref={scroller} className="max-h-[calc(100dvh-15rem)] overflow-y-auto p-4">
              <p className={theirs}>Hi! What would you like to talk about?</p>
              {status === "sent" ? (
                <div role="status" className="mt-3 grid gap-3">
                  <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-[#25d366] px-4 py-3 break-words whitespace-pre-wrap text-[#06291a]">
                    {values.message}
                  </p>
                  <p className={theirs}>
                    Thanks, {values.name}! Your message is on its way to my WhatsApp. I will reply to {values.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={writeAnother}
                    className="w-fit py-2 font-semibold underline decoration-[#25d366] decoration-2 underline-offset-4"
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <>
                  {!values.message && (
                    <ul className="mt-3 flex flex-wrap justify-end gap-2">
                      {starters.map((s) => (
                        <li key={s}>
                          <button
                            type="button"
                            onClick={() => {
                              set("message", `${s}. `);
                              messageBox.current?.focus();
                            }}
                            className="rounded-2xl rounded-br-sm border-2 border-line px-3.5 py-1.5 font-medium transition-colors hover:border-[#25d366] active:border-[#25d366]"
                          >
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <form onSubmit={send} className="mt-4 grid gap-2">
                    {direct && (
                      <>
                        <input
                          name="name"
                          aria-label="Your name"
                          placeholder="Your name"
                          autoComplete="name"
                          maxLength={80}
                          required
                          value={values.name}
                          onChange={(e) => set("name", e.target.value)}
                          className={field}
                        />
                        <input
                          name="phone"
                          type="tel"
                          aria-label="Your WhatsApp number with country code"
                          placeholder="WhatsApp, like +92 300 1234567"
                          autoComplete="tel"
                          maxLength={40}
                          required
                          ref={(el) => {
                            if (el) checkPhone(el);
                          }}
                          value={values.phone}
                          onChange={(e) => {
                            checkPhone(e.target);
                            set("phone", e.target.value);
                          }}
                          className={field}
                        />
                        <label className="absolute -left-[9999px]" aria-hidden>
                          Leave this empty
                          <input
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                            value={values.website}
                            onChange={(e) => set("website", e.target.value)}
                          />
                        </label>
                      </>
                    )}
                    <div className="flex items-end gap-2">
                      <textarea
                        ref={messageBox}
                        name="message"
                        rows={2}
                        aria-label="Your message"
                        placeholder="Write a message"
                        maxLength={700}
                        required
                        value={values.message}
                        onChange={(e) => set("message", e.target.value)}
                        className={`${field} min-w-0 flex-1 resize-none`}
                      />
                      <button
                        aria-label={direct ? "Send message" : "Open in WhatsApp"}
                        disabled={status === "sending"}
                        className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-[#06291a] transition-transform hover:scale-110 active:scale-95 disabled:opacity-60"
                      >
                        <SendHorizontal size={20} className={status === "sending" ? "animate-pulse" : ""} />
                      </button>
                    </div>
                    <p role="status" className="text-sm font-medium empty:hidden">
                      {status === "sending" && "Sending"}
                      {error && (
                        <>
                          {error} You can also{" "}
                          <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-[#25d366] decoration-2 underline-offset-4"
                          >
                            send it from your own WhatsApp
                          </a>
                          .
                        </>
                      )}
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Magnetic>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="whatsapp-chat"
          aria-label={open ? "Close chat" : "Chat on WhatsApp"}
          onClick={() => setOpen(!open)}
          className="group flex h-14 min-w-14 items-center justify-center rounded-full bg-[#25d366] px-3.5 text-[#06291a] shadow-lg shadow-black/30"
        >
          {open ? <X size={28} /> : <WhatsAppIcon size={28} />}
          {!open && (
            <span className="max-w-0 overflow-hidden font-semibold whitespace-nowrap transition-[max-width,padding] duration-300 group-hover:max-w-32 group-hover:pr-1.5 group-hover:pl-2.5 group-focus-visible:max-w-32 group-focus-visible:pr-1.5 group-focus-visible:pl-2.5">
              Chat with me
            </span>
          )}
        </button>
      </Magnetic>
    </div>
  );
}
