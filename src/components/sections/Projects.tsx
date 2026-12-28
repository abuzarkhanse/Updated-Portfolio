import { ArrowUpRight } from "lucide-react";
import { featured, moreProjects } from "@/lib/content";
import ProjectCard from "../ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <h2 className="display text-5xl md:text-7xl">Projects</h2>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {featured.map((project, i) => (
          <ProjectCard key={project.title} project={project} wide={i === 0} />
        ))}
      </ul>

      <h3 className="display mt-20 text-3xl md:text-4xl">Earlier work</h3>
      <ul className="mt-6 border-t border-line">
        {moreProjects.map((project) => (
          <li key={project.title} className="border-b border-line">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid items-center gap-x-8 gap-y-1 overflow-hidden py-5 transition-[padding,color] duration-300 hover:px-5 hover:text-on-signal focus-visible:px-5 focus-visible:text-on-signal active:px-5 active:text-on-signal md:grid-cols-[1.2fr_1.6fr_1fr_auto]"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-signal transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100 group-active:scale-y-100"
              />
              <span className="text-lg font-semibold">{project.title}</span>
              <span className="text-muted transition-colors group-hover:text-on-signal group-focus-visible:text-on-signal group-active:text-on-signal">
                {project.summary}
              </span>
              <span className="text-muted transition-colors group-hover:text-on-signal group-focus-visible:text-on-signal group-active:text-on-signal">
                {project.stack}
              </span>
              <ArrowUpRight size={20} className="hidden md:block" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
