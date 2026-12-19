# Graphics upgrade — parked plan

_Written 2026-11-16. Come back to this when you have assets or want to start._

## Why
The redesign layout and motion are good, but the graphics feel weak next to wearestokt.com, thibaut.cool and fojcikdominik.com. Those sites use real 3D renders, photography, video and custom illustration, then animate them with code. Code alone can't replace that.

## Option A: I build it (no assets needed)
1. **Animated SVG technical drawings:** gear train, shifter linkage, exploded views, dimension callouts; strokes draw on scroll. Best fit for the "engineering drawing" look. No dependencies.
2. **Procedural WebGL hero (three.js):** wireframe or point-cloud object or gear mechanism reacting to mouse and scroll. One new dependency: vet it first (maintainers, downloads, repo, age) per global rules.
3. **Image treatment:** duotone or halftone, grain, consistent crops, blueprint overlays so existing photos read as one set.

## Option B: your assets (biggest improvement)
- **CAD exports** of your own parts (gear shifter, housing, other Formula Trinity parts) as **GLB** (or STEP, which I'd convert). Gives an interactive 3D viewer that rotates on scroll, like the keyboard on thibaut.cool.
- **Clean renders or photos:** transparent-background renders, or well-lit photos.
- **Short screen recordings of Eng Exams** to replace the static screenshot.
- Keep the credit rule: Formula Trinity photos are "Photos: Formula Trinity". Confirm the team is fine with its images on the site.

## Suggested order
1. Export the gear shifter from CAD to GLB (try SolidWorks/Fusion "Export as glTF/GLB"; keep file under ~5 MB, decimate if needed).
2. Meanwhile: SVG drawings for the hero and project pages.
3. Then the three.js scroll-rotating viewer using the GLB.
4. Image treatment pass on the conveyor cards.

## Questions to answer before starting
- Which graphics disappoint most: project cards, hero, or overall look?
- Do you have CAD files, and in what format?
- Is a new dependency (three.js) acceptable?

## Where the code is
Branch `redesign` (uncommitted). Conveyor cards: `components/Projects.tsx` + `.work-*` in `app/globals.css`. Hero: `components/Hero.tsx`. Project media: `components/ProjectMedia.tsx`. Motion: `components/motion/Scrub.tsx`.

## Not checked
No CAD files have been looked at yet, so GLB export quality is unknown.
