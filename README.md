# andriykrav.com

Personal portfolio of Andriy Kravchenko. Next.js 16 + Tailwind 4, deployed on Vercel.

## Editing the text

| What you want to change | Where |
|---|---|
| Name, intro, profile, experience, CV details, contact, footer | `content/site.ts` |
| A project | `content/projects/<project-name>.md` |
| Add a new project | Copy `content/projects/_template.md`, rename it, fill it in, set `draft: false` |
| Project images | `public/projects/<project-name>/` |
| The CV PDF | Replace `public/cv/Andriy_Kravchenko_CV.pdf` (keep the same file name) |

Project write-ups always follow this order: **Motivation → Problem outline → My role (team projects only) → How it works → Results → Images → Links.**

Or, at the end of a Claude Code session, say **"publish this project to my portfolio"** — Claude drafts the page, shows it to you for approval, then adds it.

## Preview and publish

```bash
npm install      # first time only
npm run dev      # preview at http://localhost:3000 — updates as you save
npm run build    # check everything is valid before publishing
```

Publishing = commit and push to GitHub; Vercel rebuilds andriykrav.com automatically.
