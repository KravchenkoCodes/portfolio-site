import { site } from "@/content/site";

/** Opening screen: name and two actions. */
export default function Hero() {
  const { links } = site;
  return (
    <section className="wrap pt-36 pb-8 text-center lg:pt-44">
      <div className="rise">
        <h1 className="display text-[clamp(3rem,8vw,6rem)]">{site.name}</h1>
        <p className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <a href="#projects" className="btn btn-solid">View work</a>
          <a href={links.cv} download className="more">Download CV <span aria-hidden className="arrow">›</span></a>
        </p>
      </div>
    </section>
  );
}
