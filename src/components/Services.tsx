"use client";

import Image from "next/image";
import { useState } from "react";

const CATEGORIES = [
  "All Services",
  "Construction",
  "Project Management",
  "Renovation",
  "Facilities Management",
  "Technical Maintenance",
];

type Service = {
  name: string;
  category: string;
  description: string;
  image: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const SERVICES: Service[] = [
  {
    name: "Construction",
    category: "Construction",
    description:
      "Delivering new-build and structural works with disciplined programme and quality control.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Project Management",
    category: "Project Management",
    description:
      "Coordinating teams, budgets and timelines to keep every project on track end to end.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Renovation",
    category: "Renovation",
    description:
      "Refurbishing and upgrading existing assets to extend their life and raise their value.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Facilities Management",
    category: "Facilities Management",
    description:
      "Running buildings day to day so they stay safe, efficient and ready for their occupants.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Technical Maintenance",
    category: "Technical Maintenance",
    description:
      "Planned and reactive upkeep of mechanical, electrical and building systems.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Advisory & Consultancy",
    category: "Project Management",
    description:
      "Guiding owners on strategy, compliance and the right route to better property outcomes.",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Services() {
  const [active, setActive] = useState("All Services");

  const visible =
    active === "All Services"
      ? SERVICES
      : SERVICES.filter((s) => s.category === active);

  return (
    <section className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14">
      {/* Intro — heading left, supporting text right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:col-span-7 lg:text-[2.9rem]">
          We deliver solutions that make properties work better.
        </h2>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:pt-2">
          From construction and project management to renovation and facilities
          management, we help businesses and property owners manage, improve and
          maintain their assets.
        </p>
      </div>

      {/* Category filter bar */}
      <div className="mt-12 overflow-x-auto md:mt-14">
        <div className="inline-flex min-w-full gap-1 rounded-full border border-line bg-white p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[0.82rem] font-medium transition-colors duration-200 ${
                active === cat
                  ? "bg-charcoal text-white"
                  : "text-muted hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-heading */}
      <h3 className="mt-14 text-2xl font-semibold tracking-[-0.01em] text-charcoal md:mt-16">
        Explore Our Services
      </h3>

      {/* Service cards */}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((service) => (
          <article key={service.name} className="group flex flex-col">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg">
              <Image
                src={service.image}
                alt={service.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <h4 className="mt-5 text-lg font-semibold text-charcoal">
              {service.name}
            </h4>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {service.description}
            </p>

            <a
              href="#"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-opacity duration-200 hover:opacity-70"
            >
              Explore Service
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
