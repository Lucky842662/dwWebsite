"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

const SPEND_OPTIONS = [
  { id: "under-50k", label: "Under ₹50K / mo" },
  { id: "50k-2l", label: "₹50K – ₹2L / mo" },
  { id: "2l-10l", label: "₹2L – ₹10L / mo" },
  { id: "above-10l", label: "Above ₹10L / mo" },
] as const;

type SpendId = (typeof SPEND_OPTIONS)[number]["id"];

const AUDIT_POINTS = [
  {
    n: "01",
    title: "Creative fatigue",
    body: "Are you burning audiences faster than you're replenishing them?",
  },
  {
    n: "02",
    title: "Audience overlap",
    body: "Wasted spend on duplicate or cannibalising segments.",
  },
  {
    n: "03",
    title: "Funnel structure",
    body: "Are TOFU, MOFU, and BOFU budget-balanced for your stage?",
  },
  {
    n: "04",
    title: "Objective alignment",
    body: "Campaign objectives matched to your actual business goal.",
  },
  {
    n: "05",
    title: "Attribution sanity check",
    body: "Meta-reported ROAS vs. Shopify actual revenue — the gap explained.",
  },
  {
    n: "06",
    title: "Retargeting hygiene",
    body: "Window logic, exclusion sets, and frequency cap review.",
  },
];

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

type FieldErrors = { email?: string; spend?: string };

export default function MetaAuditPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brandName, setBrandName] = useState("");
  const [spend, setSpend] = useState<SpendId | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const errs: FieldErrors = {};
    if (!EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email address.";
    if (!spend) errs.spend = "Select your monthly ad spend.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus("submitting");
    try {
      await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "meta-audit",
          name: name.trim(),
          email: email.trim(),
          brandName: brandName.trim(),
          spend,
        }),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full bg-transparent border-b border-paper/30 text-paper text-[16px] py-3 placeholder:text-paper/40 outline-none transition-colors duration-200 ease-out focus:border-accent font-body";

  return (
    <main className="bg-paper min-h-screen">
      <div className="border-b border-ink/10">
        <Container>
          <div className="h-14 flex items-center">
            <Link
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink/50 hover:text-ink transition-colors inline-flex items-center gap-2"
            >
              <span aria-hidden>←</span> Digital Whopper
            </Link>
          </div>
        </Container>
      </div>

      <section className="py-20 md:py-28 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                Free Audit — Meta Ads
              </p>
              <h1
                className="mt-5 font-display font-normal text-ink"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  maxWidth: "18ch",
                }}
              >
                Your Meta ads,{" "}
                <em className="italic">audited.</em>
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "58ch" }}
              >
                We&apos;ll go through your Business Manager and come back with a
                Loom walkthrough of the six issues costing you the most — within
                48 hours. No retainer, no pitch.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6 lg:gap-12">
            <div className="col-span-12 lg:col-span-5 lg:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/45 mb-8">
                What we look at
              </p>
              <div className="space-y-0">
                {AUDIT_POINTS.map((item) => (
                  <div
                    key={item.n}
                    className="flex gap-5 py-5 border-b border-ink/10 last:border-0"
                  >
                    <span className="font-mono text-[11px] text-accent shrink-0 mt-0.5">
                      {item.n}
                    </span>
                    <div>
                      <p className="font-body text-[15px] font-medium text-ink leading-[1.3] mb-1">
                        {item.title}
                      </p>
                      <p className="font-body text-[14px] text-ink/60 leading-[1.55]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5">
              {status === "success" ? (
                <div className="bg-ink p-8 md:p-10 flex flex-col items-start justify-center min-h-[360px]">
                  <div
                    className="flex items-center justify-center w-10 h-10 mb-6"
                    style={{ backgroundColor: "#FF4D1C" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path
                        d="M3 8l3.5 3.5L13 4"
                        stroke="#fff"
                        strokeWidth="1.8"
                        strokeLinecap="square"
                      />
                    </svg>
                  </div>
                  <p
                    className="font-display italic font-normal text-paper"
                    style={{
                      fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Audit request received.
                  </p>
                  <p
                    className="mt-3 font-body text-[15px] text-paper/60 leading-[1.6]"
                    style={{ maxWidth: "38ch" }}
                  >
                    We&apos;ll review your account and send a Loom walkthrough to
                    your inbox within 48 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Request a free Meta ads audit"
                  className="bg-ink p-8 md:p-10 text-paper"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/55 mb-8">
                    Request a free audit
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label htmlFor="ma-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="ma-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label htmlFor="ma-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="ma-email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-required="true"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ma-brand" className="sr-only">
                        Brand name
                      </label>
                      <input
                        id="ma-brand"
                        type="text"
                        placeholder="Brand / store name"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className={inputBase}
                      />
                    </div>

                    <fieldset>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/55">
                        Monthly Meta ad spend
                      </legend>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {SPEND_OPTIONS.map((opt) => (
                          <label key={opt.id} className="cursor-pointer block">
                            <input
                              type="radio"
                              name="spend"
                              value={opt.id}
                              checked={spend === opt.id}
                              onChange={() => {
                                setSpend(opt.id);
                                setErrors((p) => ({ ...p, spend: undefined }));
                              }}
                              className="peer sr-only"
                            />
                            <span
                              className={cn(
                                "block py-2.5 px-3 border border-paper/25 font-mono text-[11px] uppercase tracking-[0.04em] text-paper text-center",
                                "transition-colors duration-200 ease-out hover:border-paper/50",
                                "peer-checked:bg-accent peer-checked:text-ink peer-checked:border-accent",
                                "peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink",
                              )}
                            >
                              {opt.label}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.spend && (
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {errors.spend}
                        </p>
                      )}
                    </fieldset>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className={cn(
                      "mt-8 w-full h-14 flex items-center justify-center gap-2",
                      "bg-accent text-ink font-body font-medium text-[15px]",
                      "transition-colors duration-200 ease-out hover:bg-paper",
                      "disabled:opacity-60 disabled:cursor-not-allowed",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
                    )}
                  >
                    {status === "submitting" ? (
                      <Spinner />
                    ) : (
                      <>
                        Request my free audit <span aria-hidden>→</span>
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p role="alert" className="mt-3 font-mono text-[11px] text-accent">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <p className="mt-4 font-mono text-[10px] tracking-[0.04em] text-paper/40">
                    No pitch. No follow-ups. Just the audit.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}