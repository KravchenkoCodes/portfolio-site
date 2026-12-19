import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Head back to the portfolio.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <main id="main" className="wrap flex w-full flex-1 flex-col items-center justify-center py-24 text-center">
        <h1 className="display text-[clamp(3rem,8vw,6rem)]">Page not found.</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          The link may be old or mistyped. Everything on the site is reachable from the homepage.
        </p>
        <p className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link href="/" className="btn btn-solid">Home</Link>
          <Link href="/#projects" className="more">Projects <span aria-hidden className="arrow">›</span></Link>
        </p>
      </main>
      {/* Block wrapper: as a flex item, .wrap's auto margins would shrink the footer to its content. */}
      <div>
        <Footer />
      </div>
    </div>
  );
}
