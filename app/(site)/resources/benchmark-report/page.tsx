"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

const WHAT_INSIDE = [
  "Average ROAS benchmarks — Meta, Google & YouTube by category",
  "CAC ranges across 8 D2C product verticals",
  "Top-5% conversion rates and what they share in common",
  "Repeat purchase curves from 1,200+ Indian D2C brands",
  "20 growth levers that move the needle in 90 days",
];

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

export default function BenchmarkReportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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
        body: JSON.stringify({
          type: "benchmark-report",
          name: name.trim(),
          email: email.trim(),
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
                Free Resource — D2C Benchmark Report 2025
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
                Where does your brand{" "}
                <em className="italic">actually</em> stand?
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "58ch" }}
              >
                250 Indian D2C brands. 18 months of data. One free report that
                benchmarks your ROAS, CAC, CVR, and LTV against the top 5% in
                your category.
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
                What&rsquo;s inside
              </p>
              <ul className="space-y-5 list-none">
                {WHAT_INSIDE.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span
                      className="font-mono text-[11px] text-accent shrink-0 mt-1"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-[16px] leading-[1.55] text-ink/80">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-12 pt-10 border-t border-ink/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35 mb-2">
                  Format
                </p>
                <p className="font-body text-[15px] text-ink/60 leading-[1.55]">
                  32-page PDF · Instant email delivery · Free, no strings attached
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5">
              {status === "success" ? (
                <div className="bg-ink p-8 md:p-10 flex flex-col items-start justify-center min-h-[320px]">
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
                    Report on its way.
                  </p>
                  <p
                    className="mt-3 font-body text-[15px] text-paper/60 leading-[1.6]"
                    style={{ maxWidth: "36ch" }}
                  >
                    Check your inbox in the next few minutes. Check spam if it
                    doesn&apos;t arrive.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Download the D2C benchmark report"
                  className="bg-ink p-8 md:p-10 text-paper"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/55 mb-8">
                    Get the report — free
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label htmlFor="br-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="br-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label htmlFor="br-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="br-email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-required="true"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailError("");
                        }}
                        className={inputBase}
                      />
                      {emailError && (
                        <p className="mt-2 font-mono text-[11px] text-accent">
                          {emailError}
                        </p>
                      )}
                    </div>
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
                        Send me the report <span aria-hidden>→</span>
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p role="alert" className="mt-3 font-mono text-[11px] text-accent">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <p className="mt-4 font-mono text-[10px] tracking-[0.04em] text-paper/40">
                    No spam. Unsubscribe any time.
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