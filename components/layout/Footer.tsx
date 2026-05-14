"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type LinkItem = { label: string; href: string };

const SERVICES: LinkItem[] = [
  { label: "SEO", href: "/services/seo" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Social Media", href: "/services/social-media" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Shopify Development", href: "/services/shopify-development" },
];

const COMPANY: LinkItem[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const RESOURCES: LinkItem[] = [
  { label: "Free Shopify Audit", href: "/resources/shopify-audit" },
  { label: "Free Meta Audit", href: "/resources/meta-audit" },
  { label: "Benchmark Report", href: "/resources/benchmark-report" },
  { label: "Newsletter", href: "/resources/newsletter" },
];

const CERTIFICATIONS = [
  "Google Partner",
  "Meta Business Partner",
  "Shopify Partner",
  "★ 4.9 on Clutch",
];

type Social = { label: string; href: string; icon: React.ReactNode };

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.732a1.764 1.764 0 110-3.528 1.764 1.764 0 010 3.528zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M18.244 2H21.5l-7.5 8.6L23 22h-7.067l-5.53-7.226L4 22H.745L8.75 12.788.5 2h7.244l5 6.583L18.244 2zm-1.17 18.114h1.832L6.6 3.732H4.628l12.446 16.382z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.311.975.975 1.249 2.242 1.311 3.608.058 1.266.069 1.646.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.336 2.633-1.311 3.608-.975.975-2.242 1.249-3.608 1.311-1.266.058-1.646.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.336-3.608-1.311-.975-.975-1.249-2.242-1.311-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.336-2.633 1.311-3.608.975-.975 2.242-1.249 3.608-1.311C8.416 2.175 8.796 2.163 12 2.163zM12 0C8.741 0 8.332.014 7.052.072 5.196.157 3.546.594 2.225 1.915.904 3.236.467 4.886.382 6.742.324 8.022.31 8.431.31 12c0 3.569.014 3.978.072 5.258.085 1.856.522 3.506 1.843 4.827 1.321 1.321 2.971 1.758 4.827 1.843 1.28.058 1.689.072 5.258.072 3.569 0 3.978-.014 5.258-.072 1.856-.085 3.506-.522 4.827-1.843 1.321-1.321 1.758-2.971 1.843-4.827.058-1.28.072-1.689.072-5.258 0-3.569-.014-3.978-.072-5.258-.085-1.856-.522-3.506-1.843-4.827C20.454.594 18.804.157 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <polyline points="3,5 6,8 9,5" />
    </svg>
  );
}

const SOCIALS: Social[] = [
  { label: "LinkedIn", href: "#", icon: <LinkedInIcon /> },
  { label: "X", href: "#", icon: <XIcon /> },
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "YouTube", href: "#", icon: <YouTubeIcon /> },
];

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: LinkItem[];
  className?: string;
}) {
  return (
    <details
      open
      className={cn("group border-b border-paper/15 md:border-0", className)}
    >
      <summary
        className={cn(
          "flex items-center justify-between cursor-pointer py-4 md:py-0 list-none",
          "md:pointer-events-none",
          "[&::-webkit-details-marker]:hidden",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        )}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
          {title}
        </span>
        <ChevronIcon className="md:hidden text-paper/60 transition-transform duration-200 ease-out group-open:rotate-180" />
      </summary>
      <ul className="pb-4 md:pb-0 md:mt-4 space-y-3 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="font-body text-[14px] text-paper hover:text-paper/60 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Footer() {
  const rootRef = useRef<HTMLElement | null>(null);
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".footer-fade", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".footer-fade",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 90%",
            once: true,
          },
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <footer
      ref={rootRef}
      role="contentinfo"
      className="bg-ink text-paper pt-16 md:pt-24 pb-8 md:pb-12"
    >
      <Container>
        <div className="footer-fade opacity-0">
          {/* Top row */}
          <div className="md:grid md:grid-cols-12 md:gap-12">
            {/* Column 1 — brand, always visible */}
            <div className="md:col-span-4">
              <Link
                href="/"
                className="group inline-flex items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                aria-label="Digital Whopper home"
              >
                <span className="font-display font-semibold text-[36px] leading-none text-paper">
                  Whopper
                </span>
                <span
                  aria-hidden
                  className="font-display font-semibold text-[36px] leading-none text-accent"
                >
                  .
                </span>
              </Link>

              <p
                className="mt-4 font-body text-[14px] leading-[1.55] text-paper/70"
                style={{ maxWidth: "30ch" }}
              >
                Premium D2C growth — performance marketing, Shopify, and
                full-funnel content.
              </p>

              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
                Jaipur, Rajasthan · India
              </p>
              <a
                href="mailto:hello@digitalwhopper.com"
                className="block mt-2 font-mono text-[11px] tracking-[0.04em] text-paper/60 hover:text-paper transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4"
              >
                hello@digitalwhopper.com
              </a>
            </div>

            {/* Columns 2-4 — accordions on mobile, plain columns on md+ */}
            <nav aria-label="Services" className="md:col-span-3 mt-8 md:mt-0">
              <FooterColumn title="Services" links={SERVICES} />
            </nav>
            <nav aria-label="Company" className="md:col-span-3">
              <FooterColumn title="Company" links={COMPANY} />
            </nav>
            <nav aria-label="Resources" className="md:col-span-2">
              <FooterColumn title="Resources" links={RESOURCES} />
            </nav>
          </div>

          {/* Certifications */}
          <div className="mt-16 pt-8 border-t border-paper/15">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
              Partnerships & Certifications
            </p>
            <ul className="mt-4 flex flex-wrap gap-3 list-none">
              {CERTIFICATIONS.map((c) => (
                <li
                  key={c}
                  className="border border-paper/30 py-2 px-3 font-mono text-[11px] uppercase tracking-[0.04em] text-paper select-none"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom row */}
          <div className="mt-12 pt-8 border-t border-paper/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="font-mono text-[11px] tracking-[0.04em] text-paper/50 text-center md:text-left">
              © {year} Digital Whopper. All rights reserved.
            </p>

            <ul className="flex justify-center md:justify-end gap-2 list-none">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    aria-label={`Digital Whopper on ${s.label}`}
                    className="grid place-items-center w-11 h-11 text-paper/60 hover:text-paper transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    {s.icon}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
