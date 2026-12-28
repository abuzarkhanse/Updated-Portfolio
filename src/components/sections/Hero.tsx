import { ArrowDown, FileText } from "lucide-react";
import Image from "next/image";
import portrait from "@/assets/me.jpg";
import { site } from "@/lib/content";
import Magnetic from "../Magnetic";
import StretchName from "../StretchName";
import Terrain from "../Terrain";
import Tilt from "../Tilt";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden border-b border-line pt-16">
      <Terrain className="absolute inset-0 size-full" />
      <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 px-5 py-12 md:grid-cols-[1fr_auto] md:px-10">
        <div className="min-w-0">
          <h1 className="display text-[clamp(4.5rem,23vw,8rem)] !leading-[0.86] md:text-[clamp(6rem,14.5vw,13.5rem)]">
            <StretchName />
          </h1>
          <p className="mt-8 max-w-[34ch] text-xl leading-snug font-medium md:text-2xl">
            Software engineer from Pakistan. I build web apps, desktop software and security tools, from the database to
            the last pixel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 font-semibold text-on-signal"
              >
                See my projects <ArrowDown size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ground px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-ground"
              >
                <FileText size={18} /> Open my CV
              </a>
            </Magnetic>
          </div>
        </div>
        <Tilt max={12} className="w-44 justify-self-end overflow-hidden rounded-2xl border-2 border-ink md:w-60 lg:w-72">
          <Image
            src={portrait}
            alt="Abuzar Khan standing in front of a mountain valley, arms crossed, wearing sunglasses"
            preload
            sizes="(min-width: 1024px) 288px, (min-width: 768px) 240px, 176px"
            className="block w-full"
          />
        </Tilt>
      </div>
    </section>
  );
}
