import Link from "next/link";
import { getProjects, type Project } from "@/lib/projects";
import { site } from "@/content/site";
import Reveal from "@/components/motion/Reveal";

/** "Eng Exams — Past Paper Index…" → "Eng Exams" */
const shortTitle = (p: Project) => p.title.split(" — ")[0];
const meta = (p: Project) => `${p.team ? "Team" : "Solo"} project · ${p.period}`;

/** Selected work: one row per project, separated by hairlines. Whole rows are links. */
export default function Projects() {
  const projects = getProjects();
  return (
    <section id="projects" className="wrap section scroll-mt-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[clamp(2.25rem,4vw,3rem)]">Selected work</h2>
        <a href={site.links.showcase} className="more text-muted">
          All projects <span aria-hidden className="arrow">›</span>
        </a>
      </div>

      <Reveal>
        <ul className="border-t border-line">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/projects/${p.slug}`} className="block py-8 sm:py-10">
                <p className="label">{meta(p)}</p>
                <h3 className="display mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)]">{p.title}</h3>
                <p className="mt-3 line-clamp-2 max-w-2xl leading-relaxed text-muted">{p.summary}</p>
                <span className="more mt-5">
                  Read about it <span aria-hidden className="arrow">›</span>
                  <span className="sr-only">: {shortTitle(p)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
