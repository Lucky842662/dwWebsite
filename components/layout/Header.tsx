"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
] as const;

const HIDE_THRESHOLD = 200;
const SOLID_THRESHOLD = 100;

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const topLineRef = useRef<HTMLSpanElement | null>(null);
  const midLineRef = useRef<HTMLSpanElement | null>(null);
  const botLineRef = useRef<HTMLSpanElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const burgerTlRef = useRef<gsap.core.Timeline | null>(null);

  // Build hamburger ↔ X timeline once
  useGSAP(() => {
    const reduced = prefersReducedMotion();
    const dur = reduced ? 0 : 0.25;
    burgerTlRef.current = gsap
      .timeline({ paused: true })
      .to(topLineRef.current, { rotate: 45, y: 8, duration: dur, ease: "power2.out" }, 0)
      .to(midLineRef.current, { opacity: 0, duration: reduced ? 0 : 0.15, ease: "power2.out" }, 0)
      .to(botLineRef.current, { rotate: -45, y: -8, duration: dur, ease: "power2.out" }, 0);
  });

  // Scroll-driven solid bg + show/hide
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setSolid(y > SOLID_THRESHOLD);
        if (y <= HIDE_THRESHOLD) {
          setHidden(false);
        } else {
          setHidden(self.direction === 1);
        }
      },
    });
    return () => st.kill();
  });

  // Play / reverse the burger timeline when open toggles
  useEffect(() => {
    const tl = burgerTlRef.current;
    if (!tl) return;
    if (open) tl.play();
    else tl.reverse();
  }, [open]);

  // Body scroll lock + ESC close
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Stagger reveal of menu links on open
  useGSAP(
    () => {
      const menuEl = menuRef.current;
      if (!menuEl || !open) return;
      const reduced = prefersReducedMotion();
      const items = menuEl.querySelectorAll<HTMLElement>("[data-menu-item]");
      if (reduced) {
        gsap.set(items, { y: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", stagger: 0.05 },
      );
    },
    { dependencies: [open] },
  );

  // Focus trap inside menu when open
  useEffect(() => {
    if (!open) return;
    const menuEl = menuRef.current;
    if (!menuEl) return;

    const focusables = Array.from(
      menuEl.querySelectorAll<HTMLElement>(
        'a, button, [tabindex]:not([tabindex="-1"])',
      ),
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || focusables.length === 0) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    menuEl.addEventListener("keydown", onKey);
    return () => menuEl.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 inset-x-0 z-50",
          "will-change-transform",
          "transition-[transform,background-color,box-shadow,border-color] duration-300 ease-out",
          solid
            ? "bg-paper shadow-[0_1px_0_rgba(0,0,0,0.06)] border-b border-transparent"
            : "bg-paper/80 backdrop-blur-lg border-b border-bone",
          hidden ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <Container>
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LEFT — Logo */}
            <Link
              href="/"
              aria-label="Digital Whopper home"
              onClick={() => setOpen(false)}
              className="group inline-flex items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <span className="font-display font-semibold text-[22px] leading-none text-ink">
                Whopper
              </span>
              <span
                aria-hidden
                className="font-display font-semibold text-[22px] leading-none text-accent inline-block origin-bottom-left transition-transform duration-200 ease-out group-hover:scale-[1.4]"
              >
                .
              </span>
            </Link>

            {/* CENTER — Nav (desktop only) */}
            <nav aria-label="Main" className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative font-body text-[14px] font-medium transition-colors duration-200 ease-out",
                      "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full",
                      "after:origin-left after:scale-x-0 after:bg-accent",
                      "after:transition-transform after:duration-300 after:ease-out",
                      "hover:after:scale-x-100",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                      active ? "text-accent" : "text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT — Desktop CTA / Mobile hamburger */}
            <div className="flex items-center">
              <Link
                href="/contact"
                className={cn(
                  "hidden md:inline-flex items-center justify-center",
                  "h-11 px-5 text-sm font-medium font-body",
                  "bg-ink text-paper transition-colors duration-200 ease-out hover:bg-accent",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                )}
              >
                Book a 20-min call
                <span aria-hidden className="ml-1">
                  →
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={cn(
                  "md:hidden grid place-items-center h-11 w-11 -mr-2",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                )}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span aria-hidden className="relative block w-6 h-[18px]">
                  <span
                    ref={topLineRef}
                    className="absolute left-0 top-0 block w-6 h-[2px] bg-ink"
                  />
                  <span
                    ref={midLineRef}
                    className="absolute left-0 top-1/2 -translate-y-1/2 block w-6 h-[2px] bg-ink"
                  />
                  <span
                    ref={botLineRef}
                    className="absolute left-0 bottom-0 block w-6 h-[2px] bg-ink"
                  />
                </span>
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!open}
        className="md:hidden fixed inset-0 z-40 bg-ink text-paper p-8 pt-24 flex flex-col"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-6 mt-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-menu-item
              onClick={() => setOpen(false)}
              className={cn(
                "font-display font-semibold text-[32px] leading-none not-italic",
                "transition-[font-style,color] duration-200 ease-out",
                "hover:italic hover:text-accent",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
