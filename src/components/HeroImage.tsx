"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HeroImage() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when the frame first enters from the bottom,
      // 1 once it has travelled fully past the top of the viewport.
      const p = Math.min(
        1,
        Math.max(0, (vh - rect.top) / (vh + rect.height)),
      );

      // Base scale keeps edges covered while we parallax-translate.
      const scale = 1.08 + p * 0.1; // 1.08 → 1.18, the "zoom in" feel
      const translate = (p - 0.5) * 48; // gentle vertical parallax
      img.style.transform = `translate3d(0, ${translate}px, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="sw-reveal sw-delay-4 mt-10 overflow-hidden rounded-xl md:mt-14"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden sm:aspect-16/8 lg:aspect-21/9">
        <div
          ref={imgRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: "scale(1.08)" }}
        >
          <Image
            src="/image/hero.jpeg"
            alt="STARNOR WEISE commercial building with charcoal and stone façade"
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
