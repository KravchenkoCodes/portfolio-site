"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { navItems } from "./navItems";

/** Fixed top bar: name, section links (highlighting the one on screen), résumé. Collapses to a menu on phones. */
export default function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observers = navItems.flatMap(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return [];
      const obs = new IntersectionObserver(([e]) => e.isIntersecting && setActive(id), { rootMargin: "-30% 0px -60% 0px" });
      obs.observe(el);
      return [obs];
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink/70 text-[0.8125rem] backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-12 items-center justify-between gap-6">
        <a href="#top" className="whitespace-nowrap font-medium" onClick={() => setOpen(false)}>
          {site.name}
        </a>

        <nav aria-label="Sections" className="ml-auto hidden md:block">
          <ul className="flex gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`transition-colors hover:text-paper ${active === item.id ? "text-paper" : "text-muted"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={site.links.cv} download className="btn btn-solid ml-auto hidden !h-7 !px-3.5 !text-xs sm:inline-flex md:ml-0">
          Resume
        </a>
        <button onClick={() => setOpen(!open)} className="text-muted md:hidden" aria-expanded={open} aria-controls="mobile-menu">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Sections" className="fixed inset-x-0 bottom-0 top-12 flex h-[calc(100svh-3rem)] flex-col justify-between bg-ink px-5 pb-10 pt-8 md:hidden">
          <ul className="display space-y-4 text-4xl">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-6 border-t border-line pt-5 text-muted">
            <a href={site.links.cv} download>Resume ↓</a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </nav>
      )}
    </header>
  );
}
