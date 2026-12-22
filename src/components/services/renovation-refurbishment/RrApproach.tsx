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
    title: "Property Assessment & Requirements",
    description:
      "Understand the existing property condition, client objectives and improvement requirements.",
  },
  {
    number: "02",
    title: "Planning & Scope Definition",
    description:
      "Establish the required works, coordinate resources and define project requirements.",
  },
  {
    number: "03",
    title: "Renovation & Work Coordination",
    description:
      "Coordinate contractors, specialist resources and renovation activities.",
  },
  {
    number: "04",
    title: "Completion & Final Review",
    description:
      "Coordinate finishing, review completed works and support handover requirements.",
  },
];

export default function RrApproach() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          From Existing Conditions to Better Spaces.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          A considered sequence takes each property from assessment through to a
          reviewed, completed space.
        </p>
      </div>

      {/* Four-stage process — light, with a bronze rule above each stage */}
      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {STAGES.map((stage, i) => (
          <div
            key={stage.number}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`flex flex-col border-t border-line pt-6 ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <span className="text-3xl font-semibold tabular-nums text-bronze">
              {stage.number}
            </span>
            <h3 className="mt-5 text-base font-semibold tracking-[-0.01em] text-charcoal">
              {stage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {stage.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
