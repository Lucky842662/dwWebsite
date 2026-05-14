// "use client";

// import { useRef } from "react";
// import Link from "next/link";
// import { gsap, useGSAP } from "@/lib/gsap";
// import { Container } from "@/components/ui/Container";
// import { cn } from "@/lib/utils";

// type LogoSpec = {
//   text: string;
//   href: string;
//   ariaLabel: string;
//   featured?: boolean;
//   altNote: string;
// };

// const LOGOS: LogoSpec[] = [
//   {
//     text: "EKATRA",
//     href: "/work/ekatra-shark-tank-india",
//     ariaLabel: "View Ekatra case study",
//     featured: true,
//     altNote: "[REAL-LOGO-NEEDED: Ekatra brand SVG]",
//   },
//   {
//     text: "NORTHERN.",
//     href: "/work",
//     ariaLabel: "View Northern. case study",
//     altNote: "[REAL-LOGO-NEEDED: Northern. brand SVG]",
//   },
//   {
//     text: "KAVA & CO",
//     href: "/work",
//     ariaLabel: "View Kava & Co case study",
//     altNote: "[REAL-LOGO-NEEDED: Kava & Co brand SVG]",
//   },
//   {
//     text: "URBAN ROOTS",
//     href: "/work",
//     ariaLabel: "View Urban Roots case study",
//     altNote: "[REAL-LOGO-NEEDED: Urban Roots brand SVG]",
//   },
//   {
//     text: "LOOM HOUSE",
//     href: "/work",
//     ariaLabel: "View Loom House case study",
//     altNote: "[REAL-LOGO-NEEDED: Loom House brand SVG]",
//   },
//   {
//     text: "WILDFOLK",
//     href: "/work",
//     ariaLabel: "View Wildfolk case study",
//     altNote: "[REAL-LOGO-NEEDED: Wildfolk brand SVG]",
//   },
//   {
//     text: "STUDIO 7",
//     href: "/work",
//     ariaLabel: "View Studio 7 case study",
//     altNote: "[REAL-LOGO-NEEDED: Studio 7 brand SVG]",
//   },
// ];

// function Wordmark({ text, className }: { text: string; className?: string }) {
//   // Estimate viewBox width by char-count so the SVG keeps aspect ratio when sized via h-10 w-auto.
//   const fontSize = 36;
//   const charWidth = fontSize * 0.55;
//   const estimated = Math.max(60, Math.round(text.length * charWidth));
//   return (
//     <svg
//       role="img"
//       aria-label={text}
//       viewBox={`0 0 ${estimated} 40`}
//       preserveAspectRatio="xMinYMid meet"
//       className={cn("block h-10 w-auto", className)}
//     >
//       <text
//         x="0"
//         y="30"
//         fontSize={fontSize}
//         fontWeight={600}
//         letterSpacing="-0.02em"
//         fill="currentColor"
//         className="font-display"
//       >
//         {text}
//       </text>
//     </svg>
//   );
// }

// function reduced() {
//   return (
//     typeof window !== "undefined" &&
//     window.matchMedia("(prefers-reduced-motion: reduce)").matches
//   );
// }

// export function LogoWall() {
//   const rootRef = useRef<HTMLElement | null>(null);

//   useGSAP(
//     () => {
//       if (reduced()) {
//         gsap.set([".logo-eyebrow", ".logo-item"], { opacity: 1, y: 0 });
//         return;
//       }
//       gsap.fromTo(
//         ".logo-eyebrow",
//         { opacity: 0, y: 8 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 0.4,
//           ease: "power2.out",
//           scrollTrigger: {
//             trigger: rootRef.current,
//             start: "top 85%",
//             once: true,
//           },
//         },
//       );
//       gsap.fromTo(
//         ".logo-item",
//         { opacity: 0, y: 12 },
//         {
//           opacity: 1,
//           y: 0,
//           duration: 0.5,
//           ease: "power2.out",
//           stagger: 0.06,
//           scrollTrigger: {
//             trigger: rootRef.current,
//             start: "top 85%",
//             once: true,
//           },
//         },
//       );
//     },
//     { scope: rootRef },
//   );

//   return (
//     <section
//       ref={rootRef}
//       aria-label="Client logos"
//       className="bg-paper border-y border-bone py-12 md:py-20"
//     >
//       <Container>
//         <p className="logo-eyebrow text-center font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60 opacity-0">
//           Trusted by founders building category leaders
//         </p>

//         <ul
//           className={cn(
//             "mt-10 md:mt-12 list-none",
//             // mobile: horizontal snap scroller
//             "flex gap-12 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 scroll-px-6",
//             // tablet: 4-col grid (4 + 3)
//             "md:grid md:grid-cols-4 md:gap-x-10 md:gap-y-16 md:overflow-visible md:px-0 md:mx-0 md:pb-0 md:items-center md:justify-items-center md:scroll-px-0",
//             // desktop: single flex row distributed
//             "lg:flex lg:gap-8 lg:justify-between lg:items-center",
//           )}
//         >
//           {LOGOS.map((logo) => (
//             <li
//               key={logo.text}
//               className="logo-item opacity-0 shrink-0 snap-start lg:shrink"
//             >
//               {logo.featured ? (
//                 <Link
//                   href={logo.href}
//                   aria-label={logo.ariaLabel}
//                   className="group inline-flex flex-col gap-2 items-start transition-transform duration-[250ms] ease-out hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
//                 >
//                   <div className="relative border border-bone rounded-sm p-3">
//                     <Wordmark
//                       text={logo.text}
//                       className="text-ink/40 transition-colors duration-[250ms] ease-out group-hover:text-ink"
//                     />
//                   </div>
//                   <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/60 whitespace-nowrap">
//                     <span aria-hidden className="text-accent">
//                       ★
//                     </span>{" "}
//                     As seen on Shark Tank India
//                   </p>
//                   <span className="sr-only">{logo.altNote}</span>
//                 </Link>
//               ) : (
//                 <Link
//                   href={logo.href}
//                   aria-label={logo.ariaLabel}
//                   className="group block transition-transform duration-[250ms] ease-out hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
//                 >
//                   <Wordmark
//                     text={logo.text}
//                     className="text-ink/40 transition-colors duration-[250ms] ease-out group-hover:text-ink"
//                   />
//                   <span className="sr-only">{logo.altNote}</span>
//                 </Link>
//               )}
//             </li>
//           ))}
//         </ul>
//       </Container>
//     </section>
//   );
// }
"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type LogoSpec = {
  text: string;
  href: string;
  ariaLabel: string;
  featured?: boolean;
  altNote: string;
};

const LOGOS: LogoSpec[] = [
  {
    text: "EKATRA",
    href: "/work/ekatra-shark-tank-india",
    ariaLabel: "View Ekatra case study",
    featured: true,
    altNote: "[REAL-LOGO-NEEDED: Ekatra brand SVG]",
  },
  {
    text: "NORTHERN.",
    href: "/work",
    ariaLabel: "View Northern. case study",
    altNote: "[REAL-LOGO-NEEDED: Northern. brand SVG]",
  },
  {
    text: "KAVA & CO",
    href: "/work",
    ariaLabel: "View Kava & Co case study",
    altNote: "[REAL-LOGO-NEEDED: Kava & Co brand SVG]",
  },
  {
    text: "URBAN ROOTS",
    href: "/work",
    ariaLabel: "View Urban Roots case study",
    altNote: "[REAL-LOGO-NEEDED: Urban Roots brand SVG]",
  },
  {
    text: "LOOM HOUSE",
    href: "/work",
    ariaLabel: "View Loom House case study",
    altNote: "[REAL-LOGO-NEEDED: Loom House brand SVG]",
  },
  {
    text: "WILDFOLK",
    href: "/work",
    ariaLabel: "View Wildfolk case study",
    altNote: "[REAL-LOGO-NEEDED: Wildfolk brand SVG]",
  },
  {
    text: "STUDIO 7",
    href: "/work",
    ariaLabel: "View Studio 7 case study",
    altNote: "[REAL-LOGO-NEEDED: Studio 7 brand SVG]",
  },
];

function Wordmark({ text, className }: { text: string; className?: string }) {
  // Estimate viewBox width by char-count so the SVG keeps aspect ratio when sized via h-10 w-auto.
  const fontSize = 36;
  const charWidth = fontSize * 0.55;
  const estimated = Math.max(60, Math.round(text.length * charWidth));
  return (
    <svg
      role="img"
      aria-label={text}
      viewBox={`0 0 ${estimated} 40`}
      preserveAspectRatio="xMinYMid meet"
      className={cn("block h-10 w-auto", className)}
    >
      <text
        x="0"
        y="30"
        fontSize={fontSize}
        fontWeight={600}
        letterSpacing="-0.02em"
        fill="currentColor"
        className="font-display"
      >
        {text}
      </text>
    </svg>
  );
}

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function LogoWall() {
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set([".logo-eyebrow", ".logo-item"], { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".logo-eyebrow",
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
      gsap.fromTo(
        ".logo-item",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );

      // Right-to-left marquee animation for the logo track
      const track = trackRef.current;
      if (track) {
        // Track contains the original logos + a duplicate set, so animating
        // by -50% creates a seamless infinite loop.
        const marquee = gsap.to(track, {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });

        // Pause on hover for usability
        const onEnter = () => marquee.pause();
        const onLeave = () => marquee.play();
        track.addEventListener("mouseenter", onEnter);
        track.addEventListener("mouseleave", onLeave);

        return () => {
          track.removeEventListener("mouseenter", onEnter);
          track.removeEventListener("mouseleave", onLeave);
          marquee.kill();
        };
      }
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-label="Client logos"
      className="bg-paper border-y border-bone py-12 md:py-20"
    >
      <Container>
        <p className="logo-eyebrow text-center font-mono text-[14px] uppercase tracking-[0.04em] text-ink/60 opacity-0">
          Trusted by founders building category leaders
        </p>
      </Container>

      {/* Marquee viewport — full-bleed so logos can scroll edge to edge */}
      <div className="mt-10 md:mt-12 overflow-hidden w-full">
        <ul
          ref={trackRef}
          className={cn(
            "list-none flex items-center gap-12 lg:gap-16 w-max",
            "will-change-transform",
          )}
        >
          {[...LOGOS, ...LOGOS].map((logo, idx) => (
            <li
              key={`${logo.text}-${idx}`}
              className="logo-item opacity-0 shrink-0"
              aria-hidden={idx >= LOGOS.length ? true : undefined}
            >
              {logo.featured ? (
                <Link
                  href={logo.href}
                  aria-label={logo.ariaLabel}
                  className="group inline-flex flex-col gap-2 items-start transition-transform duration-[250ms] ease-out hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  tabIndex={idx >= LOGOS.length ? -1 : 0}
                >
                  <div className="relative border border-bone rounded-sm p-3">
                    <Wordmark
                      text={logo.text}
                      className="text-ink/40 transition-colors duration-[250ms] ease-out group-hover:text-ink"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/60 whitespace-nowrap">
                    <span aria-hidden className="text-accent">
                      ★
                    </span>{" "}
                    As seen on Shark Tank India
                  </p>
                  <span className="sr-only">{logo.altNote}</span>
                </Link>
              ) : (
                <Link
                  href={logo.href}
                  aria-label={logo.ariaLabel}
                  className="group block transition-transform duration-[250ms] ease-out hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  tabIndex={idx >= LOGOS.length ? -1 : 0}
                >
                  <Wordmark
                    text={logo.text}
                    className="text-ink/40 transition-colors duration-[250ms] ease-out group-hover:text-ink"
                  />
                  <span className="sr-only">{logo.altNote}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}