import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import cover from "@/assets/python-article.webp";
import { article } from "@/lib/content";
import Tilt from "../Tilt";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 className="display text-5xl md:text-7xl">About</h2>
          <div className="mt-8 max-w-[60ch] space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
            <p>
              I started with C++ and object-oriented programming, then moved into full-stack web development with React,
              Next.js, Node.js and .NET.
            </p>
            <p>
              I like owning a product end to end: the data model, the API and the interface people touch. Lately I have
              been spending more time on security, building honeypots, vulnerability scanning and signed builds.
            </p>
            <p>
              I graduated in software engineering from PAF-IAST in June 2026. I am looking for a full-time role, and I
              also take on freelance projects.
            </p>
          </div>
        </div>
        <Tilt className="self-start overflow-hidden rounded-2xl border border-line bg-raised">
          <a href={article.href} target="_blank" rel="noopener noreferrer" data-cursor="Read" className="group block">
            <Image src={cover} alt="" sizes="(min-width: 1024px) 460px, 100vw" className="aspect-[16/9] w-full object-cover" />
            <div className="p-6">
              <p className="text-muted">Article on Medium, {article.date}</p>
              <h3 className="mt-2 flex items-start justify-between gap-4 text-xl leading-snug font-bold">
                {article.title}
                <ArrowUpRight className="shrink-0 text-signal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </h3>
            </div>
          </a>
        </Tilt>
      </div>
    </section>
  );
}
