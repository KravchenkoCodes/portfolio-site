# andriykrav.com

Andriy's portfolio. Next.js 16 + Tailwind 4 on Vercel; every push to `main` deploys. Read `AGENTS.md` (Next.js 16 differs from older versions), `README.md`, `PROGRESS.md`.

## Where things are
- Site text, profile, experience, CV details, contact: `content/site.ts`.
- Projects: `content/projects/<slug>.md` (template `_template.md`; `draft: true` hides one). Write-up order: Motivation, Problem outline, My role (team projects), How it works, Results, Images, Links.
- Sections and nav: `app/page.tsx`, `components/navItems.ts` (keep section codes in order).
- Design: Apple-style dark: SF Pro/Inter, borderless rounded tiles (`--radius`), pill buttons, no section dividers. Tokens at the top of `app/globals.css`: ink, panel, paper, muted, subtle, line, accent (white), pop (#ff4800, features only, never body text). Shared classes: `.display`, `.label`, `.wrap`, `.section`, `.section-rule` (footer only), `.btn`/`.btn-solid`/`.btn-ghost`, `.more`, `.tile`, `.card`/`.card-media`.
- Scroll animations: `components/motion/Reveal` (fade-up on scroll), `.rise` for the hero load-in; both respect reduced motion. `SmoothScroll` (Lenis, slower eased wheel scroll, mounted in the layout) and `ScrollProgress` (dashes on the left edge, `.scroll-dashes`).
- Home lists (projects, experience) are flat rows with hairlines, not tiles; no hero tagline, fact tiles or skill bubbles.
- Homepage: Header, Hero (text + facts, no image), Projects (featured card + grid), Timeline (experience), About (+ skills), Contact, Footer. `BrowserScroll` (Eng Exams) or the `cover:` image sits at the top of project pages via `ProjectMedia`.
- CV PDF: `public/cv/Andriy_Kravchenko_CV.pdf` (keep the file name).

## Rules
- CSS changes not showing (even after `npm run build`)? Turbopack cached a stale `globals.css`: stop the server, delete `.next`, rebuild.
- Run `npm run build` before publishing. Publishing = commit + push, so ask first.
- Eng Exams must never link to this site or show Andriy's name; the link is one-way from here.
- Formula Trinity photos are credited "Photos: Formula Trinity".
