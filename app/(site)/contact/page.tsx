// import type { Metadata } from "next";
// import { Container } from "@/components/ui/Container";
// import { SectionHeading } from "@/components/ui/SectionHeading";
// import { Eyebrow } from "@/components/ui/Eyebrow";
// import { pageMeta } from "@/lib/seo";

// export const metadata: Metadata = pageMeta({
//   title: "Contact — Book a 20-minute strategy call",
//   description:
//     "Book a 20-minute call with our founder. No pitch deck, no SDR. Bring your Shopify URL and leave with a plan.",
//   path: "/contact",
// });

// export default function ContactPage() {
//   return (
//     <Container className="py-20 md:py-32">
//       <Eyebrow>Contact</Eyebrow>
//       <SectionHeading as="h1" className="mt-4">
//         Start a project
//       </SectionHeading>
//       <p className="mt-6 text-body-lg text-ink/70 max-w-xl">
//         Contact form scaffold. Fields to be defined in a later step.
//       </p>
//     </Container>
//   );
// }
"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

/* ─── Types ──────────────────────────────────────────────────────────────── */

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "sending" | "done" | "error";

/* ─── Contact Details ────────────────────────────────────────────────────── */

const CONTACT_DETAILS = [
  {
    index: "01",
    label: "Call Us",
    value: "+91 6200 379 161",
    href: "tel:+916200379161",
    sub: "Mon – Sat, 10am – 7pm IST",
  },
  {
    index: "02",
    label: "Email",
    value: "digitalwhopperhelp@gmail.com",
    href: "mailto:digitalwhopperhelp@gmail.com",
    sub: "Reply within 24 hours",
  },
  {
    index: "03",
    label: "Address",
    value: "3rd Floor, 4/11, Vidyut Abhiyanta Colony,\nSector 4, Malviya Nagar,\nJaipur, Rajasthan 302017",
    href: "https://maps.google.com/?q=26.85026,75.816428",
    sub: "Walk-ins by appointment only",
  },
  {
    index: "04",
    label: "WhatsApp",
    value: "Chat directly with our team",
    href: "https://wa.me/916200379161",
    sub: "Fastest response channel",
  },
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [focused, setFocused] = useState<string | null>(null);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Valid email is required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim() || form.message.length < 20)
      e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setErrors({});
    setStatus("sending");

    // Simulate send — wire to your API / Formspree / Resend endpoint here
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("done");
  };

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const fieldStyle = (name: string, hasError?: boolean) => ({
    borderColor: hasError
      ? "#dc2626"
      : focused === name
      ? "var(--ink, #111)"
      : "rgba(0,0,0,0.15)",
    transition: "border-color 0.15s ease",
  });

  return (
    <main className="bg-paper min-h-screen">
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-8 md:col-start-2">
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-ink/50">
                Contact
              </p>
              <h1
                className="mt-5 font-display italic font-normal text-ink"
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.025em",
                  maxWidth: "20ch",
                }}
              >
                Reach out — we&apos;d love to hear from you.
              </h1>
              <p
                className="mt-6 font-body text-[17px] leading-[1.6] text-ink/60"
                style={{ maxWidth: "54ch" }}
              >
                Whether you have a project in mind, a question about our work,
                or just want to say hello — fill in the form below and we will
                get back to you within 24 hours.
              </p>
            </div>

            <div className="hidden md:flex md:col-span-2 md:col-start-11 justify-end items-start gap-3">
              <span
                aria-hidden
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/40 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Digital Whopper — Jaipur
              </span>
              <span
                aria-hidden
                className="block w-px bg-accent"
                style={{ height: "160px" }}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Contact Details Row ─────────────────────────────────────── */}
      <section className="border-b border-ink/10">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-ink/10">
            {CONTACT_DETAILS.map((d) => (
              <a
                key={d.index}
                href={d.href}
                target={d.href.startsWith("http") ? "_blank" : undefined}
                rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group block px-6 py-8 md:py-10 hover:bg-ink/[0.02] transition-colors"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/35 mb-3">
                  {d.index} — {d.label}
                </p>
                <p
                  className="font-body text-[14px] leading-[1.5] text-ink group-hover:text-accent transition-colors whitespace-pre-line"
                  style={{ wordBreak: "break-word" }}
                >
                  {d.value}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35">
                  {d.sub}
                </p>
                <span
                  aria-hidden
                  className="mt-4 block h-px w-8 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Form + Map ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-12 gap-6">
            {/* Form */}
            <div className="col-span-12 md:col-span-6 md:col-start-2">
              {status === "done" ? (
                /* ── Success state ── */
                <div className="py-4">
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 mb-6"
                    style={{ backgroundColor: "var(--ink, #111)" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 10l4 4 8-8"
                        stroke="#fff"
                        strokeWidth="1.8"
                        strokeLinecap="square"
                      />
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
                    Message received.
                  </h2>
                  <p
                    className="font-body text-[17px] leading-[1.6] text-ink/60 mb-8"
                    style={{ maxWidth: "44ch" }}
                  >
                    Thanks, {form.name.split(" ")[0]}. We will review your message
                    and reply to <span className="text-ink">{form.email}</span> within
                    24 hours. If it is urgent, WhatsApp is faster.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/916200379161"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-7 py-4 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.07em] hover:bg-accent transition-colors group"
                    >
                      WhatsApp us now
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="group-hover:translate-x-1 transition-transform">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                      </svg>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setForm({ name: "", email: "", subject: "", message: "" });
                      }}
                      className="inline-flex items-center px-7 py-4 border border-ink/20 font-mono text-[12px] uppercase tracking-[0.07em] text-ink hover:border-ink/60 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                /* ── Form fields ── */
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink/40 mb-8">
                    Send us a message
                  </p>

                  <div className="space-y-6">
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={set("name")}
                          onFocus={() => setFocused("name")}
                          onBlur={() => setFocused(null)}
                          className="w-full px-4 py-4 bg-transparent font-body text-[15px] text-ink placeholder-ink/25 border outline-none"
                          style={fieldStyle("name", !!errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1.5 font-mono text-[10px] text-red-600">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          placeholder="you@brand.com"
                          value={form.email}
                          onChange={set("email")}
                          onFocus={() => setFocused("email")}
                          onBlur={() => setFocused(null)}
                          className="w-full px-4 py-4 bg-transparent font-body text-[15px] text-ink placeholder-ink/25 border outline-none"
                          style={fieldStyle("email", !!errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 font-mono text-[10px] text-red-600">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        placeholder="What is this about?"
                        value={form.subject}
                        onChange={set("subject")}
                        onFocus={() => setFocused("subject")}
                        onBlur={() => setFocused(null)}
                        className="w-full px-4 py-4 bg-transparent font-body text-[15px] text-ink placeholder-ink/25 border outline-none"
                        style={fieldStyle("subject", !!errors.subject)}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 font-mono text-[10px] text-red-600">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={6}
                        placeholder="Tell us about your brand, your current challenge, and what you're hoping to achieve…"
                        value={form.message}
                        onChange={set("message")}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        className="w-full px-4 py-4 bg-transparent font-body text-[15px] text-ink placeholder-ink/25 border outline-none resize-none"
                        style={fieldStyle("message", !!errors.message)}
                      />
                      <div className="flex items-start justify-between mt-1.5">
                        {errors.message ? (
                          <p className="font-mono text-[10px] text-red-600">
                            {errors.message}
                          </p>
                        ) : (
                          <span />
                        )}
                        <p
                          className="font-mono text-[10px] text-ink/30 ml-auto"
                        >
                          {form.message.length} chars
                        </p>
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={status === "sending"}
                      className="w-full flex items-center justify-between px-6 py-5 bg-ink text-paper font-mono text-[12px] uppercase tracking-[0.07em] hover:bg-accent transition-colors group disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>
                        {status === "sending" ? "Sending…" : "Send Message"}
                      </span>
                      {status === "sending" ? (
                        <svg
                          className="animate-spin"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden
                        >
                          <circle
                            cx="8"
                            cy="8"
                            r="6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeOpacity="0.3"
                          />
                          <path
                            d="M8 2a6 6 0 0 1 6 6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="square"
                          />
                        </svg>
                      ) : (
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
                      )}
                    </button>

                    <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-ink/30 text-center">
                      Or reach us directly on{" "}
                      <a
                        href="https://wa.me/916200379161"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink/50 hover:text-accent underline underline-offset-2 transition-colors"
                      >
                        WhatsApp
                      </a>
                      {" "}for a faster reply.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right — Map + sidebar info */}
            <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col gap-6">
              {/* Map */}
              <div
                className="w-full overflow-hidden border border-ink/10"
                style={{ aspectRatio: "1 / 1" }}
              >
                <iframe
                  title="Digital Whopper office location"
                  src="https://www.google.com/maps?ll=26.85026,75.816428&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=2807242734802561377&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Address card */}
              <div className="border border-ink/10 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/35 mb-4">
                  Find us here
                </p>
                <p className="font-body text-[15px] leading-[1.7] text-ink/70">
                  3rd Floor, 4/11, Vidyut Abhiyanta Colony,<br />
                  Sector 4, Malviya Nagar,<br />
                  Jaipur, Rajasthan 302017
                </p>
                <div className="mt-5 pt-5 border-t border-ink/10 flex flex-col gap-3">
                  <a
                    href="tel:+916200379161"
                    className="flex items-center gap-3 group"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35 w-16 shrink-0">
                      Call
                    </span>
                    <span className="font-body text-[14px] text-ink group-hover:text-accent transition-colors">
                      +91 6200 379 161
                    </span>
                  </a>
                  <a
                    href="mailto:digitalwhopperhelp@gmail.com"
                    className="flex items-center gap-3 group"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35 w-16 shrink-0">
                      Email
                    </span>
                    <span
                      className="font-body text-[14px] text-ink group-hover:text-accent transition-colors"
                      style={{ wordBreak: "break-all" }}
                    >
                      digitalwhopperhelp@gmail.com
                    </span>
                  </a>
                  <a
                    href="https://wa.me/916200379161"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink/35 w-16 shrink-0">
                      WhatsApp
                    </span>
                    <span className="font-body text-[14px] text-ink group-hover:text-accent transition-colors">
                      +91 6200 379 161
                    </span>
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="border border-ink/10 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink/35 mb-4">
                  Office Hours
                </p>
                <div className="space-y-2">
                  {[
                    { day: "Mon – Fri", time: "10:00 am – 7:00 pm" },
                    { day: "Saturday", time: "10:00 am – 4:00 pm" },
                    { day: "Sunday", time: "Closed" },
                  ].map((r) => (
                    <div key={r.day} className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink/45">
                        {r.day}
                      </span>
                      <span
                        className="font-body text-[13px]"
                        style={{ color: r.time === "Closed" ? "rgba(0,0,0,0.3)" : "var(--ink,#111)" }}
                      >
                        {r.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}