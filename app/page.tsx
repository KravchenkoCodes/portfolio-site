import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { site } from "@/content/site";

// Structured data for search engines; only facts already shown on the page.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Mechatronics engineering student",
  affiliation: [
    { "@type": "CollegeOrUniversity", name: "Trinity College Dublin" },
    { "@type": "Organization", name: "Formula Trinity" },
  ],
  sameAs: [site.links.github, site.links.linkedin],
};

export default function Home() {
  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Timeline />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
