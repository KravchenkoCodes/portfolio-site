"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Element to render. Defaults to a div. */
  as?: ElementType;
  /** Stagger in milliseconds. */
  delay?: number;
  /**
   * "rise" fades + lifts the content. "rule" also draws the bottom rule across (section headers).
   * "wipe" opens the content from the top like a shutter (images).
   */
  variant?: "rise" | "rule" | "wipe";
  className?: string;
};

const VARIANT_CLASS = {
  rise: "reveal",
  rule: "reveal reveal-rule",
  wipe: "reveal-wipe",
} as const;

/**
 * Reveals its content the first time it scrolls into view.
 * The hidden/visible styles live in globals.css (.reveal, .reveal-rule, .in) so
 * reduced-motion users and no-JS visitors still see everything.
 */
export default function Reveal({ children, as, delay = 0, variant = "rise", className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "div") as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${VARIANT_CLASS[variant]} ${className}`}
      style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
