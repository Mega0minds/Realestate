import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="mx-auto w-full max-w-350 px-6 pb-10 pt-6 md:px-10 md:pt-10 lg:px-14">
      {/* Text block — editorial headline left, supporting copy right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="sw-animate text-xs font-medium uppercase tracking-[0.2em] text-muted">
            About STARNOR WEISE
          </p>
          <h1 className="sw-animate sw-delay-1 mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[4rem]">
            A Better Approach to Managing, Improving and Delivering Property
            Assets.
          </h1>

          <div className="sw-animate sw-delay-3 mt-8">
            <a
              href="#capabilities"
              className="inline-block rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
            >
              Explore Our Capabilities
            </a>
          </div>
        </div>

        {/* Supporting paragraphs — upper right */}
        <div className="sw-animate sw-delay-2 lg:col-span-5 lg:pt-3">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">
            Established in 2013, STARNOR WEISE provides integrated property and
            built-environment solutions across construction, project management,
            renovation and facilities management.
          </p>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
            We bring together practical expertise, structured management and
            coordinated specialist resources to support businesses, property
            owners and developers.
          </p>
        </div>
      </div>

      {/* Wide architectural photograph */}
      {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
      <div className="sw-reveal sw-delay-4 mt-10 overflow-hidden rounded-xl md:mt-14">
        <div className="relative aspect-16/10 w-full sm:aspect-16/8 lg:aspect-21/9">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
            alt="Contemporary commercial building with a layered glass and stone façade"
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
