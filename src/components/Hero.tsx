import HeroImage from "@/components/HeroImage";

export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-350 px-6 pb-10 pt-6 md:px-10 md:pt-10 lg:px-14">
      {/* Text block */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Headline — upper left */}
        <div className="lg:col-span-7">
          <h1 className="sw-animate sw-delay-1 text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.02em] text-charcoal sm:text-6xl lg:text-[4.5rem]">
            Property &amp; Built
            <br className="hidden sm:block" /> Environment Solutions.
          </h1>

          {/* CTAs — directly below heading */}
          <div className="sw-animate sw-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
            >
              Discuss Your Project
            </a>
            <a
              href="#"
              className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        {/* Supporting paragraphs — upper right */}
        <div className="sw-animate sw-delay-2 lg:col-span-5 lg:pt-3">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">
            We manage, improve and deliver property assets through construction,
            project management, renovation and integrated facilities management
            solutions.
          </p>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Bringing together technical expertise, structured management and
            specialist resources to support better property outcomes.
          </p>
        </div>
      </div>

      {/* Architectural image — scroll-driven parallax reveal */}
      <HeroImage />
    </section>
  );
}
