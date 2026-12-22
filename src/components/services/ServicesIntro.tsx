"use client";

import Image from "next/image";
import { useReveal } from "../useReveal";

export default function ServicesIntro() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Text column */}
        <div className={`lg:col-span-6 ${visible ? "sw-animate" : "opacity-0"}`}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-bronze">
            What We Do
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            Solutions Across Every Stage of Your Property.
          </h2>
          <p className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Every property and project comes with different requirements. Our
            approach brings together construction, technical expertise, project
            coordination and property support to provide practical solutions
            that respond to the needs of our clients.
          </p>
        </div>

        {/* Image column */}
        {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
        <div
          className={`lg:col-span-6 ${
            visible ? "sw-animate sw-delay-2" : "opacity-0"
          }`}
        >
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-line">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
              alt="Project team reviewing building plans and coordinating requirements"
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
