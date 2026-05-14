// import type { Metadata } from "next";
// import { Container } from "@/components/ui/Container";
// import { SectionHeading } from "@/components/ui/SectionHeading";
// import { Eyebrow } from "@/components/ui/Eyebrow";
// import { pageMeta } from "@/lib/seo";

// export const metadata: Metadata = pageMeta({
//   title: "Pricing — Engagement models",
//   description:
//     "Project, retainer, and growth-share engagement models. Transparent scope, weekly reviews, and exit on 30 days' notice.",
//   path: "/pricing",
// });

// export default function PricingPage() {
//   return (
//     <Container className="py-20 md:py-32">
//       <Eyebrow>Pricing</Eyebrow>
//       <SectionHeading as="h1" className="mt-4">
//         Engagement models
//       </SectionHeading>
//       <p className="mt-6 text-body-lg text-ink/70 max-w-xl">
//         Pricing page scaffold.
//       </p>
//     </Container>
//   );
// }
"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Step = 1 | 2 | 3 | "done";

type FormState = {
  spend: string;
  challenge: string;
  whatsapp: string;
};

/* ─── Data ───────────────────────────────────────────────────────────────── */

const SPEND_OPTIONS = [
  { id: "under-50k", label: "Under ₹50K / mo", emoji: "🌱" },
  { id: "50k-2l", label: "₹50K – ₹2L / mo", emoji: "📈" },
  { id: "2l-10l", label: "₹2L – ₹10L / mo", emoji: "🚀" },
  { id: "above-10l", label: "Above ₹10L / mo", emoji: "🏆" },
];

const CHALLENGE_OPTIONS = [
  { id: "roas", label: "ROAS is below target", icon: "↓" },
  { id: "scale", label: "Can't scale without CAC spiking", icon: "⚡" },
  { id: "retention", label: "Low repeat purchase / LTV", icon: "↻" },
  { id: "creative", label: "Creative not converting", icon: "✦" },
  { id: "clarity", label: "No clarity on what's working", icon: "?" },
  { id: "launch", label: "Launching a new brand / product", icon: "◎" },
];

const TRUST_SIGNALS = [
  "Engagements start at ₹50,000 / month",
  "Exit on 30 days' notice — no lock-in",
  "Senior strategist on every account",
  "Weekly outcomes, not monthly decks",
];

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function StepIndicator({ current }: { current: Step }) {
  const steps = [1, 2, 3];
  return (
    <div className="flex items-center gap-3 mb-10">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span
              className="w-6 h-6 flex items-center justify-center font-mono text-[11px]"
              style={{
                backgroundColor:
                  current === "done" || (typeof current === "number" && current > s)
                    ? "var(--accent, #000)"
                    : current === s
                    ? "var(--ink, #111)"
                    : "transparent",
                color:
                  current === "done" || (typeof current === "number" && current > s)
                    ? "#fff"
                    : current === s
                    ? "#fff"
                    : "rgba(0,0,0,0.3)",
                border:
                  current === s ? "none" : "1px solid rgba(0,0,0,0.15)",
              }}
            >
              {current === "done" || (typeof current === "number" && current > s) ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              ) : (
                s
              )}
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.07em] hidden sm:inline"
              style={{
                color: current === s ? "var(--ink, #111)" : "rgba(0,0,0,0.35)",
              }}
            >
              {s === 1 ? "Ad Spend" : s === 2 ? "Challenge" : "Contact"}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span
              className="block h-px w-8"
              style={{
                backgroundColor:
                  typeof current === "number" && current > s
                    ? "var(--accent, #000)"
                    : "rgba(0,0,0,0.12)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────────── */

export default function PricingPage() {
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormState>({
    spend: "",
    challenge: "",
    whatsapp: "",
  });
  const [phoneError, setPhoneError] = useState("");

  const waMessage = (f: FormState) => {
    const spend = SPEND_OPTIONS.find((o) => o.id === f.spend)?.label ?? f.spend;
    const challenge =
      CHALLENGE_OPTIONS.find((o) => o.id === f.challenge)?.label ?? f.challenge;
    return encodeURIComponent(
      `Hi Digital Whopper 👋\n\nI'd like to explore working together.\n\n• Monthly ad spend: ${spend}\n• Primary challenge: ${challenge}\n\nLooking forward to chatting!`
    );
  };

  const handleWhatsApp = () => {
    const digits = form.whatsapp.replace(/\D/g, "");
    if (digits.length < 10) {
      setPhoneError("Please enter a valid WhatsApp number.");
      return;
    }
    setPhoneError("");
    const number = digits.startsWith("91") ? digits : `91${digits}`;

    // Open with full context pre-loaded
    window.open(`https://wa.me/${number}?text=${waMessage(form)}`, "_blank");
    window.open(`https://wa.me/916200379161?text=${waMessage(form)}`, "_blank");
    setStep("done");
  };

  return (
    <main className="bg-paper min-h-screen">
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-7 md:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                Work With Us
              </p>
              <h1
                className="mt-5 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.025em",
                  maxWidth: "18ch",
                }}
              >
                Tell us where you are. We&apos;ll tell you what&apos;s possible.
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/60"
                style={{ maxWidth: "54ch" }}
              >
                No pitch deck. No retainer pressure. Three quick questions —
                and we&apos;ll open a conversation on WhatsApp with full context already in.
              </p>
            </div>

            {/* Trust signals — right col */}
            <div className="col-span-12 md:col-span-3 md:col-start-10 flex flex-col gap-4 justify-center">
              {TRUST_SIGNALS.map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-1 block w-1 h-1 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--accent, #000)" }}
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink/55 leading-[1.5]">
                    {t}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Intake Form ────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            {/* Form col */}
            <div className="col-span-12 md:col-span-7 md:col-start-2">
              {step !== "done" && <StepIndicator current={step} />}

              {/* ── Step 1: Ad Spend ── */}
              {step === 1 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-2">
                    Question 1 of 3
                  </p>
                  <h2
                    className="font-display italic font-normal text-ink mb-8"
                    style={{
                      fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.018em",
                    }}
                  >
                    What is your current monthly ad spend?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SPEND_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setForm((f) => ({ ...f, spend: opt.id }));
                          setTimeout(() => setStep(2), 180);
                        }}
                        className="group flex items-center gap-4 px-6 py-5 text-left border transition-[border-color,background-color] duration-150 ease-out"
                        style={{
                          borderColor:
                            form.spend === opt.id
                              ? "var(--ink, #111)"
                              : "rgba(0,0,0,0.12)",
                          backgroundColor:
                            form.spend === opt.id
                              ? "var(--ink, #111)"
                              : "transparent",
                        }}
                      >
                        <span className="text-xl leading-none">{opt.emoji}</span>
                        <span
                          className="font-body text-[16px] leading-[1.3] transition-colors"
                          style={{
                            color:
                              form.spend === opt.id
                                ? "#fff"
                                : "var(--ink, #111)",
                          }}
                        >
                          {opt.label}
                        </span>
                        <span
                          className="ml-auto transition-transform group-hover:translate-x-1"
                          style={{
                            color:
                              form.spend === opt.id
                                ? "rgba(255,255,255,0.5)"
                                : "rgba(0,0,0,0.25)",
                          }}
                        >
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Step 2: Challenge ── */}
              {step === 2 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-2">
                    Question 2 of 3
                  </p>
                  <h2
                    className="font-display italic font-normal text-ink mb-8"
                    style={{
                      fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.018em",
                    }}
                  >
                    What is your primary growth challenge right now?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CHALLENGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setForm((f) => ({ ...f, challenge: opt.id }));
                          setTimeout(() => setStep(3), 180);
                        }}
                        className="group flex items-center gap-4 px-6 py-5 text-left border transition-[border-color,background-color] duration-150 ease-out"
                        style={{
                          borderColor:
                            form.challenge === opt.id
                              ? "var(--ink, #111)"
                              : "rgba(0,0,0,0.12)",
                          backgroundColor:
                            form.challenge === opt.id
                              ? "var(--ink, #111)"
                              : "transparent",
                        }}
                      >
                        <span
                          className="font-mono text-[14px] w-5 text-center shrink-0 transition-colors"
                          style={{
                            color:
                              form.challenge === opt.id
                                ? "rgba(255,255,255,0.7)"
                                : "var(--accent, #000)",
                          }}
                        >
                          {opt.icon}
                        </span>
                        <span
                          className="font-body text-[16px] leading-[1.3] transition-colors"
                          style={{
                            color:
                              form.challenge === opt.id
                                ? "#fff"
                                : "var(--ink, #111)",
                          }}
                        >
                          {opt.label}
                        </span>
                        <span
                          className="ml-auto transition-transform group-hover:translate-x-1"
                          style={{
                            color:
                              form.challenge === opt.id
                                ? "rgba(255,255,255,0.5)"
                                : "rgba(0,0,0,0.25)",
                          }}
                        >
                          →
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="mt-6 font-mono text-[11px] uppercase tracking-[0.07em] text-ink/35 hover:text-ink/70 transition-colors"
                  >
                    ← Back
                  </button>
                </div>
              )}

              {/* ── Step 3: WhatsApp ── */}
              {step === 3 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-2">
                    Question 3 of 3
                  </p>
                  <h2
                    className="font-display italic font-normal text-ink mb-3"
                    style={{
                      fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.018em",
                    }}
                  >
                    What is your WhatsApp number?
                  </h2>
                  <p className="font-body text-[16px] text-ink/55 mb-8">
                    We will open a chat with your context already filled in — no repeating yourself.
                  </p>

                  {/* Preview card */}
                  <div
                    className="mb-8 p-5 border border-ink/10 bg-ink/[0.02]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-ink/40 mb-3">
                      Your message preview
                    </p>
                    <p className="font-body text-[14px] leading-[1.7] text-ink/70 whitespace-pre-line">
                      {`Hi Digital Whopper 👋\n\nI'd like to explore working together.\n\n• Monthly ad spend: ${SPEND_OPTIONS.find((o) => o.id === form.spend)?.label}\n• Primary challenge: ${CHALLENGE_OPTIONS.find((o) => o.id === form.challenge)?.label}\n\nLooking forward to chatting!`}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <label className="block">
                      <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/50 block mb-2">
                        WhatsApp Number
                      </span>
                      <div className="flex items-center border border-ink/20 focus-within:border-ink transition-colors">
                        <span className="px-4 py-4 font-mono text-[14px] text-ink/50 border-r border-ink/20 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          placeholder="98765 43210"
                          value={form.whatsapp}
                          onChange={(e) => {
                            setForm((f) => ({ ...f, whatsapp: e.target.value }));
                            setPhoneError("");
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleWhatsApp();
                          }}
                          className="flex-1 px-4 py-4 bg-transparent font-body text-[16px] text-ink placeholder-ink/25 outline-none"
                          autoFocus
                        />
                      </div>
                      {phoneError && (
                        <p className="mt-2 font-mono text-[11px] text-red-600">
                          {phoneError}
                        </p>
                      )}
                    </label>

                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-between px-6 py-5 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.07em] hover:bg-accent transition-colors group"
                    >
                      <span>Open WhatsApp conversation</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden
                        className="group-hover:translate-x-1 transition-transform"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="square"
                        />
                      </svg>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="mt-6 font-mono text-[11px] uppercase tracking-[0.07em] text-ink/35 hover:text-ink/70 transition-colors"
                  >
                    ← Back
                  </button>
                </div>
              )}

              {/* ── Done ── */}
              {step === "done" && (
                <div className="py-4">
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 mb-6"
                    style={{ backgroundColor: "var(--ink, #111)" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10l4 4 8-8" stroke="#fff" strokeWidth="1.8" strokeLinecap="square" />
                    </svg>
                  </div>
                  <h2
                    className="font-display italic font-normal text-ink mb-4"
                    style={{
                      fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                      lineHeight: 1.08,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    We&apos;ve got your context.
                  </h2>
                  <p className="font-body text-[17px] leading-[1.6] text-ink/60 mb-8" style={{ maxWidth: "48ch" }}>
                    Your WhatsApp is pre-loaded with everything we need. Tap send and
                    expect a real reply — not a bot — within a few hours.
                  </p>
                  <a
                    href={`https://wa.me/916200379161?text=${waMessage(form)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-7 py-4 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.07em] hover:bg-accent transition-colors"
                  >
                    Open WhatsApp now
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                    </svg>
                  </a>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => { setStep(1); setForm({ spend: "", challenge: "", whatsapp: "" }); }}
                      className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/35 hover:text-ink/70 transition-colors"
                    >
                      Start over
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Side panel — desktop only */}
            <div className="hidden md:block md:col-span-3 md:col-start-10">
              <div
                className="sticky top-32 border border-ink/10 p-7"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/40 mb-5">
                  What happens next
                </p>
                <div className="space-y-6">
                  {[
                    {
                      n: "01",
                      title: "We read your context",
                      body: "Your spend + challenge arrives in our chat before you even say hello.",
                    },
                    {
                      n: "02",
                      title: "A senior strategist replies",
                      body: "Not a bot, not a BDR. Someone who has solved this problem before.",
                    },
                    {
                      n: "03",
                      title: "We scope a 30-min call",
                      body: "One call to understand your brand. No decks, no pressure.",
                    },
                    {
                      n: "04",
                      title: "You get a clear proposal",
                      body: "Scope, timeline, and what success looks like — in writing.",
                    },
                  ].map((item) => (
                    <div key={item.n} className="flex gap-4">
                      <span className="font-mono text-[11px] text-ink/25 shrink-0 mt-0.5">
                        {item.n}
                      </span>
                      <div>
                        <p className="font-body text-[14px] text-ink font-medium leading-[1.3] mb-1">
                          {item.title}
                        </p>
                        <p className="font-body text-[13px] text-ink/55 leading-[1.55]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-ink/10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-ink/35 mb-1">
                    Starting from
                  </p>
                  <p
                    className="font-display italic text-ink"
                    style={{ fontSize: "1.5rem", letterSpacing: "-0.02em", lineHeight: 1 }}
                  >
                    ₹50,000 / mo
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/40">
                    Exit on 30 days&apos; notice
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}