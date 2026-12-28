"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SendHorizontal, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import portrait from "@/assets/me.jpg";
import { whatsappLink } from "@/lib/content";
import Magnetic from "./Magnetic";
import WhatsAppIcon from "./WhatsAppIcon";

const starters = ["I have a job opening", "I have a project for you", "Just saying hi"];

/** Chat button in the corner. It opens a small window that starts a WhatsApp conversation. */
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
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

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("text")).trim();
    window.open(whatsappLink(text || "Hi Abuzar, I found you through your portfolio."), "_blank", "noopener");
    setOpen(false);
  };

  return (
    <div ref={root} className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-chat"
            role="dialog"
            aria-label="Chat with Abuzar on WhatsApp"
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
                <p className="text-sm">Chat on WhatsApp</p>
              </div>
            </div>
            <div className="p-4">
              <p className="w-fit rounded-2xl rounded-tl-sm bg-ground px-4 py-3">Hi! What would you like to talk about?</p>
              <ul className="mt-4 flex flex-wrap justify-end gap-2">
                {starters.map((s) => (
                  <li key={s}>
                    <a
                      href={whatsappLink(`Hi Abuzar! ${s}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl rounded-br-sm border-2 border-line px-4 py-2 font-medium transition-colors hover:border-[#25d366] active:border-[#25d366]"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
              <form onSubmit={send} className="mt-4 flex gap-2">
                <input
                  name="text"
                  aria-label="Your message"
                  placeholder="Write a message"
                  maxLength={1000}
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded-full border-2 border-line bg-ground px-4 py-2 placeholder:text-muted focus:border-[#25d366] focus:outline-none"
                />
                <button
                  aria-label="Open in WhatsApp"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-[#06291a] transition-transform hover:scale-110 active:scale-95"
                >
                  <SendHorizontal size={20} />
                </button>
              </form>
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
