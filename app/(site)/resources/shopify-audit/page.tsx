"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

const REVENUE_OPTIONS = ["<₹5L", "₹5L–₹25L", "₹25L–₹1cr", "₹1cr+"] as const;
type Revenue = (typeof REVENUE_OPTIONS)[number];

const AUDIT_CHECKLIST = [
  {
    n: "01",
    title: "Page speed & Core Web Vitals",
    body: "LCP, CLS, and FID graded against category benchmarks.",
  },
  {
    n: "02",
    title: "Mobile UX friction",
    body: "Tap targets, scroll depth, thumb-reach on product pages.",
  },
  {
    n: "03",
    title: "Checkout funnel drop-off",
    body: "Cart → checkout → payment — where buyers leave and why.",
  },
  {
    n: "04",
    title: "Product page conversion leaks",
    body: "Copy, social proof, image quality, and CTA hierarchy.",
  },
  {
    n: "05",
    title: "Navigation & collection structure",
    body: "Category logic, filter UX, and internal link equity.",
  },
  {
    n: "06",
    title: "Technical SEO health",
    body: "Crawlability, schema markup, canonical tags, and sitemap.",
  },
];

const STATS = [
  { stat: "48h", label: "turnaround" },
  { stat: "12", label: "point audit" },
  { stat: "₹0", label: "cost" },
];

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

type FieldErrors = { email?: string; storeUrl?: string; revenue?: string };

export default function ShopifyAuditPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [revenue, setRevenue] = useState<Revenue | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const errs: FieldErrors = {};
    if (!EMAIL_RE.test(email.trim())) errs.email = "Enter a valid email address.";
    if (!storeUrl.trim()) {
      errs.storeUrl = "Include your store URL with https://";
    } else {
      try {
        new URL(storeUrl.trim());
      } catch {
        errs.storeUrl = "Include https:// in the URL.";
      }
    }
    if (!revenue) errs.revenue = "Select your monthly revenue range.";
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
          type: "shopify-audit",
          name: name.trim(),
          email: email.trim(),
          storeUrl: storeUrl.trim(),
          revenue,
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
                Free Audit — Shopify Store
              </p>
              <h1
                className="mt-5 font-display font-normal text-ink"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  maxWidth: "20ch",
                }}
              >
                Your Shopify store,{" "}
                <em className="italic">under the hood.</em>
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "58ch" }}
              >
                Drop your store URL. Within 48 hours we&apos;ll send a 12-point
                Loom walkthrough flagging your biggest revenue leaks — no call
                required, no retainer pressure.
              </p>

              <div className="mt-10 flex flex-wrap gap-10">
                {STATS.map((item) => (
                  <div key={item.label}>
                    <p
                      className="font-display font-semibold text-ink"
                      style={{
                        fontSize: "2rem",
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {item.stat}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink/50">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6 lg:gap-12">
            <div className="col-span-12 lg:col-span-5 lg:col-start-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/45 mb-8">
                What we audit
              </p>
              <div className="space-y-0">
                {AUDIT_CHECKLIST.map((item) => (
                  <div
                    key={item.n}
                    className="flex gap-5 py-5 border-b border-ink/10 last:border-0"
                  >
                    <span className="font-mono text-[11px] text-ink/30 shrink-0 mt-0.5">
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
                <div className="bg-ink p-8 md:p-10 flex flex-col items-start justify-center min-h-[400px]">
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
                    Audit on the way.
                  </p>
                  <p
                    className="mt-3 font-body text-[15px] text-paper/60 leading-[1.6]"
                    style={{ maxWidth: "38ch" }}
                  >
                    We&apos;ll send your 12-point Loom walkthrough within 48 hours.
                    Check your inbox.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Request a free Shopify audit"
                  className="bg-ink p-8 md:p-10 text-paper"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/55 mb-8">
                    Request your free audit
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label htmlFor="sa-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="sa-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label htmlFor="sa-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="sa-email"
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
                      <label htmlFor="sa-store" className="sr-only">
                        Shopify store URL
                      </label>
                      <input
                        id="sa-store"
                        type="url"
                        autoComplete="url"
                        required
                        aria-required="true"
                        placeholder="https://yourstore.com"
                        value={storeUrl}
                        onChange={(e) => {
                          setStoreUrl(e.target.value);
                          setErrors((p) => ({ ...p, storeUrl: undefined }));
                        }}
                        className={inputBase}
                      />
                      {errors.storeUrl && (
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {errors.storeUrl}
                        </p>
                      )}
                    </div>

                    <fieldset>
                      <legend className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/55">
                        Monthly revenue
                      </legend>
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {REVENUE_OPTIONS.map((opt) => (
                          <label key={opt} className="cursor-pointer block">
                            <input
                              type="radio"
                              name="revenue"
                              value={opt}
                              checked={revenue === opt}
                              onChange={() => {
                                setRevenue(opt);
                                setErrors((p) => ({ ...p, revenue: undefined }));
                              }}
                              className="peer sr-only"
                            />
                            <span
                              className={cn(
                                "block py-2 px-2 border border-paper/25 font-mono text-[10px] uppercase tracking-[0.04em] text-paper text-center",
                                "transition-colors duration-200 ease-out hover:border-paper/50",
                                "peer-checked:bg-accent peer-checked:text-ink peer-checked:border-accent",
                                "peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink",
                              )}
                            >
                              {opt}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.revenue && (
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {errors.revenue}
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
                        Send me the audit <span aria-hidden>→</span>
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p role="alert" className="mt-3 font-mono text-[11px] text-accent">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <p className="mt-4 font-mono text-[10px] tracking-[0.04em] text-paper/40">
                    No call required. No SDR follow-up. Just the audit.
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