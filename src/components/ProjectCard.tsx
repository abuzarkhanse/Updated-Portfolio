"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FeaturedProject } from "@/lib/content";
import ProjectVisual from "./ProjectVisual";
import Tilt from "./Tilt";

export default function ProjectCard({ project, wide }: { project: FeaturedProject; wide?: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const [p, setP] = useState(0.4);

  // Without a mouse, scrolling the card up the screen plays its drawing.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: hover)").matches) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const travelled = (innerHeight - r.top - r.height * 0.4) / (innerHeight * 0.8);
      setP(Math.round(Math.min(1, Math.max(0, travelled)) * 50) / 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const layout = `group flex h-full flex-col gap-6 rounded-2xl p-6 md:p-8 ${wide ? "md:flex-row-reverse md:items-center md:gap-12" : ""}`;
  const content = (
    <>
      <div className={wide ? "md:w-1/2" : ""}>
        <ProjectVisual kind={project.visual} p={p} />
      </div>
      <div className={`flex flex-1 flex-col ${wide ? "md:w-1/2" : ""}`}>
        <h3 className="display flex items-center justify-between gap-4 text-3xl md:text-4xl">
          {project.title}
          {project.href && (
            <ArrowUpRight className="shrink-0 text-signal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          )}
        </h3>
        <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-auto pt-5 font-medium">{project.tags.join(", ")}</p>
      </div>
    </>
  );

  return (
    <li ref={ref} className={`rise ${wide ? "md:col-span-2" : ""}`}>
      <Tilt max={wide ? 3 : 5} onScrub={setP} className="h-full rounded-2xl border border-line bg-raised">
        {project.href ? (
          <a href={project.href} target="_blank" rel="noopener noreferrer" data-cursor="Open" className={layout}>
            {content}
          </a>
        ) : (
          <div className={layout}>{content}</div>
        )}
      </Tilt>
    </li>
  );
}
