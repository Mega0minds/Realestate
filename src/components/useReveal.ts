"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-into-view reveal, matching the homepage pattern used in
 * WhyChooseUs and SelectedProjects. Returns a ref to attach to the
 * section and a boolean that flips true once it enters the viewport.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.15,
) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}
