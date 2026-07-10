"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and flips to `true` once it enters the viewport.
 * Fires once — the observer disconnects after the first intersection.
 */
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/** Tailwind classes for the fade-up reveal driven by useInView. */
export function revealClasses(inView: boolean): string {
  return `transition-all duration-300 ease-out ${
    inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
  }`;
}
