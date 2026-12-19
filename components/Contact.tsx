import { site } from "@/content/site";
import Reveal from "@/components/motion/Reveal";

export default function Contact() {
  const { contact, links } = site;
  return (
    <section id="contact" className="wrap section scroll-mt-16 text-center">
      <Reveal as="h2" className="display text-[clamp(3rem,8vw,6.5rem)]">{contact.headline}</Reveal>
      <Reveal delay={80} as="p" className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{contact.intro}</Reveal>
      <Reveal delay={140}>
        {links.email && (
          <a href={`mailto:${links.email}`} className="mt-8 inline-block text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-tight hover:underline hover:decoration-1 hover:underline-offset-[6px]">
            {links.email}
          </a>
        )}
        <p className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={links.cv} download className="btn btn-solid">Download CV</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub</a>
        </p>
      </Reveal>
    </section>
  );
}
