"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

type Group = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const GROUPS: Group[] = [
  {
    number: "01",
    title: "Property Developers",
    description:
      "Developers needing structured coordination and oversight across project delivery.",
    image:
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=1400&q=80",
    alt: "New-build development under coordinated construction",
  },
  {
    number: "02",
    title: "Corporate Organisations",
    description:
      "Businesses delivering premises or workspace projects that require professional management.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
    alt: "Contemporary corporate building exterior",
  },
  {
    number: "03",
    title: "Property Owners",
    description:
      "Owners seeking organised management of construction or improvement projects.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Residential property with clean architectural lines",
  },
  {
    number: "04",
    title: "Investors & Development Partners",
    description:
      "Partners requiring visibility and coordinated delivery on development projects.",
    image:
      "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&w=1400&q=80",
    alt: "Ordered geometric building elevation signalling long-term investment",
  },
];

export default function PmWhoWeSupport() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Project Management for Different Property Needs.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We provide coordinated project management for a range of stakeholders
          across the property and built-environment sector.
        </p>
      </div>

      {/* Four customer groups */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {GROUPS.map((group, i) => (
          <article
            key={group.number}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg border border-line">
              <Image
                src={group.image}
                alt={group.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>

            <span className="mt-5 text-xs font-medium tabular-nums text-bronze">
              {group.number}
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              {group.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {group.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
