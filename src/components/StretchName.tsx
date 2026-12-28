"use client";

import { useEffect, useRef } from "react";
import { loopWhileVisible, pointer, prefersReducedMotion, trackPointer } from "@/lib/pointer";

const words = ["Abuzar", "Khan"];

/** The name in a variable font. Letters near the pointer get heavier and wider. */
export default function StretchName() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const letters = [...root.querySelectorAll<HTMLElement>(".letter")];
    const pull = letters.map(() => 0);
    const stopPointer = trackPointer();
    const stopLoop = loopWhileVisible(root, (time, dt) => {
      const boxes = letters.map((l) => l.getBoundingClientRect());
      const area = root.getBoundingClientRect();
      const x = pointer.active ? pointer.x : area.left + area.width * (0.5 + 0.6 * Math.sin(time * 0.0007));
      const y = pointer.active ? pointer.y : area.top + area.height * (0.5 + 0.3 * Math.cos(time * 0.0009));
      const reach = Math.max(120, area.height * 0.62);
      const ease = 1 - Math.exp(-dt * 0.01);
      letters.forEach((letter, i) => {
        const b = boxes[i];
        const d = Math.hypot(x - (b.left + b.width / 2), y - (b.top + b.height / 2));
        const goal = Math.max(0, 1 - d / reach);
        const next = pull[i] + (goal - pull[i]) * ease;
        if (Math.abs(next - pull[i]) < 0.0005) return;
        pull[i] = next;
        letter.style.fontVariationSettings = `"wght" ${Math.round(620 + 280 * next)}, "wdth" ${(80 + 45 * next).toFixed(1)}`;
      });
    });
    return () => {
      stopLoop();
      stopPointer();
    };
  }, []);

  return (
    <>
      <span className="sr-only">Abuzar Khan</span>
      <span ref={ref} aria-hidden className="block">
        {words.map((word) => (
          <span key={word} className="block whitespace-nowrap">
            {[...word].map((letter, i) => (
              <span key={i} className="letter">
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
