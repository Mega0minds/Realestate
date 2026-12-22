"use client";

import Image from "next/image";
import { useReveal } from "../useReveal";

type Customer = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const CUSTOMERS: Customer[] = [
  {
    number: "01",
    title: "Corporate Organisations",
    description:
      "Businesses that need their premises managed, maintained and improved to support day-to-day operations.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
    alt: "Contemporary corporate office interior with considered finishes",
  },
  {
    number: "02",
    title: "Property Owners",
    description:
      "Owners seeking to protect, upgrade and get lasting value from their property assets.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    alt: "Well-maintained residential property with clean architectural lines",
  },
  {
    number: "03",
    title: "Property Developers",
    description:
      "Developers who require coordinated project management and reliable specialist delivery.",
    image:
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=1400&q=80",
    alt: "New-build development under structured construction",
  },
  {
    number: "04",
    title: "Investors & Strategic Partners",
    description:
      "Partners exploring development opportunities and long-term value in the built environment.",
    image:
      "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&w=1400&q=80",
    alt: "Ordered geometric building elevation signalling long-term investment",
  },
];

export default function WhoWeWorkWith() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      {/* Intro — heading left, supporting text right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          Supporting Those Who Own, Develop and Manage Property.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We work with different stakeholders across the property and
          built-environment sector, providing solutions that respond to their
          individual operational and development requirements.
        </p>
      </div>

      {/* Four customer categories */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {CUSTOMERS.map((customer, i) => (
          <article
            key={customer.number}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg border border-line">
              <Image
                src={customer.image}
                alt={customer.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>

            <span className="mt-5 text-xs font-medium tabular-nums text-muted">
              {customer.number}
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              {customer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {customer.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
