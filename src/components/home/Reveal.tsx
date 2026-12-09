"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  from?: "bottom" | "left" | "right"; // direction the content slides in from
};

// Fades and slides its children in the first time they scroll into view.
export default function Reveal({ children, className = "", delay = 0, from = "bottom" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const direction = from === "bottom" ? "" : `reveal-from-${from}`;

  return (
    <div ref={ref} className={`reveal ${direction} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
