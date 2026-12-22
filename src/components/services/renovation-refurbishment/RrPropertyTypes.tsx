"use client";

import Image from "next/image";
import { useReveal } from "../../useReveal";

type PropertyType = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const TYPES: PropertyType[] = [
  {
    number: "01",
    title: "Residential Properties",
    description:
      "Property improvements and renovation solutions for residential buildings.",
    image:
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=1400&q=80",
    alt: "Contemporary residential building with clean architectural lines",
  },
  {
    number: "02",
    title: "Commercial Properties",
    description:
      "Refurbishment and improvement support for commercial buildings and business environments.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
    alt: "Commercial building exterior in a business environment",
  },
  {
    number: "03",
    title: "Office & Institutional Spaces",
    description:
      "Workspace upgrades, office refurbishment and improvement coordination.",
    image:
      "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&w=1400&q=80",
    alt: "Ordered institutional building elevation",
  },
];

export default function RrPropertyTypes() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Renovation Solutions Across Different Property Types.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We support improvement and refurbishment requirements across a range
          of property types.
        </p>
      </div>

      {/* Three-column image layout */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {TYPES.map((type, i) => (
          <article
            key={type.number}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border border-line">
              <Image
                src={type.image}
                alt={type.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <span className="mt-5 text-xs font-medium tabular-nums text-bronze">
              {type.number}
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              {type.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {type.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
