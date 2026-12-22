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
  width: 24,
  height: 24,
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
    title: "Building Construction",
    description:
      "Support for building construction assignments across residential and commercial property requirements.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Construction Delivery Coordination",
    description:
      "Coordination of project activities, resources and specialist contractors throughout construction.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Residential & Commercial Development",
    description:
      "Support for residential and commercial property development requirements.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M3 21V8l6-4v17M9 21V11l6-3v13M15 21V12l6 2v7" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Contractor & Specialist Coordination",
    description:
      "Coordination of contractors, suppliers and specialist resources involved in project delivery.",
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
    title: "Quality & Progress Monitoring",
    description:
      "Monitoring project progress and coordinating quality checks against agreed project requirements.",
    icon: (
      <svg {...iconProps} aria-hidden>
        <path d="M9 11l2 2 4-4" />
        <path d="M21 12a9 9 0 1 1-6.2-8.6" />
      </svg>
    ),
  },
];

export default function CdCapabilities() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Construction &amp; Development Capabilities.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We coordinate the capabilities a project needs — managing delivery and
          overseeing quality while specialist works are carried out by
          contractors under our coordination.
        </p>
      </div>

      {/* Five capability blocks */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {CAPABILITIES.map((capability, i) => (
          <article
            key={capability.number}
            style={{ animationDelay: `${0.06 * i}s` }}
            className={`group flex flex-col rounded-xl border border-line bg-white p-8 transition-colors duration-300 hover:border-charcoal/25 md:p-9 ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors duration-300 group-hover:border-charcoal/30">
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
          </article>
        ))}
      </div>

      {/* Honesty note — direct delivery vs coordinated specialist works */}
      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted md:mt-10">
        <span
          aria-hidden
          className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
        />
        STARNOR WEISE provides construction coordination, oversight and
        management directly. Building works are delivered by contractors and
        specialist resources under our coordination, rather than performed
        entirely in-house.
      </p>
    </section>
  );
}
