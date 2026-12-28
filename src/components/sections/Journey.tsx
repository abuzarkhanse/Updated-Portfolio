"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { journey } from "@/lib/content";

const W = 1000;
const H = 260;
const stops = [{ x: 0, h: 0.1 }, ...journey, { x: 1, h: 0.84 }];

/** Height of the route at x, with a dip between each pair of stops. */
function heightAt(x: number) {
  const i = Math.max(1, stops.findIndex((s) => s.x >= x));
  const a = stops[i - 1];
  const b = stops[i];
  const t = (x - a.x) / (b.x - a.x);
  const smooth = (1 - Math.cos(Math.PI * t)) / 2;
  return a.h + (b.h - a.h) * smooth - 0.09 * Math.sin(Math.PI * t) ** 2;
}
const yAt = (x: number) => H - 14 - heightAt(x) * (H - 50);
const ridge = Array.from({ length: 201 }, (_, i) => `${((i / 200) * W).toFixed(1)} ${yAt(i / 200).toFixed(1)}`).join("L");

export default function Journey() {
  const [x, setX] = useState(journey[journey.length - 1].x);
  const svg = useRef<SVGSVGElement>(null);
  const clip = useId();

  const active = journey.reduce((best, w, i) => (Math.abs(w.x - x) < Math.abs(journey[best].x - x) ? i : best), 0);

  const scrub = (e: PointerEvent) => {
    const r = svg.current?.getBoundingClientRect();
    if (r) setX(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };

  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <h2 className="display text-5xl md:text-7xl">Journey</h2>
      <p className="mt-5 max-w-[48ch] text-lg text-muted">
        From school in Swat to a software engineering degree. Slide along the ridge to walk the route.
      </p>

      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden
        data-cursor="Walk"
        onPointerDown={scrub}
        onPointerMove={scrub}
        className="mt-10 block w-full touch-pan-y overflow-visible"
      >
        <defs>
          <clipPath id={clip}>
            <rect x="0" y="-20" width={x * W} height={H + 20} />
          </clipPath>
        </defs>
        <rect width={W} height={H} fill="transparent" />
        <path d={`M${ridge}`} fill="none" stroke="var(--contour)" strokeWidth="3" />
        <g clipPath={`url(#${clip})`}>
          <path d={`M0 ${H}L${ridge}L${W} ${H}Z`} fill="var(--signal)" opacity="0.16" />
          <path d={`M${ridge}`} fill="none" stroke="var(--signal)" strokeWidth="4" />
        </g>
        <path d={`M0 ${H}H${W}`} stroke="var(--line)" strokeWidth="2" />
        {journey.map((w, i) => (
          <circle
            key={w.title}
            cx={w.x * W}
            cy={yAt(w.x)}
            r={i === active ? 11 : 8}
            fill={w.x <= x + 0.001 ? "var(--signal)" : "var(--ground)"}
            stroke={w.x <= x + 0.001 ? "var(--signal)" : "var(--contour)"}
            strokeWidth="3"
          />
        ))}
        <circle cx={x * W} cy={yAt(x)} r="18" fill="none" stroke="var(--ink)" strokeWidth="3" />
      </svg>

      <ol className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
        {journey.map((w, i) => (
          <li
            key={w.title}
            onPointerEnter={() => setX(w.x)}
            className={`border-t-4 py-6 transition-colors duration-300 ${i === active ? "border-signal" : "border-line"}`}
          >
            <p className={`font-semibold transition-colors ${i === active ? "text-signal" : "text-muted"}`}>{w.period}</p>
            <h3 className="mt-2 text-xl font-bold">{w.title}</h3>
            <p className="font-medium">{w.place}</p>
            <p className="mt-2 max-w-[46ch] leading-relaxed text-muted">{w.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
