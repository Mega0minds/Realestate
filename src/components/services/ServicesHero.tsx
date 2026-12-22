import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="mx-auto w-full max-w-350 px-6 pb-10 pt-6 md:px-10 md:pt-10 lg:px-14">
      {/* Text block — headline left, supporting copy alongside on desktop */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="sw-animate text-xs font-medium uppercase tracking-[0.2em] text-bronze">
            Our Services
          </p>
          <h1 className="sw-animate sw-delay-1 mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[4rem]">
            Integrated Property &amp; Built Environment Solutions.
          </h1>
        </div>

        <div className="sw-animate sw-delay-2 lg:col-span-5 lg:self-end lg:pb-2">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">
            From construction and project management to renovation and
            facilities management, we provide coordinated solutions to help
            clients manage, improve and maintain their property assets.
          </p>
        </div>
      </div>

      {/* Premium architectural photograph */}
      {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
      <div className="sw-reveal sw-delay-4 mt-10 overflow-hidden rounded-xl md:mt-14">
        <div className="relative aspect-16/10 w-full sm:aspect-16/8 lg:aspect-21/9">
          <Image
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=80"
            alt="Precise concrete and steel structure viewed from below"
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
