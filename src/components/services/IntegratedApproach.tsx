"use client";

import Image from "next/image";
import { useReveal } from "../useReveal";

// The composition is split to make the delivery model honest: what STARNOR
// WEISE coordinates directly vs. what is delivered through managed specialists.
const DIRECT = [
  "Project Management",
  "Coordination & Oversight",
  "Quality & Cost Monitoring",
  "Client Reporting",
];

const COORDINATED = [
  "Construction Works",
  "Technical & Building Systems",
  "Renovation Trades",
  "Specialist Procurement",
];

export default function IntegratedApproach() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Text column */}
        <div className={`lg:col-span-5 ${visible ? "sw-animate" : "opacity-0"}`}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-bronze">
            Our Approach
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            More Than Individual Services. A Coordinated Approach.
          </h2>
          <p className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Property projects and building operations often require multiple
            areas of expertise. STARNOR WEISE brings together project
            management, technical capabilities and coordinated specialist
            resources to support different requirements within the property
            lifecycle.
          </p>
        </div>

        {/* Image column */}
        {/* Placeholder imagery (Unsplash) — swap for owned photography later. */}
        <div
          className={`lg:col-span-7 ${
            visible ? "sw-animate sw-delay-2" : "opacity-0"
          }`}
        >
          <div className="relative aspect-16/11 w-full overflow-hidden rounded-xl border border-line lg:aspect-16/10">
            <Image
              src="https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&w=1600&q=80"
              alt="Ordered geometric building elevation expressing a coordinated structure"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Composition — how the service areas connect under one coordinator */}
      <div
        className={`mt-10 rounded-xl border border-line bg-white p-8 md:mt-14 md:p-12 ${
          visible ? "sw-animate sw-delay-3" : "opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Coordinator node */}
          <div className="lg:col-span-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-bronze">
              Single Point of Coordination
            </span>
            <p className="mt-4 text-xl font-semibold tracking-[-0.01em] text-charcoal">
              STARNOR WEISE manages the brief end to end — then connects the
              right capabilities to it.
            </p>
          </div>

          {/* Connected service areas, grouped by delivery model */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-line lg:pl-12">
            <div>
              <h3 className="text-sm font-semibold text-charcoal">
                Directly coordinated by us
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {DIRECT.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted"
                  >
                    <span
                      aria-hidden
                      className="inline-block h-1.5 w-1.5 rounded-full bg-charcoal"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-charcoal">
                Delivered via managed specialists
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {COORDINATED.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted"
                  >
                    <span
                      aria-hidden
                      className="inline-block h-1.5 w-1.5 rounded-full bg-bronze"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Honesty note — direct delivery vs specialist coordination */}
        <p className="mt-8 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          STARNOR WEISE provides project management, coordination and oversight
          directly. Construction, technical and specialist works are delivered
          through managed specialist resources where required, rather than
          implying every discipline is performed in-house.
        </p>
      </div>
    </section>
  );
}
