"use client";

import Image from "next/image";
import { useReveal } from "../useReveal";

export default function WhoWeAre() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="capabilities"
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Text column */}
        <div
          className={`lg:col-span-6 ${visible ? "sw-animate" : "opacity-0"}`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Our Company
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            Property Solutions Built Around Expertise and Accountability.
          </h2>

          <div className="mt-7 space-y-4 text-[0.95rem] leading-relaxed text-muted">
            <p>
              STARNOR WEISE is a property and built-environment solutions
              company established in 2013.
            </p>
            <p>
              We work across different areas of the property sector, providing
              construction, project management, renovation, facilities
              management and technical building support.
            </p>
            <p>
              Our work is centred on helping businesses, property owners and
              developers manage their projects and property assets through
              practical solutions, organised coordination and attention to
              quality.
            </p>
            <p>
              By bringing together project management capabilities and
              specialist delivery resources, we provide an integrated approach
              to property improvement and building operations.
            </p>
          </div>
        </div>

        {/* Image column */}
        {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
        <div
          className={`lg:col-span-6 ${
            visible ? "sw-animate sw-delay-2" : "opacity-0"
          }`}
        >
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border border-line sm:aspect-4/3 lg:aspect-4/5">
            <Image
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80"
              alt="Modern architectural façade with layered glass and stone detailing"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
