"use client";

import Image from "next/image";
import { useState } from "react";

type Stage = {
  id: string;
  label: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const STAGES: Stage[] = [
  {
    id: "01",
    label: "Understanding Your Requirements",
    heading: "Understanding Your Requirements",
    description:
      "We take time to understand your objectives, property needs, scope and expectations.",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80",
    alt: "Professional property consultation and architectural planning",
  },
  {
    id: "02",
    label: "Planning & Coordination",
    heading: "Planning & Coordination",
    description:
      "We establish the project requirements, coordinate resources and organise the necessary activities.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    alt: "Architects and project managers reviewing plans and coordinating project requirements",
  },
  {
    id: "03",
    label: "Execution & Project Oversight",
    heading: "Execution & Project Oversight",
    description:
      "We coordinate delivery, monitor progress and maintain attention to quality, cost and agreed requirements.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
    alt: "Professional construction site inspection and project oversight",
  },
  {
    id: "04",
    label: "Completion & Ongoing Support",
    heading: "Completion & Ongoing Support",
    description:
      "We coordinate project completion and handover, with further property support where required.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
    alt: "Completed modern commercial building, professionally maintained",
  },
];

export default function HowWeWork() {
  const [activeId, setActiveId] = useState("01");
  const active = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <section className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14">
      {/* Intro — heading left, supporting text right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          See how we manage, deliver and improve properties.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:pt-2">
          From understanding your requirements to coordinating delivery and
          ongoing property support, we take a structured approach to every
          assignment.
        </p>
      </div>

      {/* Main feature area */}
      <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-white lg:mt-16 lg:grid-cols-2">
        {/* Left info panel */}
        <div className="flex flex-col justify-between gap-12 p-8 md:p-10 lg:p-12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-muted">
              STAGE {active.id}
            </p>
            <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.01em] text-charcoal sm:text-[1.9rem]">
              {active.heading}
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {active.description}
            </p>

            <a
              href="#"
              className="mt-7 inline-block rounded-full border border-line px-6 py-3 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal"
            >
              Discuss Your Requirements
            </a>
          </div>

          {/* Vertical process navigation */}
          <ul className="flex flex-col border-t border-line">
            {STAGES.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(stage.id)}
                    aria-current={isActive}
                    className="group flex w-full items-center gap-4 border-b border-line py-4 text-left transition-colors duration-200"
                  >
                    <span
                      className={`text-xs font-medium tabular-nums transition-colors duration-200 ${
                        isActive ? "text-charcoal" : "text-muted"
                      }`}
                    >
                      {stage.id}
                    </span>
                    <span
                      className={`text-sm transition-colors duration-200 ${
                        isActive
                          ? "font-medium text-charcoal"
                          : "text-muted group-hover:text-charcoal"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right image */}
        <div className="relative min-h-80 overflow-hidden lg:min-h-full">
          {STAGES.map((stage) => (
            <Image
              key={stage.id}
              src={stage.image}
              alt={stage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover transition-opacity duration-700 ease-out ${
                stage.id === activeId ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
