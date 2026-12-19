"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps rendered Markdown (project write-ups). Everything below the fold fades
 * up as it arrives; figures wipe open like the images on the homepage.
 * Content already on screen is left alone so there's no flash on load.
 */
export default function ProseMotion({ html, className = "" }: { html: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const vh = window.innerHeight;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(":scope > *")).filter(
      (el) => el.getBoundingClientRect().top > vh * 0.9
    );
    targets.forEach((el) => el.classList.add(el.tagName === "FIGURE" ? "reveal-figure" : "reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [html]);

  return <article ref={ref} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
