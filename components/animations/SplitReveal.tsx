"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
};

export function SplitReveal({
  children,
  as: Tag = "h2",
  className,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { opacity: 1 });
        const inners = el.querySelectorAll<HTMLElement>(".sr-inner");
        inners.forEach((i) => (i.style.transform = "translateY(0)"));
        return;
      }

      const inners = el.querySelectorAll<HTMLElement>(".sr-inner");
      gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        inners,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.05,
          delay,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [children] },
  );

  const words = children.split(/\s+/);
  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref}
      className={className}
      style={{ opacity: 0 }}
      aria-label={children}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            className="sr-inner inline-block will-change-transform"
            style={{ transform: "translateY(110%)" }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Component>
  );
}
