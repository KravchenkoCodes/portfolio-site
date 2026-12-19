"use client";

import { useEffect, useRef } from "react";

/**
 * A browser window holding a full-page screenshot. As the window passes
 * through the viewport, the page inside scrolls from top to bottom, so the
 * visitor "browses" the site just by scrolling yours. The window tilts up
 * into place the first time it appears.
 */
export default function BrowserScroll({ src, alt, url }: { src: string; alt: string; url?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const view = viewRef.current;
    const img = imgRef.current;
    if (!frame || !view || !img) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = view.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the window's top enters at the bottom, 1 when its bottom reaches 20% from the top.
      const raw = (vh - r.top) / (vh * 0.8 + r.height);
      const p = Math.min(1, Math.max(0, (raw - 0.2) / 0.6));
      const travel = Math.max(0, img.offsetHeight - view.offsetHeight);
      img.style.transform = `translate3d(0, ${(-p * travel).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          frame.classList.add("in");
          if (reduce) return;
          update();
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll);
        } else {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(frame);
    img.addEventListener("load", onScroll);

    return () => {
      io.disconnect();
      img.removeEventListener("load", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const host = url?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="[perspective:1400px]">
      <div
        ref={frameRef}
        className="browser-frame overflow-hidden rounded-[20px] bg-panel shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
      >
        {/* Window chrome */}
        <div aria-hidden className="flex items-center gap-3 bg-panel px-4 py-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
          </span>
          {host && (
            <span className="flex-1 truncate rounded-full bg-ink px-3 py-1 text-center text-[11px] text-subtle">
              {host}
            </span>
          )}
          <span className="w-[42px]" />
        </div>
        {/* Page */}
        <div ref={viewRef} className="relative aspect-[16/10] overflow-hidden bg-[#1b1b1d]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            className="absolute left-0 top-0 w-full h-auto will-change-transform"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
