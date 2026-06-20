"use client";

import { createElement, useEffect, useRef, useState } from "react";

/**
 * Scroll-reveal wrapper (progressive enhancement).
 *
 * Reliability notes: why this is a hand-rolled IntersectionObserver and not
 * Framer's `whileInView`:
 *  - Content already in the viewport on first paint (e.g. page heroes, or any
 *    section after a client-side navigation) must appear IMMEDIATELY. Some
 *    observer-based libraries don't fire for already-visible elements until a
 *    scroll/resize event, which leaves those sections stuck at opacity:0.
 *  - So on mount we synchronously check if the element is in view and reveal it
 *    right away; only off-screen elements wait for the observer.
 *  - If IntersectionObserver is unavailable, or the user prefers reduced motion,
 *    we show content instantly with no transform.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    // Already in (or near) the viewport on mount → reveal immediately.
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className,
      style: {
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${y}px)`,
        transition: "opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)",
        transitionDelay: shown ? `${delay}s` : "0s",
        willChange: "opacity, transform",
      },
    },
    children
  );
}
