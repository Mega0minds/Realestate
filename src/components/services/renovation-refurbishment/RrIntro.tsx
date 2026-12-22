"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

export default function RrIntro() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image column — leads on this image-focused page */}
        {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
        <div
          className={`order-2 lg:order-1 lg:col-span-6 ${
            visible ? "sw-animate" : "opacity-0"
          }`}
        >
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-line">
            <Image
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80"
              alt="Refined interior with considered finishes and natural light"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Text column */}
        <div
          className={`order-1 lg:order-2 lg:col-span-6 ${
            visible ? "sw-animate sw-delay-2" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            Giving Existing Properties New Possibilities.
          </h2>
          <div className="mt-7 space-y-4 text-[0.95rem] leading-relaxed text-muted">
            <p>
              Every property has the potential to serve its purpose better.
              Through renovation, refurbishment and coordinated improvement
              works, STARNOR WEISE supports clients in upgrading existing
              buildings and adapting spaces to changing requirements.
            </p>
            <p>
              Our approach focuses on understanding the property, identifying
              improvement needs and coordinating the resources required to carry
              out the work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
