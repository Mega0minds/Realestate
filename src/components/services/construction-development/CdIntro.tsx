"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

export default function CdIntro() {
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
            Turning Property Development Plans Into Reality.
          </h2>
          <div className="mt-7 space-y-4 text-[0.95rem] leading-relaxed text-muted">
            <p>
              Construction requires careful planning, technical coordination and
              consistent oversight. STARNOR WEISE supports construction and
              development assignments by coordinating the resources, contractors
              and activities required to move projects towards their intended
              outcomes.
            </p>
            <p>
              Our approach focuses on organised delivery, attention to quality
              and alignment with project requirements.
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
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80"
              alt="Construction site under active delivery and oversight"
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
