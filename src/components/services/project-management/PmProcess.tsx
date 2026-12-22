"use client";

import { useReveal } from "../../useReveal";

type Stage = {
  number: string;
  title: string;
  description: string;
};

const STAGES: Stage[] = [
  {
    number: "01",
    title: "Initiation & Requirements",
    description:
      "Understand the client's objectives, project scope and delivery expectations.",
  },
  {
    number: "02",
    title: "Planning & Resource Coordination",
    description:
      "Organise project activities, resources, procurement requirements and specialist coordination.",
  },
  {
    number: "03",
    title: "Monitoring & Project Control",
    description:
      "Monitor progress, coordinate contractors and maintain attention to quality, cost and agreed requirements.",
  },
  {
    number: "04",
    title: "Completion & Handover",
    description:
      "Coordinate completion activities, outstanding works and handover requirements.",
  },
];

export default function PmProcess() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-charcoal text-white">
      <div className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
            A Clear Process. Better Project Coordination.
          </h2>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-white/70 lg:col-span-5 lg:self-end lg:pb-2">
            A defined sequence keeps every assignment organised — from
            understanding the brief through to coordinating handover.
          </p>
        </div>

        {/* Horizontal timeline on desktop, stacked on mobile */}
        <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {STAGES.map((stage, i) => (
            <li
              key={stage.number}
              style={{ animationDelay: `${0.08 * i}s` }}
              className={visible ? "sw-animate" : "opacity-0"}
            >
              {/* Node + connecting track */}
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bronze text-sm font-medium tabular-nums text-bronze">
                  {stage.number}
                </span>
                {i < STAGES.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-px flex-1 bg-white/15 lg:block"
                  />
                )}
              </div>

              <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-white">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
