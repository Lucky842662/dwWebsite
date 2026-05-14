"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

const WHAT_TO_EXPECT = [
  {
    label: "Fortnightly",
    body: "One email every two weeks — never more.",
  },
  {
    label: "No fluff",
    body: "Frameworks, data, and specific tactics that compound.",
  },
  {
    label: "D2C-specific",
    body: "Written for founders building on Shopify, not SaaS.",
  },
  {
    label: "Free, forever",
    body: "No paywalls. If it's not worth sharing for free, we won't send it.",
  },
];

const PAST_TOPICS = [
  "Why your Meta ROAS looks great but your bank account disagrees",
  "The 3 Shopify settings killing your checkout conversion",
  "How top D2C brands build creative that doesn't fatigue",
  "LTV math: the number every founder gets wrong",
];

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

export default function NewsletterPage() {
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
          type: "newsletter",
          name: name.trim(),
          email: email.trim(),
        }),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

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

      <section className="py-20 md:py-32">
        <Container>
          <div className="grid grid-cols-12 gap-6 lg:gap-12">
            <div className="col-span-12 lg:col-span-6 lg:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                Field Notes — Newsletter
              </p>
              <h1
                className="mt-5 font-display font-normal text-ink"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  maxWidth: "22ch",
                }}
              >
                D2C growth,{" "}
                <em className="italic">delivered</em>{" "}
                fortnightly.
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/65"
                style={{ maxWidth: "54ch" }}
              >
                One email every two weeks. Frameworks, benchmarks, and specific
                tactics from running performance marketing for India&apos;s
                fastest-growing D2C brands.
              </p>

              {status === "success" ? (
                <div className="mt-12 border-l-2 pl-6 py-2" style={{ borderColor: "#FF4D1C" }}>
                  <p
                    className="font-display italic text-ink"
                    style={{
                      fontSize: "1.35rem",
                      lineHeight: 1.2,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    You&apos;re in.
                  </p>
                  <p className="mt-2 font-body text-[15px] text-ink/60 leading-[1.6]">
                    First issue lands in your inbox next week. Check your spam
                    folder once, just in case.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Subscribe to the newsletter"
                  className="mt-12"
                >
                  <div className="flex flex-col sm:flex-row border border-ink/20 focus-within:border-ink transition-colors">
                    <input
                      type="text"
                      placeholder="First name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="flex-1 px-5 py-4 bg-transparent font-body text-[16px] text-ink placeholder-ink/30 outline-none border-b sm:border-b-0 sm:border-r border-ink/15"
                    />
                    <input
                      type="email"
                      required
                      aria-required="true"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError("");
                      }}
                      className="flex-[2] px-5 py-4 bg-transparent font-body text-[16px] text-ink placeholder-ink/30 outline-none"
                    />
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className={cn(
                        "px-7 py-4 bg-ink text-paper font-body font-medium text-[15px] shrink-0",
                        "transition-colors duration-200 ease-out hover:bg-accent",
                        "disabled:opacity-60 disabled:cursor-not-allowed",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                      )}
                    >
                      {status === "submitting" ? (
                        <Spinner />
                      ) : (
                        <>
                          Subscribe <span aria-hidden>→</span>
                        </>
                      )}
                    </button>
                  </div>

                  {emailError && (
                    <p className="mt-2 font-mono text-[11px] text-accent">
                      {emailError}
                    </p>
                  )}
                  {status === "error" && (
                    <p role="alert" className="mt-2 font-mono text-[11px] text-accent">
                      Something went wrong. Please try again.
                    </p>
                  )}
                  <p className="mt-3 font-mono text-[10px] tracking-[0.04em] text-ink/35">
                    No spam. Unsubscribe with one click.
                  </p>
                </form>
              )}

              <div className="mt-16 pt-12 border-t border-ink/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-7">
                  Recent topics
                </p>
                <ul className="space-y-4 list-none">
                  {PAST_TOPICS.map((topic, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span
                        className="font-mono text-[11px] text-ink/25 shrink-0 mt-1"
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="font-body text-[15px] leading-[1.55] text-ink/70">
                        {topic}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-3 lg:col-start-9 lg:pt-[7.5rem]">
              <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-7">
                What to expect
              </p>
              <div className="space-y-7">
                {WHAT_TO_EXPECT.map((item) => (
                  <div key={item.label} className="flex gap-4 items-start">
                    <span
                      aria-hidden
                      className="mt-1.5 block w-1 h-1 shrink-0"
                      style={{ backgroundColor: "#FF4D1C" }}
                    />
                    <div>
                      <p className="font-body text-[14px] font-medium text-ink leading-[1.3] mb-1">
                        {item.label}
                      </p>
                      <p className="font-body text-[14px] text-ink/55 leading-[1.55]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}