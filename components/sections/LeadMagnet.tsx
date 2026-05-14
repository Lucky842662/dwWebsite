"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const REVENUE_OPTIONS = ["<₹5L", "₹5L–₹25L", "₹25L–₹1cr", "₹1cr+"] as const;
const CHALLENGE_OPTIONS = [
  "Low traffic",
  "Low conversion",
  "High CAC",
  "Scaling ads",
  "Other",
] as const;

type FormPayload = {
  email: string;
  storeUrl: string;
  revenue: (typeof REVENUE_OPTIONS)[number];
  challenge: (typeof CHALLENGE_OPTIONS)[number];
};
type FieldErrors = Partial<Record<keyof FormPayload, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(raw: {
  email: FormDataEntryValue | null;
  storeUrl: FormDataEntryValue | null;
  revenue: FormDataEntryValue | null;
  challenge: FormDataEntryValue | null;
}): { data: FormPayload | null; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  if (!email || !EMAIL_RE.test(email)) errors.email = "Enter a valid email";

  const storeUrl = typeof raw.storeUrl === "string" ? raw.storeUrl.trim() : "";
  if (!storeUrl) {
    errors.storeUrl = "Include https:// in the URL";
  } else {
    try {
      new URL(storeUrl);
    } catch {
      errors.storeUrl = "Include https:// in the URL";
    }
  }

  const revenue = typeof raw.revenue === "string" ? raw.revenue : "";
  if (!REVENUE_OPTIONS.includes(revenue as FormPayload["revenue"])) {
    errors.revenue = "Pick a revenue range";
  }

  const challenge = typeof raw.challenge === "string" ? raw.challenge : "";
  if (!CHALLENGE_OPTIONS.includes(challenge as FormPayload["challenge"])) {
    errors.challenge = "Pick a challenge";
  }

  if (Object.keys(errors).length > 0) return { data: null, errors };
  return {
    data: {
      email,
      storeUrl,
      revenue: revenue as FormPayload["revenue"],
      challenge: challenge as FormPayload["challenge"],
    },
    errors: {},
  };
}

const BULLETS = [
  "Conversion rate analysis",
  "Speed + technical SEO scan",
  "Cart-to-checkout funnel review",
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("w-3.5 h-3.5", className)}
    >
      <polyline points="3,8 7,12 13,4" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("w-3 h-3", className)}
    >
      <polyline points="3,5 6,8 9,5" />
    </svg>
  );
}

function Spinner() {
  return (
    <span
      aria-label="Submitting"
      className="inline-block w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin"
    />
  );
}

function SuccessCard() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-ink p-10 min-h-[520px] flex items-center justify-center text-center"
    >
      <div>
        <div className="mx-auto w-14 h-14 border-2 border-accent rounded-full flex items-center justify-center">
          <CheckIcon className="text-accent w-6 h-6" />
        </div>
        <p className="mt-6 font-display text-[28px] font-semibold leading-tight text-paper">
          Audit on the way.
        </p>
        <p className="mt-3 font-body text-[15px] leading-[1.55] text-paper/70 max-w-[30ch] mx-auto">
          Check your inbox in the next 48 hours.
        </p>
      </div>
    </div>
  );
}

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function LeadMagnet() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  useGSAP(
    () => {
      if (reduced()) {
        gsap.set(".lm-left-item", { opacity: 1, y: 0 });
        gsap.set(".lm-form", { opacity: 1, x: 0 });
        return;
      }
      const trigger = {
        trigger: rootRef.current,
        start: "top 75%",
        once: true,
      } as const;

      gsap.fromTo(
        ".lm-left-item",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        ".lm-form",
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: trigger,
        },
      );
    },
    { scope: rootRef },
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setErrors({});
    setStatus("submitting");

    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const { data, errors: vErrors } = validate({
      email: fd.get("email"),
      storeUrl: fd.get("storeUrl"),
      revenue: fd.get("revenue"),
      challenge: fd.get("challenge"),
    });
    if (!data) {
      setErrors(vErrors);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("submit_failed");
      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full bg-transparent border-b border-paper/30 text-paper text-[16px] py-3 placeholder:text-paper/40 outline-none transition-colors duration-200 ease-out focus:border-accent";

  return (
    <section
      ref={rootRef}
      aria-labelledby="lead-magnet-heading"
      className="bg-paper py-20 md:py-32"
    >
      <Container>
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-12">
          {/* Left — copy */}
          <div className="col-span-12 lg:col-span-6">
            <p className="lm-left-item opacity-0 font-mono text-[12px] uppercase tracking-[0.04em] text-ink/60">
              07 — Free resource
            </p>
            <h2
              id="lead-magnet-heading"
              className="lm-left-item mt-6 opacity-0 font-display font-normal text-ink text-balance"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.75rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              {"Get a "}
              <em className="italic">free</em>
              {" Shopify audit."}
            </h2>
            <p
              className="lm-left-item mt-5 opacity-0 font-body text-[17px] leading-[1.55] text-ink/75"
              style={{ maxWidth: "60ch" }}
            >
              {`Drop your store URL. We'll send back a 12-point Loom video within 48 hours, flagging the biggest revenue leaks. No call required.`}
            </p>
            <ul className="lm-left-item mt-8 opacity-0 space-y-3 list-none">
              {BULLETS.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 font-body text-[16px] text-ink/80"
                >
                  <CheckIcon className="text-accent shrink-0 w-4 h-4" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — form (or success card) */}
          <div className="lm-form col-span-12 lg:col-span-6 opacity-0">
            {status === "success" ? (
              <SuccessCard />
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-label="Free Shopify audit request"
                noValidate
                className="bg-ink p-8 md:p-10 text-paper"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
                  Audit Request
                </p>

                <div className="mt-8 space-y-6">
                  {/* Email */}
                  <div>
                    <label htmlFor="lm-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="lm-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "lm-email-error" : undefined}
                      placeholder="your@email.com"
                      className={inputBase}
                    />
                    {errors.email && (
                      <p
                        id="lm-email-error"
                        className="mt-2 font-mono text-[11px] text-accent"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Store URL */}
                  <div>
                    <label htmlFor="lm-store" className="sr-only">
                      Shopify store URL
                    </label>
                    <input
                      id="lm-store"
                      name="storeUrl"
                      type="url"
                      autoComplete="url"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.storeUrl}
                      aria-describedby={errors.storeUrl ? "lm-store-error" : undefined}
                      placeholder="https://yourstore.com"
                      className={inputBase}
                    />
                    {errors.storeUrl && (
                      <p
                        id="lm-store-error"
                        className="mt-2 font-mono text-[11px] text-accent"
                      >
                        {errors.storeUrl}
                      </p>
                    )}
                  </div>

                  {/* Revenue radio group */}
                  <fieldset>
                    <legend className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">
                      Monthly revenue
                    </legend>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {REVENUE_OPTIONS.map((opt) => (
                        <label
                          key={opt}
                          className="cursor-pointer block"
                        >
                          <input
                            type="radio"
                            name="revenue"
                            value={opt}
                            required
                            aria-required="true"
                            className="peer sr-only"
                          />
                          <span
                            className={cn(
                              "block py-2 px-3 border border-paper/30 font-mono text-[11px] uppercase tracking-[0.04em] text-paper text-center",
                              "transition-colors duration-200 ease-out hover:border-paper/60",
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

                  {/* Challenge select */}
                  <div>
                    <label htmlFor="lm-challenge" className="sr-only">
                      Biggest current challenge
                    </label>
                    <div className="relative">
                      <select
                        id="lm-challenge"
                        name="challenge"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.challenge}
                        aria-describedby={errors.challenge ? "lm-challenge-error" : undefined}
                        defaultValue=""
                        className={cn(inputBase, "pr-6 appearance-none cursor-pointer")}
                      >
                        <option value="" disabled className="bg-ink text-paper/50">
                          Biggest current challenge…
                        </option>
                        {CHALLENGE_OPTIONS.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-ink text-paper"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronIcon className="absolute right-0 top-1/2 -translate-y-1/2 text-paper/60 pointer-events-none" />
                    </div>
                    {errors.challenge && (
                      <p
                        id="lm-challenge-error"
                        className="mt-2 font-mono text-[11px] text-accent"
                      >
                        {errors.challenge}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={cn(
                    "mt-8 w-full bg-accent text-ink h-14 font-medium font-body",
                    "transition-colors duration-200 ease-out hover:bg-paper",
                    "disabled:opacity-70 disabled:cursor-not-allowed",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
                    "flex items-center justify-center gap-2",
                  )}
                >
                  {status === "submitting" ? (
                    <Spinner />
                  ) : (
                    <>
                      Send my free audit
                      <span aria-hidden>→</span>
                    </>
                  )}
                </button>

                {status === "error" && (
                  <p
                    role="alert"
                    className="mt-3 font-mono text-[11px] text-accent"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}

                <p className="mt-3 font-mono text-[10px] tracking-[0.04em] text-paper/50">
                  We respect your inbox. No spam, no SDR follow-ups.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
