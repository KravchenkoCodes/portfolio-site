/**
 * ─────────────────────────────────────────────────────────────
 *  ALL THE TEXT ON THE HOMEPAGE LIVES IN THIS FILE.
 * ─────────────────────────────────────────────────────────────
 *
 *  How to edit:
 *   - Only change the words inside "quotes".
 *   - Keep the commas at the end of each line.
 *   - To add an item to a list (a job, a skill…), copy an existing
 *     { … } block, paste it where you want it, and change the text.
 *   - If you need a double quote inside text, write \" instead.
 *
 *  Projects are NOT in this file — each one has its own file in
 *  content/projects/ (see content/projects/_template.md).
 *
 *  Preview your changes: run `npm run dev` and open http://localhost:3000
 */

export const site = {
  name: "Andriy Kravchenko",

  /** Canonical address. The bare domain redirects here, so sitemap and link previews use it. */
  url: "https://www.andriykrav.com",

  /** Shown in the browser tab and in link previews (e.g. on LinkedIn). */
  seo: {
    title: "Andriy Kravchenko | Engineering Portfolio",
    description:
      "Andriy Kravchenko: engineering student at Trinity College Dublin, leading the emergency braking system design for Formula Trinity's driverless car.",
    shareDescription: "Engineering student at Trinity College Dublin. Formula Trinity autonomous braking.",
  },

  links: {
    github: "https://github.com/KravchenkoCodes",
    linkedin: "https://www.linkedin.com/in/andriy-kravchenko-b5b0ba354",
    cv: "/cv/Andriy_Kravchenko_CV.pdf",
    /** The full showcase of every project (separate site). */
    showcase: "https://portfolio.andriykrav.com",
    /** Shown in the hero, contact section and footer; leave empty to hide. */
    email: "ak@andriykrav.com",
  },

  /** 01 — Profile */
  about: {
    /** The first paragraph is shown larger, as an introduction. */
    intro:
      "I'm Andriy, an engineering student at Trinity College Dublin. I design mechanical systems, play around with software, and build tools I wish already existed.",
    /** Wrap words in **double asterisks** to make them bold. */
    paragraphs: [
      "At **Formula Trinity** I lead the design of the emergency braking system for the team's driverless entry at Formula Student UK 2027.",
      "Outside the team I build software people use, like **Eng Exams**, a past-paper site for Trinity engineering students.",
    ],
  },

  /** 03 — Experience. Newest first. `tools` can be an empty list: [] */
  experience: {
    items: [
      {
        period: "2026 — PRESENT",
        role: "Mechatronics Engineer",
        org: "Formula Trinity",
        location: "Trinity College Dublin",
        bullets: [
          "Leading the design of the Emergency Braking System (EBS) for the team's driverless entry at Formula Student UK 2027: from rule analysis and braking calculations to packaging in the car's CAD.",
          "Designing the dual-mode gear-shift actuator: shifts on command from the autonomous system and from the driver's paddles.",
          "Working with the suspension, powertrain and electronics sub-teams on packaging and integration.",
        ],
        tools: ["SolidWorks", "Python", "Pneumatics", "Hydraulics", "FS Rules"],
      },
      {
        period: "2026 — 2031",
        role: "Master in the Art of Engineering (M.A.I.)",
        org: "Trinity College Dublin",
        location: "College Green, Dublin",
        bullets: [
          "Five-year integrated masters curriculum in engineering.",
          "Core modules: Engineering Mathematics, Chemistry, Engineering Practice, and Materials Science.",
        ],
        tools: ["Engineering Mathematics", "Materials Science", "Physical Systems"],
      },
      {
        period: "2024 — 2026",
        role: "National Squad Athlete",
        org: "Irish Water Safety",
        location: "National / European Competition",
        bullets: [
          "Selected for the Irish national lifesaving squad; trained under high-performance regimens.",
          "Represented Ireland at two European Championships, securing podium finishes and medals at both competitions.",
        ],
        tools: ["High-Performance Athletics", "Resilience & Pressure Management"],
      },
      {
        period: "2025 — 2026",
        role: "School Prefect & Representative",
        org: "Coláiste Chill Mhantáin",
        location: "Wicklow",
        bullets: [
          "Appointed prefect to supervise school proceedings, mentor junior pupils, and speak at formal assemblies.",
          "Served as external liaison representing the student body at inter-school events.",
        ],
        tools: ["Public Address", "Student Leadership"],
      },
      {
        period: "FEB 2024",
        role: "Architecture Intern",
        org: "McCauley Daye O'Connell Architects",
        location: "Merrion Square, Dublin",
        bullets: [
          "Researched and compiled a sustainable residential housing framework for suburban density integration.",
          "Conducted physical on-site inspections of active structural builds; presented schematic drawings to lead architects.",
        ],
        tools: ["Architectural Drafting", "Field Inspection", "Sustainable Design"],
      },
    ],
  },

  /** Contact section at the bottom of the homepage. */
  contact: {
    /** Large heading. Each item is one line. */
    headline: "Let's talk.",
    intro:
      "Open to technical collaborations and research projects.",
  },

  footer: {
    copyright: "© 2026 · All rights reserved",
    /** Credit for the Formula Trinity images on the site. */
    models: "Photos: Formula Trinity",
  },
};
