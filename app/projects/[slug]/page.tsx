import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { site } from "@/content/site";
import Footer from "@/components/Footer";
import ProjectMedia from "@/components/ProjectMedia";
import ProseMotion from "@/components/motion/ProseMotion";
import ScrollProgress from "@/components/motion/ScrollProgress";

// All slugs are prerendered; this opts out of the dev-only "instant navigation" validation of `params`.
export const instant = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  // Link previews on LinkedIn/Facebook don't render SVGs, so only use a raster image.
  const cover = project.cover && !project.cover.endsWith(".svg") ? project.cover : undefined;
  const shareImage = project.ogImage ?? cover;
  return {
    title: `${project.title} | ${site.name}`,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      url: `/projects/${slug}`,
      ...(shareImage ? { images: [shareImage] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === slug) + 1) % all.length];

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <header className="sticky top-0 z-50 bg-ink/70 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-12 max-w-3xl items-center justify-between px-6 text-[0.8125rem] sm:px-12">
          <Link href="/#projects" className="more text-muted">
            <span aria-hidden>‹</span> All projects
          </Link>
          <Link href="/" className="font-medium">
            {site.name}
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-3xl px-6 py-16 sm:px-12 lg:py-20">
        <p className="label mb-4">{project.category}</p>
        <h1 className="display text-4xl sm:text-5xl">{project.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{project.summary}</p>

        <dl className="tile mt-10 grid grid-cols-2 gap-x-6 gap-y-4 p-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="mb-1 text-subtle">Period</dt>
            <dd className="font-medium">{project.period}</dd>
          </div>
          <div>
            <dt className="mb-1 text-subtle">Status</dt>
            <dd className="font-medium">{project.status}</dd>
          </div>
          <div>
            <dt className="mb-1 text-subtle">Type</dt>
            <dd className="font-medium">{project.team ? "Team project" : "Individual"}</dd>
          </div>
          {project.github && (
            <div>
              <dt className="mb-1 text-subtle">Source</dt>
              <dd>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline hover:underline-offset-4">
                  GitHub ↗
                </a>
              </dd>
            </div>
          )}
        </dl>

        {project.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-panel px-3 py-1 text-xs text-muted">{tag}</li>
            ))}
          </ul>
        )}

        <ProjectMedia project={project} />
        {project.imageCredit && !project.showcase && (
          <p className="mt-2 text-xs text-subtle">{project.imageCredit}</p>
        )}

        <ProseMotion className="project-prose mt-16" html={project.html} />

        {/* Closing step: one obvious way to get in touch, then the next project. */}
        <section aria-labelledby="contact-cta" className="tile mt-20 p-8 sm:p-10">
          <h2 id="contact-cta" className="display text-2xl">Questions about this project?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{site.contact.intro}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {site.links.email && (
              <a href={`mailto:${site.links.email}`} className="btn btn-solid">Email me</a>
            )}
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="more">
              LinkedIn <span aria-hidden className="arrow">›</span>
            </a>
          </p>
          {next && next.slug !== slug && (
            <p className="mt-8 text-sm text-subtle">
              Next project:{" "}
              <Link href={`/projects/${next.slug}`} className="more inline-flex text-paper">
                {next.title.split(" — ")[0]} <span aria-hidden className="arrow">›</span>
              </Link>
            </p>
          )}
        </section>

      </main>
      <Footer />
    </div>
  );
}
