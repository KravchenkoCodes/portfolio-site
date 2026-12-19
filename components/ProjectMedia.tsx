import type { Project } from "@/lib/projects";
import Reveal from "@/components/motion/Reveal";
import BrowserScroll from "@/components/motion/BrowserScroll";

/** Top of a project page: the project's images, in the style its `showcase` field asks for. */
export default function ProjectMedia({ project }: { project: Project }) {
  const { showcase, gallery } = project;

  if (showcase === "browser" && gallery[0]) {
    const browser = <BrowserScroll src={gallery[0].src} alt={gallery[0].alt} url={project.liveUrl} />;
    return project.liveUrl ? (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.liveUrl}`} className="mt-12 block">
        {browser}
      </a>
    ) : (
      <div className="mt-12">{browser}</div>
    );
  }

  if (project.cover) {
    return (
      <Reveal className="mt-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt={project.coverAlt ?? ""}
          className="block w-full rounded-[28px] bg-panel"
        />
      </Reveal>
    );
  }

  return null;
}
