import { site } from "@/lib/content";
import { canSendWhatsApp } from "@/lib/whatsapp-server";
import ContactForm from "../ContactForm";
import CopyEmail from "../CopyEmail";
import Terrain from "../Terrain";

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "CV", href: site.resume },
  { label: "Research CV", href: site.researchCv },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 className="display text-5xl md:text-7xl">Let&apos;s build something</h2>
          <p className="mt-6 max-w-[40ch] text-lg text-muted">
            Hiring, have a project in mind, or want to work on something together? Write to me.
          </p>
          <div className="mt-6">
            <CopyEmail />
          </div>
          <ul className="mt-2">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-lg font-semibold">
                  <span className="draw pb-0.5">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm direct={canSendWhatsApp} />
      </div>
      <footer className="relative h-56 border-t border-line">
        <Terrain className="absolute inset-0 size-full" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end gap-3 px-5 pb-6 font-medium md:px-10">
          <p className="rounded-full bg-ground px-4 py-2">© {Math.max(2027, new Date().getFullYear())} Abuzar Khan</p>
          <a href="#top" className="rounded-full bg-ground px-4 py-2">
            <span className="draw pb-0.5">Back to top</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
