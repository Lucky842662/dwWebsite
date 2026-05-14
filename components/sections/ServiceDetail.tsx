"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import type { ServiceData } from "@/lib/services-data";

/* ── Service-specific social proof ── */
const PROOF: Record<string, { quote: string; name: string; role: string; company: string }> = {
  seo: {
    quote: "They built an organic engine that now generates ₹8L/month without us touching ad spend. The compound effect hit at month four — exactly when they said it would.",
    name: "Rohan Kapoor",
    role: "Founder",
    company: "Kava & Co",
  },
  shopify: {
    quote: "Conversion rate went from 1.1% to 3.8% in 90 days. The checkout rebuild alone recovered ₹2.4L in abandoned orders the first month. We stopped looking at the old numbers.",
    name: "Priya Sharma",
    role: "Co-founder",
    company: "Northern Store",
  },
};

const REVENUE_OPTIONS = ["<₹5L", "₹5L–₹25L", "₹25L–₹1cr", "₹1cr+"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Status = "idle" | "submitting" | "success" | "error";

function isReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ════════════════════════════════════════════
   FAQ ITEM — GSAP height animation
   ════════════════════════════════════════════ */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  function toggle() {
    const el = bodyRef.current;
    if (!el) { setOpen((v) => !v); return; }
    tweenRef.current?.kill();

    if (!open) {
      setOpen(true);
      if (isReduced()) {
        gsap.set(el, { height: "auto", opacity: 1 });
      } else {
        tweenRef.current = gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.38, ease: "power2.out" },
        );
      }
    } else {
      if (isReduced()) {
        gsap.set(el, { height: 0, opacity: 0 });
        setOpen(false);
      } else {
        tweenRef.current = gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.28,
          ease: "power2.in",
          onComplete: () => setOpen(false),
        });
      }
    }
  }

  return (
    <div className="border-b border-ink/10 first:border-t">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-6 py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        <span className="font-body text-[16px] font-medium text-ink leading-[1.45] group-hover:text-accent transition-colors duration-200 ease-out">
          {question}
        </span>
        <span
          aria-hidden
          className={cn(
            "shrink-0 mt-px w-6 h-6 border border-ink/20 flex items-center justify-center",
            "font-mono text-[15px] leading-none text-ink/50 transition-[transform,color,background-color,border-color] duration-200 ease-out",
            open && "bg-ink text-paper border-ink rotate-45",
          )}
        >
          +
        </span>
      </button>
      <div
        ref={bodyRef}
        style={{ height: 0, opacity: 0, overflow: "hidden" }}
      >
        <p
          className="pb-7 font-body text-[15px] leading-[1.72] text-ink/60"
          style={{ maxWidth: "66ch" }}
        >
          {answer}
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   AUDIT FORM — email + storeUrl + revenue
   ════════════════════════════════════════════ */
function AuditForm({
  submitLabel,
  slug,
}: {
  submitLabel: string;
  slug: string;
}) {
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [revenue, setRevenue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const inputBase =
    "w-full bg-transparent border-b border-paper/25 text-paper text-[15px] py-3 placeholder:text-paper/30 outline-none transition-colors duration-200 ease-out focus:border-accent font-body";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs: Record<string, string> = {};
    if (!EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email";
    if (!storeUrl.trim()) {
      errs.storeUrl = "Enter your store URL";
    } else {
      try {
        new URL(storeUrl.trim());
      } catch {
        errs.storeUrl = "Include https://";
      }
    }
    if (!revenue) errs.revenue = "Select a revenue range";
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          storeUrl: storeUrl.trim(),
          revenue,
          challenge: "Other",
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="py-10 flex flex-col gap-5">
        <div className="w-10 h-10 bg-accent flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8l3.5 3.5L13 4" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="square" />
          </svg>
        </div>
        <p
          className="font-display italic font-normal text-paper"
          style={{ fontSize: "1.4rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}
        >
          Audit on the way.
        </p>
        <p className="font-body text-[14px] text-paper/55 leading-[1.65]" style={{ maxWidth: "34ch" }}>
          A senior strategist — not a BDR — will review your site and reply within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Request a free service audit" className="space-y-6">
      {/* Email */}
      <div>
        <label htmlFor={`sd-email-${slug}`} className="sr-only">Email address</label>
        <input
          id={`sd-email-${slug}`}
          type="email"
          autoComplete="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
          className={inputBase}
        />
        {errors.email && <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.email}</p>}
      </div>

      {/* Store URL */}
      <div>
        <label htmlFor={`sd-store-${slug}`} className="sr-only">Shopify store URL</label>
        <input
          id={`sd-store-${slug}`}
          type="url"
          autoComplete="url"
          placeholder="https://yourstore.com"
          value={storeUrl}
          onChange={(e) => { setStoreUrl(e.target.value); setErrors((p) => ({ ...p, storeUrl: "" })); }}
          className={inputBase}
        />
        {errors.storeUrl && <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.storeUrl}</p>}
      </div>

      {/* Revenue */}
      <fieldset>
        <legend className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/45">
          Monthly revenue
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {REVENUE_OPTIONS.map((opt) => (
            <label key={opt} className="cursor-pointer">
              <input
                type="radio"
                name={`sd-revenue-${slug}`}
                value={opt}
                className="peer sr-only"
                onChange={() => { setRevenue(opt); setErrors((p) => ({ ...p, revenue: "" })); }}
              />
              <span
                className={cn(
                  "block py-2 px-3 border border-paper/20 font-mono text-[11px] uppercase tracking-[0.04em] text-paper text-center",
                  "transition-colors duration-200 ease-out hover:border-paper/50",
                  "peer-checked:bg-accent peer-checked:text-ink peer-checked:border-accent",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-ink",
                )}
              >
                {opt}
              </span>
            </label>
          ))}
        </div>
        {errors.revenue && <p className="mt-1.5 font-mono text-[11px] text-accent">{errors.revenue}</p>}
      </fieldset>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "w-full h-12 flex items-center justify-center gap-2",
          "bg-accent text-ink font-body font-medium text-[14px]",
          "transition-colors duration-200 ease-out hover:bg-paper",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        )}
      >
        {status === "submitting" ? (
          <span
            aria-label="Submitting"
            className="inline-block w-4 h-4 border-2 border-ink border-t-transparent rounded-full animate-spin"
          />
        ) : (
          <>{submitLabel} <span aria-hidden>→</span></>
        )}
      </button>

      {status === "error" && (
        <p role="alert" className="font-mono text-[11px] text-accent">
          Something went wrong. Please try again.
        </p>
      )}

      <p className="font-mono text-[10px] tracking-[0.04em] text-paper/30">
        No pitch. No SDR. Just the audit, in 48 hours.
      </p>
    </form>
  );
}

/* ════════════════════════════════════════════
   SERVICE DETAIL — main component
   ════════════════════════════════════════════ */
export function ServiceDetail({ svc }: { svc: ServiceData }) {
  const heroRef = useRef<HTMLElement>(null);
  const approachRef = useRef<HTMLElement>(null);
  const deliverRef = useRef<HTMLElement>(null);
  const proofRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const proof = PROOF[svc.slug];

  /* ── Hero ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-h1-line .inner, .sd-hero-sub, .sd-hero-cta", { yPercent: 0, opacity: 1, y: 0 });
        gsap.set(".sd-stat-card", { opacity: 1, x: 0 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".sd-h1-line .inner", { yPercent: 100, stagger: 0.09, duration: 0.95 }, 0.15)
        .from(".sd-hero-sub", { opacity: 0, y: 18, duration: 0.65 }, 0.75)
        .from(".sd-hero-cta", { opacity: 0, y: 14, stagger: 0.08, duration: 0.5 }, 0.95)
        .from(".sd-stat-card", { opacity: 0, x: 48, duration: 0.85, ease: "power2.out" }, 0.3);
    },
    { scope: heroRef },
  );

  /* ── Approach ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-approach-line", { scaleX: 1 });
        gsap.set(".sd-phase", { opacity: 1, y: 0 });
        return;
      }
      const trigger = { trigger: approachRef.current, start: "top 75%", once: true } as const;
      gsap.fromTo(
        ".sd-approach-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.3, ease: "power3.out", transformOrigin: "0% 50%", scrollTrigger: trigger },
      );
      gsap.fromTo(
        ".sd-phase",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.13, scrollTrigger: trigger },
      );
    },
    { scope: approachRef },
  );

  /* ── Deliverables + Form ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-deliverable", { opacity: 1, x: 0 });
        gsap.set(".sd-audit-form", { opacity: 1, x: 0 });
        return;
      }
      const trigger = { trigger: deliverRef.current, start: "top 78%", once: true } as const;
      gsap.fromTo(
        ".sd-deliverable",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, scrollTrigger: trigger },
      );
      gsap.fromTo(
        ".sd-audit-form",
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.75, ease: "power3.out", scrollTrigger: trigger },
      );
    },
    { scope: deliverRef },
  );

  /* ── Proof ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-proof-inner, .sd-proof-attr", { opacity: 1, y: 0 });
        return;
      }
      const trigger = { trigger: proofRef.current, start: "top 80%", once: true } as const;
      gsap.fromTo(
        ".sd-proof-inner",
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: trigger },
      );
      gsap.fromTo(
        ".sd-proof-attr",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.35, scrollTrigger: trigger },
      );
    },
    { scope: proofRef },
  );

  /* ── FAQ ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-faq-item", { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        ".sd-faq-item",
        { opacity: 0, y: 18 },
        {
          opacity: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.07,
          scrollTrigger: { trigger: faqRef.current, start: "top 80%", once: true },
        },
      );
    },
    { scope: faqRef },
  );

  /* ── Final CTA ── */
  useGSAP(
    () => {
      if (isReduced()) {
        gsap.set(".sd-cta-line .inner, .sd-cta-sub, .sd-cta-btn", { yPercent: 0, opacity: 1, y: 0 });
        return;
      }
      const trigger = { trigger: ctaRef.current, start: "top 75%", once: true } as const;
      gsap.fromTo(
        ".sd-cta-line .inner",
        { yPercent: 100 },
        { yPercent: 0, duration: 0.95, ease: "power3.out", stagger: 0.1, scrollTrigger: trigger },
      );
      gsap.fromTo(
        ".sd-cta-sub",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power2.out", delay: 0.45, scrollTrigger: trigger },
      );
      gsap.fromTo(
        ".sd-cta-btn",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.08, delay: 0.62, scrollTrigger: trigger },
      );
    },
    { scope: ctaRef },
  );

  return (
    <div className="bg-paper">

      {/* ══════════════════════════════════════════
          HERO
          ══════════════════════════════════════════ */}
      <section
        ref={heroRef}
        aria-labelledby="sd-hero-heading"
        className="pt-20 md:pt-28 pb-24 md:pb-32 border-b border-bone"
      >
        <Container>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-12 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/45"
          >
            <Link href="/" className="hover:text-ink transition-colors duration-200 ease-out">Home</Link>
            <span aria-hidden className="mx-2">›</span>
            <Link href="/services" className="hover:text-ink transition-colors duration-200 ease-out">Services</Link>
            <span aria-hidden className="mx-2">›</span>
            <span className="text-ink">{svc.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left — copy */}
            <div className="col-span-12 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/45">
                {svc.eyebrow}
              </p>

              <h1
                id="sd-hero-heading"
                className="mt-5 font-display font-normal text-ink"
                style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)", lineHeight: 0.94, letterSpacing: "-0.03em", maxWidth: "22ch" }}
              >
                <span className="sd-h1-line block overflow-hidden" style={{ paddingBottom: "0.06em" }}>
                  <span className="inner inline-block">{svc.h1.lead}</span>
                </span>
                <span className="sd-h1-line block overflow-hidden" style={{ paddingBottom: "0.06em" }}>
                  <span className="inner inline-block italic">{svc.h1.italic}</span>
                </span>
                {svc.h1.tail && (
                  <span className="sd-h1-line block overflow-hidden" style={{ paddingBottom: "0.06em" }}>
                    <span className="inner inline-block">{svc.h1.tail}</span>
                  </span>
                )}
              </h1>

              <p
                className="sd-hero-sub mt-7 font-body leading-[1.6] text-ink/65"
                style={{ fontSize: "1.0625rem", maxWidth: "54ch" }}
              >
                {svc.sub}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className={cn(
                    "sd-hero-cta inline-flex items-center gap-2 h-12 px-7",
                    "bg-ink text-paper font-body font-medium text-[14px]",
                    "transition-colors duration-200 ease-out hover:bg-accent",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                  )}
                >
                  {svc.heroCtaLabel}
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="sd-hero-cta font-body text-[14px] text-ink/45 hover:text-ink transition-colors duration-200 underline underline-offset-4"
                >
                  All services
                </Link>
              </div>
            </div>

            {/* Right — stat card */}
            <div className="sd-stat-card col-span-12 lg:col-span-4 lg:col-start-9 flex items-start lg:pt-8">
              <div className="w-full border border-bone border-t-2 border-t-accent p-8 md:p-10">
                <p
                  className="font-display font-normal text-ink leading-none"
                  style={{ fontSize: "clamp(3rem, 5.5vw, 4.75rem)", letterSpacing: "-0.04em" }}
                >
                  {svc.heroStat.value}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/45">
                  {svc.heroStat.label}
                </p>

                <div className="mt-7 pt-7 border-t border-bone">
                  <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-ink/35 mb-3">
                    Our position
                  </p>
                  <p className="font-body text-[14px] leading-[1.65] text-ink/60 italic">
                    &ldquo;{svc.problem}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          APPROACH — How we work
          ══════════════════════════════════════════ */}
      <section
        ref={approachRef}
        aria-labelledby="sd-approach-heading"
        className="py-20 md:py-32 border-b border-bone"
      >
        <Container>
          <div className="grid grid-cols-12 gap-6">
            {/* Sticky label */}
            <div className="col-span-12 md:col-span-3">
              <p
                id="sd-approach-heading"
                className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32"
              >
                How we work
              </p>
            </div>

            {/* Phases */}
            <div className="col-span-12 md:col-span-9">
              <div className="relative">
                {/* Desktop horizontal connector line */}
                <span
                  aria-hidden
                  className="sd-approach-line hidden md:block absolute top-[5px] left-0 right-0 h-px bg-ink/12"
                  style={{ transform: "scaleX(0)", transformOrigin: "0 50%" }}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                  {svc.approach.map((phase, i) => (
                    <div key={phase.title} className="sd-phase relative pt-6 md:pt-8">
                      {/* Accent dot sits on the connector line */}
                      <span
                        aria-hidden
                        className="absolute top-0 left-0 block w-[10px] h-[10px] bg-accent"
                      />

                      <div className="pt-2">
                        <span className="font-mono text-[11px] text-ink/30 tracking-[0.04em]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className="mt-3 font-display italic font-normal text-ink"
                          style={{
                            fontSize: "clamp(1.5rem, 2.4vw, 2rem)",
                            lineHeight: 1.1,
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {phase.title}
                        </h3>
                        <p className="mt-4 font-body text-[14px] leading-[1.68] text-ink/60">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          DELIVERABLES + AUDIT FORM
          ══════════════════════════════════════════ */}
      <section
        ref={deliverRef}
        aria-label="Service deliverables and free audit"
        className="py-20 md:py-32 border-b border-bone"
      >
        <Container>
          <div className="grid grid-cols-12 gap-6 lg:gap-16">
            {/* Deliverables */}
            <div className="col-span-12 lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-10">
                What you get
              </p>

              <ul className="list-none">
                {svc.deliverables.map((item, i) => (
                  <li
                    key={i}
                    className="sd-deliverable flex items-start gap-5 py-5 border-b border-ink/8 first:pt-0 last:border-b-0"
                  >
                    <span className="font-mono text-[12px] text-accent shrink-0 mt-0.5 leading-none tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-[16px] leading-[1.55] text-ink/80">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-8 border-t border-bone">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/30 mb-3">
                  Pricing signal
                </p>
                <p className="font-body text-[15px] text-ink/60 leading-[1.65]">
                  {svc.pricing.text}
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center font-body text-[14px] font-medium text-ink underline underline-offset-4 transition-colors duration-200 ease-out hover:text-accent group"
                >
                  {svc.pricing.cta}
                  <span
                    aria-hidden
                    className="ml-1 inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>

            {/* Audit form */}
            <div className="sd-audit-form col-span-12 lg:col-span-5 lg:col-start-8">
              <div className="bg-ink text-paper p-8 md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/38 mb-2">
                  Free audit
                </p>
                <p
                  className="font-display italic font-normal text-paper mb-8"
                  style={{
                    fontSize: "clamp(1.35rem, 2.2vw, 1.7rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Free audit &amp; quote<br />in 48 hours.
                </p>
                <AuditForm
                  submitLabel={svc.audit.submitLabel}
                  slug={svc.slug}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          PROOF — Client testimonial
          ══════════════════════════════════════════ */}
      {proof && (
        <section
          ref={proofRef}
          aria-label="Client testimonial"
          className="bg-bone py-20 md:py-32"
        >
          <Container>
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-9 md:col-start-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-12">
                  In their words
                </p>

                <blockquote>
                  <p
                    className="sd-proof-inner font-display italic font-normal text-ink"
                    style={{
                      fontSize: "clamp(1.5rem, 3.2vw, 2.6rem)",
                      lineHeight: 1.22,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    &ldquo;{proof.quote}&rdquo;
                  </p>

                  <footer className="sd-proof-attr mt-10 flex items-center gap-5">
                    {/* Accent rule */}
                    <span aria-hidden className="block w-8 h-[2px] bg-accent shrink-0" />
                    <div>
                      <p className="font-body text-[15px] font-semibold text-ink leading-tight">
                        {proof.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-ink/45">
                        {proof.role} · {proof.company}
                      </p>
                    </div>
                    <p
                      className="ml-auto text-accent text-[13px] tracking-[0.06em]"
                      aria-label="5 out of 5 stars"
                    >
                      <span aria-hidden>★★★★★</span>
                    </p>
                  </footer>
                </blockquote>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ══════════════════════════════════════════
          FAQ
          ══════════════════════════════════════════ */}
      <section
        ref={faqRef}
        aria-labelledby="sd-faq-heading"
        className="py-20 md:py-32 border-b border-bone"
      >
        <Container>
          <div className="grid grid-cols-12 gap-6">
            {/* Sticky label */}
            <div className="col-span-12 md:col-span-3">
              <p
                id="sd-faq-heading"
                className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32"
              >
                Questions
              </p>
            </div>

            {/* Accordion */}
            <div className="col-span-12 md:col-span-8">
              {svc.faq.map((item) => (
                <div key={item.question} className="sd-faq-item">
                  <FAQItem question={item.question} answer={item.answer} />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          FINAL CTA — dark
          ══════════════════════════════════════════ */}
      <section
        ref={ctaRef}
        aria-labelledby="sd-cta-heading"
        className="bg-ink text-paper py-24 md:py-40"
      >
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-9 md:col-start-2 lg:col-span-7 lg:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/35 mb-8">
                Ready to start?
              </p>

              <h2
                id="sd-cta-heading"
                className="font-display font-normal text-paper"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  lineHeight: 0.94,
                  letterSpacing: "-0.03em",
                }}
              >
                {["No pitch deck.", "No SDR.", "Just a"].map((line) => (
                  <span key={line} className="sd-cta-line block overflow-hidden" style={{ paddingBottom: "0.05em" }}>
                    <span className="inner inline-block">{line}</span>
                  </span>
                ))}
                <span className="sd-cta-line block overflow-hidden" style={{ paddingBottom: "0.05em" }}>
                  <span className="inner inline-block italic text-paper/35">20-minute call.</span>
                </span>
              </h2>

              <p
                className="sd-cta-sub mt-7 font-body leading-[1.62] text-paper/50"
                style={{ fontSize: "1.0625rem", maxWidth: "50ch" }}
              >
                Bring your store URL or ad account. Leave with a clear plan — whether or not we work together.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className={cn(
                    "sd-cta-btn inline-flex items-center gap-2 h-12 px-7",
                    "bg-paper text-ink font-body font-medium text-[14px]",
                    "transition-colors duration-200 ease-out hover:bg-accent",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
                  )}
                >
                  {svc.finalCtaLabel}
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="sd-cta-btn font-body text-[14px] text-paper/40 hover:text-paper transition-colors duration-200 underline underline-offset-4"
                >
                  View all services
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}