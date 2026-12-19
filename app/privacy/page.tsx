import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Privacy | ${site.name}`,
  description: "What this site collects: anonymous visit statistics, no cookies.",
};

export default function Privacy() {
  return (
    <div className="flex min-h-svh flex-col">
      <main id="main" className="wrap w-full flex-1 py-24">
        <Link href="/" className="more text-muted"><span aria-hidden>‹</span> Home</Link>
        <h1 className="display mt-10 text-5xl sm:text-6xl">Privacy</h1>
        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          <p>
            This site uses Vercel Web Analytics to count visits. It records which pages are viewed, the referring site,
            and the country, browser, operating system and device type. It does not use cookies, does not store your IP
            address, and does not track you across other websites. Visitors can&apos;t be identified from this data.
          </p>
          <p>There are no forms, accounts, adverts or third-party trackers on this site.</p>
          <p>
            If you email me, I use your message and address only to reply. For any question about your data, contact{" "}
            <a href={`mailto:${site.links.email}`} className="text-paper hover:underline hover:underline-offset-4">
              {site.links.email}
            </a>
            .
          </p>
          <p className="pt-4 text-sm text-subtle">Last updated November 2026</p>
        </div>
      </main>
      <div>
        <Footer />
      </div>
    </div>
  );
}
