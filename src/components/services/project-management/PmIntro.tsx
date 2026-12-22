"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

export default function PmIntro() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Text column */}
        <div className={`lg:col-span-6 ${visible ? "sw-animate" : "opacity-0"}`}>
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            Bringing Structure to Every Stage of Construction.
          </h2>
          <div className="mt-7 space-y-4 text-[0.95rem] leading-relaxed text-muted">
            <p>
              Successful construction projects require more than technical
              execution. They depend on effective planning, resource
              coordination, cost monitoring and consistent oversight.
            </p>
            <p>
              STARNOR WEISE supports clients through organised project
              management processes designed to improve coordination, maintain
              visibility and keep project activities aligned with agreed
              objectives.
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
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-line">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80"
              alt="Project manager coordinating activities and reviewing progress"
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
