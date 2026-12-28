"use client";

import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/pointer";

function toggle() {
  const root = document.documentElement;
  const light = root.dataset.theme !== "light";
  if (light) root.dataset.theme = "light";
  else delete root.dataset.theme;
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {
    // Private browsing can refuse storage; the theme still changes for this visit.
  }
}

export default function ThemeToggle() {
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!document.startViewTransition || prefersReducedMotion()) return toggle();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(toggle)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.6, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Switch between dark and light"
      className="grid size-11 place-items-center rounded-full transition-colors hover:text-signal"
    >
      <Sun size={20} className="[[data-theme=light]_&]:hidden" />
      <Moon size={20} className="hidden [[data-theme=light]_&]:block" />
    </button>
  );
}
