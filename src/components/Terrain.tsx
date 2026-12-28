"use client";

import { useEffect, useRef } from "react";
import { loopWhileVisible, pointer, prefersReducedMotion, trackPointer } from "@/lib/pointer";

const LEVELS = 13;
const PEAK_LEVEL = 9;

/**
 * A live contour map. The ground rises into a peak under the pointer, and a
 * click or tap sends a ripple across it.
 */
export default function Terrain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let cell = 16;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let contour = "";
    let signal = "";
    let time = 0;
    // Smoothed peak position, in canvas pixels.
    let px = 0;
    let py = 0;
    let lift = 0;
    let ripples: { x: number; y: number; age: number }[] = [];

    const readColours = () => {
      const css = getComputedStyle(document.documentElement);
      contour = css.getPropertyValue("--contour");
      signal = css.getPropertyValue("--signal");
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = r.width;
      height = r.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = width < 700 ? 13 : 17;
      cols = Math.ceil(width / cell) + 1;
      rows = Math.ceil(height / cell) + 1;
      field = new Float32Array(cols * rows);
      if (!px) {
        px = width * 0.72;
        py = height * 0.4;
      }
    };

    const draw = () => {
      const t = time * 0.00007;
      const spread = Math.min(230, width * 0.34);
      const s2 = 2 * spread * spread;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          const u = x * 0.0042;
          const v = y * 0.0052;
          let h =
            0.36 +
            0.15 * Math.sin(u * 1.3 + t * 3 + 1.4 * Math.sin(v * 0.9 - t)) +
            0.12 * Math.sin(v * 1.9 - t * 2 + 1.7 * Math.cos(u * 0.8 + t)) +
            0.05 * Math.sin((u + v) * 2.7 + t * 4);
          const dx = x - px;
          const dy = y - py;
          h += lift * Math.exp(-(dx * dx + dy * dy) / s2);
          for (const r of ripples) {
            const d = Math.hypot(x - r.x, y - r.y) - r.age * 0.42;
            h += 0.2 * Math.exp(-(d * d) / 2600) * (1 - r.age / 1800);
          }
          field[j * cols + i] = h;
        }
      }

      ctx.clearRect(0, 0, width, height);
      for (let l = 1; l <= LEVELS + 4; l++) {
        const iso = l / LEVELS;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const k = j * cols + i;
            const a = field[k] - iso;
            const b = field[k + 1] - iso;
            const c = field[k + cols + 1] - iso;
            const d = field[k + cols] - iso;
            const code = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0);
            if (code === 0 || code === 15) continue;
            const x = i * cell;
            const y = j * cell;
            const tx = x + (cell * a) / (a - b);
            const ry = y + (cell * b) / (b - c);
            const bx = x + (cell * d) / (d - c);
            const ly = y + (cell * a) / (a - d);
            const top = () => ctx.lineTo(tx, y);
            // Each case joins the two cell edges the contour crosses.
            switch (code) {
              case 1: case 14: ctx.moveTo(x, ly); ctx.lineTo(bx, y + cell); break;
              case 2: case 13: ctx.moveTo(bx, y + cell); ctx.lineTo(x + cell, ry); break;
              case 3: case 12: ctx.moveTo(x, ly); ctx.lineTo(x + cell, ry); break;
              case 4: case 11: ctx.moveTo(x + cell, ry); top(); break;
              case 6: case 9: ctx.moveTo(bx, y + cell); top(); break;
              case 7: case 8: ctx.moveTo(x, ly); top(); break;
              case 5:
                ctx.moveTo(x, ly); top();
                ctx.moveTo(bx, y + cell); ctx.lineTo(x + cell, ry);
                break;
              case 10:
                ctx.moveTo(x, ly); ctx.lineTo(bx, y + cell);
                ctx.moveTo(x + cell, ry); top();
                break;
            }
          }
        }
        const peak = l >= PEAK_LEVEL;
        ctx.strokeStyle = peak ? signal : contour;
        ctx.globalAlpha = peak ? 0.85 : 0.75;
        ctx.lineWidth = l % 4 === 0 ? 1.6 : 0.9;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    readColours();
    resize();
    const still = prefersReducedMotion();
    if (still) lift = 0.45;
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      readColours();
      draw();
    });
    mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    let stopLoop = () => {};
    let stopPointer = () => {};
    if (!still) {
      stopPointer = trackPointer((tap) => {
        const r = canvas.getBoundingClientRect();
        if (tap.y > r.bottom || tap.y < r.top) return;
        ripples = [...ripples.slice(-3), { x: tap.x - r.left, y: tap.y - r.top, age: 0 }];
      });
      stopLoop = loopWhileVisible(canvas, (_, dt) => {
        time += dt;
        const r = canvas.getBoundingClientRect();
        const over = pointer.active && pointer.y < r.bottom;
        // With nothing pointing at it, the peak wanders by itself.
        const gx = over ? pointer.x - r.left : width * (0.6 + 0.26 * Math.sin(time * 0.00031));
        const gy = over ? pointer.y - r.top : height * (0.45 + 0.24 * Math.cos(time * 0.00043));
        const ease = 1 - Math.exp(-dt * (over ? 0.007 : 0.0016));
        px += (gx - px) * ease;
        py += (gy - py) * ease;
        lift += (0.66 - lift) * 0.03;
        ripples = ripples.map((p) => ({ ...p, age: p.age + dt })).filter((p) => p.age < 1800);
        draw();
      });
    }

    return () => {
      ro.disconnect();
      mo.disconnect();
      stopLoop();
      stopPointer();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
