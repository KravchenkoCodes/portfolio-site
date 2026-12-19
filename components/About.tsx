import { site } from "@/content/site";
import Reveal from "@/components/motion/Reveal";

/** Turns **bold** in content/site.ts into emphasised text. */
function withBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i} className="font-medium text-paper">{part.slice(2, -2)}</strong> : part
  );
}

export default function About() {
  const { about } = site;
  return (
    <section id="about" className="wrap section scroll-mt-16">
      <div>
        <h2 className="display mb-10 text-[clamp(2.25rem,4vw,3rem)]">About</h2>
        <div>
          <Reveal as="p" className="max-w-3xl text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-snug tracking-tight">{about.intro}</Reveal>
          <Reveal delay={80} className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => <p key={i}>{withBold(p)}</p>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
