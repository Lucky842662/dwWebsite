"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { findService } from "@/lib/services";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Status = "idle" | "submitting" | "success" | "error";

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-4 h-4 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        <span className="font-body text-[16px] font-medium text-ink leading-[1.4]">
          {question}
        </span>
        <span
          aria-hidden
          className={cn(
            "shrink-0 mt-0.5 font-mono text-[18px] text-ink/40 transition-transform duration-200 ease-out",
            open && "rotate-45",
          )}
        >
          +
        </span>
      </button>
      {open && (
        <p className="pb-6 font-body text-[15px] leading-[1.7] text-ink/65" style={{ maxWidth: "68ch" }}>
          {answer}
        </p>
      )}
    </div>
  );
}

function AuditForm({ challengeLabel, submitLabel }: { challengeLabel: string; submitLabel: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [challenge, setChallenge] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [emailError, setEmailError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setEmailError("");
    if (!EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setStatus("submitting");
    try {
      await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), challenge: challenge.trim() }),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full bg-transparent border-b border-paper/25 text-paper text-[16px] py-3 placeholder:text-paper/35 outline-none transition-colors duration-200 ease-out focus:border-accent font-body";

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 py-4">
        <div
          className="flex items-center justify-center w-10 h-10"
          style={{ backgroundColor: "#FF4D1C" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8l3.5 3.5L13 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="square" />
          </svg>
        </div>
        <p className="font-display italic text-paper" style={{ fontSize: "1.35rem", lineHeight: 1.15, letterSpacing: "-0.015em" }}>
          We&apos;ll be in touch within 48 hours.
        </p>
        <p className="font-body text-[14px] text-paper/55 leading-[1.6]" style={{ maxWidth: "36ch" }}>
          A senior strategist — not a BDR — will review your request and reply directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Request a service audit" className="space-y-5">
      <div>
        <label htmlFor="sf-name" className="sr-only">Your name</label>
        <input id="sf-name" type="text" autoComplete="name" placeholder="Your name" value={name}
          onChange={(e) => setName(e.target.value)} className={inputBase} />
      </div>
      <div>
        <label htmlFor="sf-email" className="sr-only">Email address</label>
        <input id="sf-email" type="email" autoComplete="email" required aria-required="true"
          placeholder="your@email.com" value={email}
          onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
          className={inputBase} />
        {emailError && <p className="mt-1.5 font-mono text-[11px] text-accent">{emailError}</p>}
      </div>
      <div>
        <label htmlFor="sf-challenge" className="sr-only">{challengeLabel}</label>
        <input id="sf-challenge" type="text" placeholder={challengeLabel} value={challenge}
          onChange={(e) => setChallenge(e.target.value)} className={inputBase} />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "w-full h-12 flex items-center justify-center gap-2 mt-2",
          "bg-accent text-ink font-body font-medium text-[14px]",
          "transition-colors duration-200 ease-out hover:bg-paper",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        )}
      >
        {status === "submitting" ? <Spinner /> : <>{submitLabel} <span aria-hidden>→</span></>}
      </button>
      {status === "error" && (
        <p role="alert" className="font-mono text-[11px] text-accent">Something went wrong. Please try again.</p>
      )}
      <p className="font-mono text-[10px] tracking-[0.04em] text-paper/35">No pitch. No SDR. Just the audit.</p>
    </form>
  );
}

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const svc = findService(slug);
  if (!svc) notFound();

  return (
    <main className="bg-paper">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="pt-20 md:pt-28 pb-16 md:pb-20 border-b border-ink/10">
        <Container>
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink/50 mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span aria-hidden className="mx-2">›</span>
            <Link href="/services" className="hover:text-ink transition-colors">Services</Link>
            <span aria-hidden className="mx-2">›</span>
            <span className="text-ink">{svc.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-12 gap-6 lg:gap-12">
            <div className="col-span-12 lg:col-span-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-ink/50">
                {svc.eyebrow}
              </p>
              <h1
                className="mt-5 font-display font-normal text-ink"
                style={{
                  fontSize: "clamp(2.75rem, 6vw, 5.5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  maxWidth: "22ch",
                }}
              >
                {svc.h1.lead}{" "}
                <em className="italic">{svc.h1.italic}</em>
                {svc.h1.tail}
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "56ch" }}
              >
                {svc.sub}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className={cn(
                    "inline-flex items-center gap-2 h-12 px-7",
                    "bg-ink text-paper font-body font-medium text-[14px]",
                    "transition-colors duration-200 ease-out hover:bg-accent",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                  )}
                >
                  {svc.heroCtaLabel} <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="font-body text-[14px] text-ink/50 hover:text-ink transition-colors underline underline-offset-4"
                >
                  All services
                </Link>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 lg:col-start-9 flex items-end">
              <div className="w-full border border-ink/10 p-8">
                <p
                  className="font-display font-semibold text-ink"
                  style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", lineHeight: 1, letterSpacing: "-0.04em" }}
                >
                  {svc.heroStat.value}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/50">
                  {svc.heroStat.label}
                </p>
                <p
                  className="mt-6 font-body text-[14px] leading-[1.6] text-ink/55 border-t border-ink/10 pt-5"
                  style={{ maxWidth: "30ch" }}
                >
                  {svc.problem}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── APPROACH ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32">
                How we work
              </p>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8">
                {svc.approach.map((phase, i) => (
                  <div key={phase.title} className="pt-8 border-t border-ink/10 first:pt-0 first:border-0 md:pt-0 md:border-0 md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0">
                    <span className="font-mono text-[11px] text-ink/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className="mt-3 font-display italic font-normal text-ink"
                      style={{ fontSize: "1.5rem", lineHeight: 1.1, letterSpacing: "-0.02em" }}
                    >
                      {phase.title}
                    </h2>
                    <p className="mt-3 font-body text-[15px] leading-[1.65] text-ink/65">
                      {phase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── DELIVERABLES + AUDIT FORM ────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6 lg:gap-12">

            {/* Deliverables */}
            <div className="col-span-12 lg:col-span-5 lg:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-8">
                What you get
              </p>
              <ul className="space-y-0 list-none">
                {svc.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-5 py-5 border-b border-ink/10 first:pt-0 last:border-0">
                    <span className="font-mono text-[11px] text-accent shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-[16px] leading-[1.5] text-ink/80">{item}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-10 border-t border-ink/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35 mb-2">
                  Pricing signal
                </p>
                <p className="font-body text-[15px] text-ink/65 leading-[1.6]">{svc.pricing.text}</p>
              </div>
            </div>

            {/* Audit request form */}
            <div className="col-span-12 lg:col-span-5">
              <div className="bg-ink p-8 md:p-10 text-paper">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/50 mb-2">
                  Free audit
                </p>
                <p
                  className="font-display italic font-normal text-paper mb-8"
                  style={{ fontSize: "clamp(1.3rem, 2vw, 1.6rem)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
                >
                  Get a free audit &amp; quote in 48 hours.
                </p>
                <AuditForm
                  challengeLabel={svc.audit.challengeLabel}
                  submitLabel={svc.audit.submitLabel}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 md:sticky md:top-32">
                Questions
              </p>
            </div>
            <div className="col-span-12 md:col-span-8">
              {svc.faq.map((item) => (
                <FAQItem key={item.question} question={item.question} answer={item.answer} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-2 lg:col-span-7 lg:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/45 mb-5">
                Ready to start?
              </p>
              <h2
                className="font-display font-normal text-ink"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.75rem)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.025em",
                  maxWidth: "24ch",
                }}
              >
                No pitch deck. No SDR. Just a{" "}
                <em className="italic">20-minute call.</em>
              </h2>
              <p
                className="mt-5 font-body text-[17px] leading-[1.6] text-ink/60"
                style={{ maxWidth: "52ch" }}
              >
                Bring your Shopify URL or ad account. Leave with a clear plan — whether or not we work together.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className={cn(
                    "inline-flex items-center gap-2 h-12 px-7",
                    "bg-ink text-paper font-body font-medium text-[14px]",
                    "transition-colors duration-200 ease-out hover:bg-accent",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
                  )}
                >
                  {svc.finalCtaLabel} <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="font-body text-[14px] text-ink/50 hover:text-ink transition-colors underline underline-offset-4"
                >
                  View all services
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
}