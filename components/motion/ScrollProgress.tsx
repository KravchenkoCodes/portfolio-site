"use client";

import { useEffect, useRef } from "react";

const DASHES = 12;

/** A column of short dashes on the left edge; they light up as you scroll the page. */
export default function ScrollProgress() {
  const dashes = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // The first dash is lit from the top; the last only at the very bottom.
      const lit = Math.round(p * (DASHES - 1)) + 1;
      dashes.current.forEach((d, i) => d?.classList.toggle("on", i < lit));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="scroll-dashes">
      {Array.from({ length: DASHES }, (_, i) => (
        <span key={i} ref={(el) => { dashes.current[i] = el; }} />
      ))}
    </div>
  );
}
