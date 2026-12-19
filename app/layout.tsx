import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "@/components/motion/SmoothScroll";

// Apple devices use their own SF Pro (see --font-sans); everyone else gets Inter.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Code in project write-ups.
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const viewport: Viewport = { themeColor: "#000000" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seo.title,
    description: site.seo.shareDescription,
    type: "website",
    siteName: site.name,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.shareDescription },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${ibmPlexMono.variable} font-sans bg-ink text-paper antialiased`}>
        {/* Without JavaScript the scroll animations never run, so show everything. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal,.reveal-wipe,.reveal-wipe img,.browser-frame{opacity:1!important;transform:none!important;clip-path:none!important}.reveal-rule::after{transform:none!important}</style>",
          }}
        />
        <a href="#main" className="skip-link">Skip to content</a>
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
