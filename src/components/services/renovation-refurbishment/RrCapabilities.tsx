"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

type Capability = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "Residential Renovations",
    description: "Improvements to residential properties and living spaces.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Renovated residential interior with upgraded finishes",
  },
  {
    number: "02",
    title: "Commercial Renovations",
    description:
      "Upgrades and refurbishment of offices and commercial buildings.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    alt: "Refurbished commercial interior in operational order",
  },
  {
    number: "03",
    title: "Building Upgrades",
    description: "Improvements to existing building features and facilities.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    alt: "Upgraded modern building exterior",
  },
  {
    number: "04",
    title: "Remodelling & Improvement Works",
    description: "Reconfiguration and enhancement of existing spaces.",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    alt: "Reconfigured workspace interior with improved layout",
  },
  {
    number: "05",
    title: "Structural & Remedial Works Coordination",
    description:
      "Coordination of specialist works addressing building defects and structural concerns.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    alt: "Specialist carrying out structural and remedial building works",
  },
  {
    number: "06",
    title: "Finishing & Reinstatement",
    description: "Coordination of finishing works and restoration of affected spaces.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
    alt: "Finished architectural surfaces with refined detailing",
  },
];

export default function RrCapabilities() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Practical Solutions for Better Spaces.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          From residential improvements to commercial refurbishment, we
          coordinate the works that bring existing properties up to date.
        </p>
      </div>

      {/* Six photo-led capability cards */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {CAPABILITIES.map((capability, i) => (
          <article
            key={capability.number}
            style={{ animationDelay: `${0.06 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-line">
              <Image
                src={capability.image}
                alt={capability.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <span className="mt-5 text-sm font-medium tabular-nums text-bronze">
              {capability.number}
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              {capability.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {capability.description}
            </p>
          </article>
        ))}
      </div>

      {/* Honesty note — direct coordination vs specialist execution */}
      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-muted md:mt-10">
        <span
          aria-hidden
          className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-bronze"
        />
        STARNOR WEISE coordinates and oversees renovation works. Structural,
        remedial and specialist trades are carried out by qualified contractors
        under our coordination.
      </p>
    </section>
  );
}
