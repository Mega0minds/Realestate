"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Project = {
  name: string;
  category: string;
  location: string;
  description: string;
  // Completion status is only shown when verified by the client.
  status?: string;
  image: string;
  alt: string;
  href: string;
};

/**
 * Placeholder portfolio — NOT real STARNOR WEISE projects.
 *
 * These entries exist only to establish layout and are clearly labelled as
 * placeholders in the UI. Replace each with verified project names,
 * descriptions, locations, completion status and owned photography once the
 * client supplies them. This array is the single source of truth and is
 * structured to map directly onto CMS entries, so projects can be added or
 * updated without touching the markup below.
 */
const PROJECTS: Project[] = [
  {
    name: "Placeholder Project 01",
    category: "Construction",
    location: "Location to be confirmed",
    description:
      "Illustrative layout only. Replace with a verified new-build or structural assignment once supplied by the client.",
    status: "Awaiting verified details",
    image:
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=1400&q=80",
    alt: "Architectural photograph used as a layout placeholder — not a STARNOR WEISE project",
    href: "/projects",
  },
  {
    name: "Placeholder Project 02",
    category: "Renovation",
    location: "Location to be confirmed",
    description:
      "Illustrative layout only. Replace with a verified refurbishment or property improvement assignment once supplied by the client.",
    status: "Awaiting verified details",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80",
    alt: "Architectural photograph used as a layout placeholder — not a STARNOR WEISE project",
    href: "/projects",
  },
  {
    name: "Placeholder Project 03",
    category: "Property Improvement",
    location: "Location to be confirmed",
    description:
      "Illustrative layout only. Replace with a verified project coordination or delivery assignment once supplied by the client.",
    status: "Awaiting verified details",
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1400&q=80",
    alt: "Architectural photograph used as a layout placeholder — not a STARNOR WEISE project",
    href: "/projects",
  },
];

export default function SelectedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      {/* Intro — heading left, supporting text right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Our Portfolio
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            Discover the Work
            <br className="hidden sm:block" /> Behind Our Expertise.
          </h2>
        </div>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          Explore selected projects and assignments across construction,
          renovation and property improvement, reflecting our approach to
          project coordination and delivery.
        </p>
      </div>

      {/* Project grid — 1 / 2 / 3 columns */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <article
            key={project.name}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`group flex flex-col ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <a
              href={project.href}
              className="relative aspect-4/5 w-full overflow-hidden rounded-lg border border-line"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              {/* Clearly mark illustrative imagery */}
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-muted backdrop-blur-sm">
                Placeholder
              </span>
            </a>

            {/* Category · Location */}
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {project.category}
              <span className="mx-2 text-line">·</span>
              {project.location}
            </p>

            <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-charcoal">
              {project.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            {project.status && (
              <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted">
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full bg-line"
                />
                {project.status}
              </p>
            )}

            <a
              href={project.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-opacity duration-200 hover:opacity-70"
            >
              View Project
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

      {/* View all */}
      <div className="mt-14 flex justify-center md:mt-16">
        <a
          href="/projects"
          className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal"
        >
          View All Projects
        </a>
      </div>
    </section>
  );
}
