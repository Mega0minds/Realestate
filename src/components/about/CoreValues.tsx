"use client";

import type { ReactNode } from "react";
import { useReveal } from "../useReveal";

type Value = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
};

// Minimalist 1.5px line icons, drawn to sit quietly within the grid.
const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const VALUES: Value[] = [
  {
    number: "01",
    title: "Professionalism",
    description:
      "Maintaining professional standards in our work and client relationships.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Accountability",
    description: "Taking responsibility for our commitments and delivery.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M20 7 10 17l-5-5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Technical Competence",
    description: "Applying practical knowledge and specialist capabilities.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M14.5 5.5a3.5 3.5 0 0 0-4.8 4.5L4 15.7V20h4.3l5.7-5.7a3.5 3.5 0 0 0 4.5-4.8l-2.5 2.5-2-2 2.5-2.5Z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Quality",
    description: "Maintaining attention to detail and quality standards.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L4.5 9.2l5.9-.9L12 3Z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Reliability",
    description: "Providing dependable and coordinated property support.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Commercial Discipline",
    description: "Considering cost, resources and project objectives.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M4 20V10M10 20V5M16 20v-7M20 20V8" />
      </svg>
    ),
  },
];

export default function CoreValues() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      {/* Intro — heading left, supporting text right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          The Principles Behind Everything We Do.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          Our approach is guided by principles that shape how we manage
          projects, work with clients and deliver property solutions.
        </p>
      </div>

      {/* Six value cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {VALUES.map((value, i) => (
          <article
            key={value.number}
            style={{ animationDelay: `${0.06 * i}s` }}
            className={`group flex flex-col rounded-xl border border-line bg-white p-8 transition-colors duration-300 hover:border-charcoal/25 md:p-9 ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors duration-300 group-hover:border-charcoal/30">
                {value.icon}
              </span>
              <span className="text-sm font-medium tabular-nums text-muted">
                {value.number}
              </span>
            </div>

            <h3 className="mt-6 text-base font-semibold uppercase tracking-[0.14em] text-charcoal">
              {value.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {value.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
