"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Largest tilt in degrees. */
  max?: number;
  /** Called with the pointer's horizontal position, 0 to 1. */
  onScrub?: (progress: number) => void;
};

/** A surface that leans towards the mouse or the finger touching it. */
export default function Tilt({ children, className = "", max = 6, onScrub }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--ry", `${(x - 0.5) * 2 * max}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 2 * max}deg`);
    el.style.setProperty("--px", `${x * 100}%`);
    el.style.setProperty("--py", `${y * 100}%`);
    el.dataset.live = "";
    onScrub?.(x);
  };
  const reset = () => {
    const el = ref.current;
    if (!el) return;
    delete el.dataset.live;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerDown={move}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className={`tilt relative ${className}`}
    >
      {children}
    </div>
  );
}
