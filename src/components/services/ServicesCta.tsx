import Image from "next/image";

export default function ServicesCta() {
  return (
    <section className="mx-auto w-full max-w-350 px-6 py-10 md:px-10 md:py-14 lg:px-14">
      <div className="relative overflow-hidden rounded-xl">
        {/* Architectural backdrop */}
        {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
        <Image
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
          alt="Contemporary commercial building with a clean glass and stone façade"
          fill
          sizes="(max-width: 1400px) 100vw, 1400px"
          className="object-cover"
        />

        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-charcoal/30" />

        {/* Content */}
        <div className="relative px-6 py-20 sm:px-10 sm:py-24 md:px-14 md:py-32 lg:px-16 lg:py-40">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              Let&apos;s Discuss Your Requirements
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-[3rem]">
              Tell Us What Your Property Needs.
            </h2>

            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/80">
              Whether you require construction support, property improvements,
              project management or facilities management, we are ready to
              understand your requirements.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/contact?enquiry=project"
                className="rounded-full bg-white px-7 py-3.5 text-center text-sm font-medium text-charcoal transition-opacity duration-200 hover:opacity-85"
              >
                Discuss Your Project
              </a>
              <a
                href="/contact"
                className="rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-medium text-white transition-colors duration-200 hover:border-white"
              >
                Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
