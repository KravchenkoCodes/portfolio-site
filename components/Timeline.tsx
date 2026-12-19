import { site } from "@/content/site";
import Reveal from "@/components/motion/Reveal";

/** Experience as hairline-separated rows: period · role and organisation · the headline bullet. */
export default function Timeline() {
  return (
    <section id="experience" className="wrap section scroll-mt-16">
      <h2 className="display mb-10 text-[clamp(2.25rem,4vw,3rem)]">Experience</h2>
      <ol className="border-t border-line">
        {site.experience.items.map((item) => (
          <Reveal as="li" key={item.role} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[8rem_1fr_1.2fr]">
            <p className="pt-1 text-sm text-subtle">{item.period}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
              <p className="mt-1 text-sm text-subtle">{item.org}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted">{item.bullets[0]}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
