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
    title: "Project Understanding",
    description:
      "Understand the project objectives, scope, requirements and expectations.",
  },
  {
    number: "02",
    title: "Planning & Coordination",
    description:
      "Coordinate project requirements, resources, contractors and activities.",
  },
  {
    number: "03",
    title: "Construction Oversight",
    description:
      "Monitor progress and coordinate delivery activities, quality and project requirements.",
  },
  {
    number: "04",
    title: "Completion & Handover",
    description:
      "Coordinate project completion, outstanding works and handover requirements.",
  },
];

export default function CdApproach() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="bg-charcoal text-white"
    >
      <div className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
            A Structured Approach to Construction Delivery.
          </h2>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-white/70 lg:col-span-5 lg:self-end lg:pb-2">
            From first understanding the brief to coordinating handover, we take
            a structured approach to every construction assignment.
          </p>
        </div>

        {/* Four-stage process */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {STAGES.map((stage, i) => (
            <div
              key={stage.number}
              style={{ animationDelay: `${0.08 * i}s` }}
              className={`flex flex-col bg-charcoal p-8 md:p-9 ${
                visible ? "sw-animate" : "opacity-0"
              }`}
            >
              <span className="text-2xl font-semibold tabular-nums text-bronze">
                {stage.number}
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-[-0.01em] text-white">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
