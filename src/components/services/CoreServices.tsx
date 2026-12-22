"use client";

import Image from "next/image";
import Link from "next/link";
import { useReveal } from "../useReveal";

type Service = {
  number: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const SERVICES: Service[] = [
  {
    number: "01",
    name: "Construction & Development",
    description:
      "We support building construction and property development through coordinated delivery, contractor management, quality monitoring and construction oversight.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    alt: "Building construction and property development in progress",
    href: "/services/construction-development",
  },
  {
    number: "02",
    name: "Construction Project Management",
    description:
      "We coordinate construction projects through planning, procurement, cost monitoring, contractor supervision, progress reporting and delivery oversight.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    alt: "Project managers coordinating a construction programme",
    href: "/services/project-management",
  },
  {
    number: "03",
    name: "Renovation & Refurbishment",
    description:
      "We support residential and commercial property improvements through renovation, remodelling, building upgrades, remedial works and finishing.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Refurbished interior with upgraded finishes",
    href: "/services/renovation-refurbishment",
  },
  {
    number: "04",
    name: "Facilities Management",
    description:
      "We help organisations and property owners maintain building performance through coordinated facilities management, planned maintenance, inspections and operational support.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    alt: "Managed commercial building interior kept in operational order",
    href: "/services/facilities-management",
  },
  {
    number: "05",
    name: "Technical & Building Maintenance",
    description:
      "We coordinate technical building support covering electrical, mechanical, plumbing, repairs, remedial works and building systems.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    alt: "Technician servicing building mechanical and electrical systems",
    href: "/services/technical-maintenance",
  },
  {
    number: "06",
    name: "Office Fit-outs & Procurement",
    description:
      "We support workspace improvements through office fit-outs, specialist sourcing, materials procurement and installation coordination.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary office fit-out with considered materials and finishes",
    href: "/services/office-fit-outs-procurement",
  },
];

export default function CoreServices() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
        Our Six Core Services.
      </h2>

      {/* Three / two / one column grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <article
            key={service.number}
            style={{ animationDelay: `${0.06 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <Link
              href={service.href}
              className="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-line"
            >
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>

            <span className="mt-5 text-sm font-medium tabular-nums text-bronze">
              {service.number}
            </span>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              <Link
                href={service.href}
                className="transition-opacity duration-200 hover:opacity-70"
              >
                {service.name}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {service.description}
            </p>

            <Link
              href={service.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-opacity duration-200 hover:opacity-70"
            >
              Explore Service
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
