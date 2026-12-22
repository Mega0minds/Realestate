import Image from "next/image";

export default function PmHero() {
  return (
    <section className="mx-auto w-full max-w-350 px-6 pb-10 pt-6 md:px-10 md:pt-10 lg:px-14">
      {/* Text block — editorial headline left, supporting copy + CTAs right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="sw-animate text-xs font-medium uppercase tracking-[0.2em] text-bronze">
            Our Services{" "}
            <span className="text-muted">
              / Construction Project Management
            </span>
          </p>
          <h1 className="sw-animate sw-delay-1 mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[4rem]">
            Every Project Needs a Clear Direction.
          </h1>
        </div>

        <div className="sw-animate sw-delay-2 lg:col-span-5 lg:self-end lg:pb-2">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">
            We provide structured construction project management and
            coordination, helping clients oversee project activities, manage
            resources and maintain focus on quality, cost and delivery
            objectives.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/contact?enquiry=project"
              className="rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
            >
              Discuss Your Project
            </a>
            <a
              href="/services"
              className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Large architectural photograph — project coordination environment */}
      {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
      <div className="sw-reveal sw-delay-4 mt-10 overflow-hidden rounded-xl md:mt-14">
        <div className="relative aspect-16/10 w-full sm:aspect-16/8 lg:aspect-21/9">
          <Image
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
            alt="Project managers reviewing construction plans in a professional environment"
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
