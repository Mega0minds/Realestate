"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Value = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Placeholder imagery (Unsplash) — swap for owned photography later.
const VALUES: Value[] = [
  {
    number: "01",
    title: "Integrated Expertise",
    description:
      "Multiple property and building solutions coordinated under one approach.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80",
    alt: "Modern architectural façade with layered glass and stone",
  },
  {
    number: "02",
    title: "Technical Competence",
    description:
      "Practical knowledge and specialist resources for complex property requirements.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80",
    alt: "Precise concrete and steel structure viewed from below",
  },
  {
    number: "03",
    title: "Structured Delivery",
    description: "Organised planning, coordination and project oversight.",
    image:
      "https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&w=1400&q=80",
    alt: "Ordered geometric building elevation",
  },
  {
    number: "04",
    title: "Quality & Accountability",
    description:
      "Attention to quality, cost, communication and client expectations.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
    alt: "Refined interior with considered finishes and natural light",
  },
];

export default function WhyChooseUs() {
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
            Why STARNOR WEISE
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.9rem]">
            The right expertise.
            <br className="hidden sm:block" /> A more reliable approach.
          </h2>
        </div>
        <p className="max-w-md text-[0.95rem] leading-relaxed text-muted lg:col-span-5 lg:self-end lg:pb-2">
          We bring together practical expertise, structured project management
          and coordinated specialist resources to help clients achieve better
          property outcomes.
        </p>
      </div>

      {/* Four value proposition blocks */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16">
        {VALUES.map((value, i) => (
          <article
            key={value.number}
            style={{ animationDelay: `${0.08 * i}s` }}
            className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors duration-300 hover:border-charcoal/25 ${
              visible ? "sw-animate" : "opacity-0"
            }`}
          >
            <div className="relative aspect-16/10 w-full overflow-hidden">
              <Image
                src={value.image}
                alt={value.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>

            <div className="flex flex-1 flex-col p-8 md:p-9">
              <span className="text-sm font-medium tabular-nums text-muted">
                {value.number}
              </span>
              <h3 className="mt-4 text-base font-semibold uppercase tracking-[0.14em] text-charcoal">
                {value.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
