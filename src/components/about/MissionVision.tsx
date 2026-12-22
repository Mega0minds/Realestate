"use client";

import { useReveal } from "../useReveal";

export default function MissionVision() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="mx-auto w-full max-w-350 px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Mission — light block */}
        <article
          className={`flex flex-col rounded-xl border border-line bg-white p-8 md:p-12 ${
            visible ? "sw-animate" : "opacity-0"
          }`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Our Mission
          </p>
          <p className="mt-6 text-2xl font-semibold leading-[1.25] tracking-[-0.01em] text-charcoal sm:text-[1.75rem]">
            To provide practical and integrated property solutions through
            professional project management, technical expertise and accountable
            service delivery.
          </p>
        </article>

        {/* Vision — dark block */}
        <article
          className={`flex flex-col rounded-xl bg-charcoal p-8 text-white md:p-12 ${
            visible ? "sw-animate sw-delay-2" : "opacity-0"
          }`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            Our Vision
          </p>
          <p className="mt-6 text-2xl font-semibold leading-[1.25] tracking-[-0.01em] sm:text-[1.75rem]">
            To be a trusted provider of property and built-environment
            solutions, recognised for professionalism, technical competence and
            reliable delivery.
          </p>
        </article>
      </div>

      {/* Honesty note — these statements are proposed copy for client sign-off. */}
      <p className="mt-6 flex items-center gap-2 text-xs text-muted">
        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-line"
        />
        Proposed mission and vision statements — presented for client approval.
      </p>
    </section>
  );
}
