"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/pointer";

/**
 * A ring that trails the mouse and grows over anything clickable, with a small
 * label beside it from data-cursor, and a ring that spreads from each touch.
 */
export default function PointerEffects() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    const text = label.current;
    if (!el || !text || prefersReducedMotion()) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let size = 36;
    let target = 36;
    let seen = false;

    const frame = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      size += (target - size) * 0.2;
      el.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px)`;
      el.style.width = el.style.height = `${size}px`;
      const settled = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(target - size) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
      }
      const hit = e.target instanceof Element ? e.target : null;
      const typing = hit?.closest("input, textarea");
      const labelled = hit?.closest<HTMLElement>("[data-cursor]");
      const name = labelled?.dataset.cursor ?? "";
      if (name) text.textContent = name;
      text.style.opacity = name ? "1" : "0";
      el.style.opacity = typing ? "0" : "1";
      target = hit?.closest("a, button") ? 56 : 36;
      wake();
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        size *= 0.7;
        wake();
        return;
      }
      const tap = document.createElement("span");
      tap.className = "tap-ring";
      tap.style.left = `${e.clientX}px`;
      tap.style.top = `${e.clientY}px`;
      tap.onanimationend = () => tap.remove();
      document.body.append(tap);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border-2 border-signal opacity-0 transition-opacity duration-200"
    >
      <span ref={label} className="absolute left-[85%] top-[85%] rounded-full bg-signal px-3 py-1 text-sm font-semibold text-on-signal opacity-0 transition-opacity" />
    </div>
  );
}
