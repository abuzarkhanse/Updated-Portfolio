"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 220, damping: 14, mass: 0.4 };

/** Pulls its child towards the mouse, then springs back. */
export default function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span className="inline-block" onPointerMove={move} onPointerLeave={reset}>
      <motion.span className="inline-block" style={{ x: sx, y: sy }} whileTap={reduced ? undefined : { scale: 0.94 }}>
        {children}
      </motion.span>
    </span>
  );
}
