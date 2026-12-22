"use client";

import type { ReactNode } from "react";
import { useReveal } from "../../useReveal";

type Capability = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
};

// Minimalist 1.5px line icons, consistent with the rest of the site.
const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "Project Planning & Coordination",
    description:
      "Organising project activities, requirements and resources to support structured delivery.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 9h16M9 9v11" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Procurement Management",
    description:
      "Coordinating procurement requirements, materials and specialist suppliers.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M4 5h2l2 11h9l2-7H7" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="17" cy="20" r="1" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Cost Monitoring & Control",
    description:
      "Monitoring project expenditure against agreed budgets and project requirements.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M12 3v18M8 7h5a2.5 2.5 0 0 1 0 5H9a2.5 2.5 0 0 0 0 5h6" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Contractor Supervision & Coordination",
    description:
      "Coordinating contractors and specialist service providers involved in project execution.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <circle cx="7" cy="8" r="2.5" />
        <circle cx="17" cy="8" r="2.5" />
        <path d="M3 19v-1a4 4 0 0 1 8 0v1M13 19v-1a4 4 0 0 1 8 0v1" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Quality Assurance & Progress Reporting",
    description:
      "Monitoring work progress and coordinating quality checks and reporting.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M9 11l2 2 4-4" />
        <path d="M21 12a9 9 0 1 1-6.2-8.6" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Project Delivery Oversight",
    description:
      "Supporting project coordination through to completion and handover.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M5 12l4 4L19 6" />
        <path d="M3 20h18" />
      </svg>
    ),
  },
];

export default function PmCapabilities() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Professional Oversight. Coordinated Delivery.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We coordinate the planning, procurement, cost control and supervision
          a construction project depends on — keeping activities aligned with
          agreed objectives.
        </p>
      </div>

      {/* Structured capability matrix — bordered cells for a management feel */}
      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {CAPABILITIES.map((capability, i) => (
          <div
            key={capability.number}
            style={{ animationDelay: `${0.05 * i}s` }}
            className={`group flex flex-col bg-white p-8 transition-colors duration-300 hover:bg-background md:p-9 ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-charcoal">
                {capability.icon}
              </span>
              <span className="text-sm font-medium tabular-nums text-bronze">
                {capability.number}
              </span>
            </div>

            <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-charcoal">
              {capability.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {capability.description}
            </p>
          </div>
        ))}
      </div>

      {/* Honesty note — direct coordination vs specialist execution */}
      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted md:mt-10">
        <span
          aria-hidden
          className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
        />
        STARNOR WEISE provides project management, coordination and oversight
        directly. Construction, procurement and specialist works are executed by
        contractors and suppliers under our coordination.
      </p>
    </section>
  );
}
