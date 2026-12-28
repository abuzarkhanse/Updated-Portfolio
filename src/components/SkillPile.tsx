"use client";

import type { Body, Constraint, Engine } from "matter-js";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/lib/content";
import { loopWhileVisible, prefersReducedMotion } from "@/lib/pointer";

const skills = skillGroups.flatMap((g) => g.items.map((name) => ({ name, group: g.name })));

/** Every skill as a loose tag you can push, drag and throw. */
export default function SkillPile() {
  const box = useRef<HTMLDivElement>(null);
  const toss = useRef<(group: string | null) => void>(() => {});
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    const pills = [...el.querySelectorAll<HTMLElement>(".pill")];
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const { default: M } = await import("matter-js");
      await document.fonts.ready;
      if (cancelled) return;

      const engine: Engine = M.Engine.create();
      let width = el.clientWidth;
      const height = el.clientHeight;
      const wall = { isStatic: true, friction: 0.4 };
      const T = 200;
      const floor = M.Bodies.rectangle(0, height + T / 2, 8000, T, wall);
      const left = M.Bodies.rectangle(-T / 2, 0, T, height * 8, wall);
      const right = M.Bodies.rectangle(width + T / 2, 0, T, height * 8, wall);
      M.Composite.add(engine.world, [floor, left, right]);

      const sizes = pills.map((p) => ({ w: p.offsetWidth, h: p.offsetHeight }));
      const bodies: Body[] = sizes.map(({ w, h }, i) =>
        M.Bodies.rectangle(
          w / 2 + ((i * 137) % Math.max(1, width - w)),
          -40 - i * 34,
          w,
          h,
          { chamfer: { radius: h / 2 - 1 }, restitution: 0.35, friction: 0.25, frictionAir: 0.012, angle: ((i % 5) - 2) * 0.12 },
        ),
      );
      M.Composite.add(engine.world, bodies);
      el.dataset.loose = "";

      let grab: { link: Constraint; id: number } | null = null;
      const at = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const onDown = (e: PointerEvent) => {
        const pill = e.target instanceof Element ? e.target.closest<HTMLElement>(".pill") : null;
        if (!pill || grab) return;
        const body = bodies[pills.indexOf(pill)];
        const point = at(e);
        const link = M.Constraint.create({
          pointA: point,
          bodyB: body,
          pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
          stiffness: 0.12,
          damping: 0.1,
          length: 0,
        });
        M.Composite.add(engine.world, link);
        grab = { link, id: e.pointerId };
        el.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        const point = at(e);
        if (grab) {
          if (e.pointerId === grab.id) grab.link.pointA = point;
          return;
        }
        // Moving the mouse through the pile shoves tags aside.
        if (e.pointerType !== "mouse") return;
        for (const b of bodies) {
          const dx = b.position.x - point.x;
          const dy = b.position.y - point.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d > 80) continue;
          const f = 0.0011 * b.mass * (1 - d / 80);
          M.Body.applyForce(b, b.position, { x: (dx / d) * f + e.movementX * 0.00006 * b.mass, y: (dy / d) * f });
        }
      };
      const onUp = (e: PointerEvent) => {
        if (!grab || e.pointerId !== grab.id) return;
        M.Composite.remove(engine.world, grab.link);
        grab = null;
      };
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);

      toss.current = (group) => {
        bodies.forEach((b, i) => {
          if (group && skills[i].group !== group) return;
          M.Body.setVelocity(b, { x: (Math.random() - 0.5) * 14, y: -9 - Math.random() * 8 });
          M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.25);
        });
      };

      const ro = new ResizeObserver(() => {
        if (el.clientWidth === width) return;
        width = el.clientWidth;
        M.Body.setPosition(right, { x: width + T / 2, y: 0 });
        bodies.forEach((b, i) => {
          const max = width - sizes[i].w / 2;
          if (b.position.x > max) M.Body.setPosition(b, { x: max, y: b.position.y });
        });
      });
      ro.observe(el);

      let owed = 0;
      const stopLoop = loopWhileVisible(el, (_, dt) => {
        owed += dt;
        while (owed >= 1000 / 60) {
          M.Engine.update(engine, 1000 / 60);
          owed -= 1000 / 60;
        }
        bodies.forEach((b, i) => {
          // Anything thrown over a wall drops back in from the top.
          if (b.position.y > height + 100 || b.position.x < -60 || b.position.x > width + 60) {
            M.Body.setPosition(b, { x: width / 2, y: -60 });
            M.Body.setVelocity(b, { x: 0, y: 0 });
          }
          const { w, h } = sizes[i];
          pills[i].style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - h / 2}px) rotate(${b.angle}rad)`;
        });
      });

      cleanup = () => {
        stopLoop();
        ro.disconnect();
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        toss.current = () => {};
        delete el.dataset.loose;
        M.Composite.clear(engine.world, false);
        M.Engine.clear(engine);
      };
    };

    // Load the physics only when someone is about to see it.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        start();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      cleanup();
    };
  }, []);

  const pick = (group: string) => {
    const next = picked === group ? null : group;
    setPicked(next);
    if (next) toss.current(next);
  };

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {skillGroups.map((g) => (
          <button
            key={g.name}
            type="button"
            aria-pressed={picked === g.name}
            onClick={() => pick(g.name)}
            className="rounded-full border-2 border-line px-5 py-2.5 font-semibold transition-colors hover:border-ink aria-pressed:border-signal aria-pressed:bg-signal aria-pressed:text-on-signal"
          >
            {g.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => toss.current(null)}
          className="px-4 py-2.5 font-semibold underline decoration-signal decoration-2 underline-offset-4 motion-reduce:hidden"
        >
          Shake them up
        </button>
      </div>
      <div
        ref={box}
        data-cursor="Throw"
        className="group/pile relative mt-6 flex h-[30rem] flex-wrap content-end gap-2 overflow-hidden rounded-2xl border border-line bg-raised p-4 data-loose:block data-loose:p-0"
      >
        {skills.map((s) => (
          <span
            key={s.name}
            className={`pill display rounded-full border-2 px-4 py-2.5 text-lg whitespace-nowrap transition-[background-color,color,border-color,opacity] duration-300 group-data-loose/pile:absolute group-data-loose/pile:left-0 group-data-loose/pile:top-0 group-data-loose/pile:will-change-transform md:px-6 md:py-3.5 md:text-2xl ${
              picked === s.group
                ? "border-signal bg-signal text-on-signal"
                : `border-contour bg-ground ${picked ? "opacity-45" : ""}`
            }`}
          >
            {s.name}
          </span>
        ))}
      </div>
    </>
  );
}
