import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

/**
 * Projects are Markdown files in content/projects/<slug>.md.
 * The file name (without .md) becomes the URL: /projects/<slug>.
 * Files starting with "_" (like _template.md) are ignored.
 */
const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type GalleryImage = {
  src: string;
  /** Optional responsive sources, e.g. "/a-1200.webp 1200w, /a.webp 2000w". */
  srcset?: string;
  alt: string;
  /** Short name shown on the homepage showcase, e.g. "Bruce". */
  label?: string;
  /** Second line, e.g. "2025–26 car". */
  sub?: string;
};

/**
 * How a project's images appear on the homepage:
 *  - "browser":    a browser window whose page scrolls as you scroll past (websites)
 * Leave it out to show the cover image normally.
 */
export type Showcase = "browser";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  period: string;
  status: string;
  /** "YYYY-MM" — used only for ordering, newest first. */
  date: string;
  tags: string[];
  team: boolean;
  cover?: string;
  coverAlt?: string;
  /** Raster image (PNG/JPG, ideally 1200×630) used for link previews. LinkedIn/Facebook ignore SVGs. */
  ogImage?: string;
  showcase?: Showcase;
  gallery: GalleryImage[];
  /** Live site address, shown in the "browser" showcase's address bar. */
  liveUrl?: string;
  /** Credit line for images you didn't take, e.g. "Photos: Formula Trinity". */
  imageCredit?: string;
  github?: string;
  draft: boolean;
  /** Pinned to the front of the homepage list, ahead of newer projects. */
  featured: boolean;
  /** Rendered HTML of the write-up. */
  html: string;
};

const md = new Marked({
  gfm: true,
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
    image({ href, title, text }) {
      const caption = title || text;
      return `<figure><img src="${href}" alt="${text}" loading="lazy" />${
        caption ? `<figcaption>${caption}</figcaption>` : ""
      }</figure>`;
    },
  },
});

function required(data: Record<string, unknown>, key: string, file: string): string {
  const v = data[key];
  if (v === undefined || v === null || String(v).trim() === "") {
    throw new Error(`content/projects/${file}: missing "${key}" at the top of the file`);
  }
  return String(v);
}

const SHOWCASES: Showcase[] = ["browser"];

function readShowcase(data: Record<string, unknown>, file: string): Showcase | undefined {
  if (!data.showcase) return undefined;
  const v = String(data.showcase) as Showcase;
  if (!SHOWCASES.includes(v)) {
    throw new Error(`content/projects/${file}: showcase must be one of ${SHOWCASES.join(", ")} (got "${v}")`);
  }
  return v;
}

function readGallery(data: Record<string, unknown>, file: string): GalleryImage[] {
  if (!Array.isArray(data.gallery)) return [];
  return data.gallery.map((item: Record<string, unknown>, i: number) => {
    if (!item || !item.src) throw new Error(`content/projects/${file}: gallery item ${i + 1} needs a "src"`);
    return {
      src: String(item.src),
      srcset: item.srcset ? String(item.srcset) : undefined,
      alt: item.alt ? String(item.alt) : "",
      label: item.label ? String(item.label) : undefined,
      sub: item.sub ? String(item.sub) : undefined,
    };
  });
}

function readProject(file: string): Project {
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: required(data, "title", file),
    summary: required(data, "summary", file),
    category: required(data, "category", file),
    period: required(data, "period", file),
    status: required(data, "status", file),
    date: required(data, "date", file),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    team: Boolean(data.team),
    cover: data.cover ? String(data.cover) : undefined,
    coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
    ogImage: data.ogImage ? String(data.ogImage) : undefined,
    showcase: readShowcase(data, file),
    gallery: readGallery(data, file),
    liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
    imageCredit: data.imageCredit ? String(data.imageCredit) : undefined,
    github: data.github ? String(data.github) : undefined,
    draft: Boolean(data.draft),
    featured: Boolean(data.featured),
    html: md.parse(content, { async: false }),
  };
}

/** All published projects: featured first, then newest first. */
export function getProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readProject)
    .filter((p) => !p.draft)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
