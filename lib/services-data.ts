export type ServiceApproach = { title: string; description: string };
export type ServiceFAQ = { question: string; answer: string };

export type ServiceData = {
  slug: string;
  number: string;
  shortName: string;
  title: string;

  // SEO
  metaTitle: string;
  metaDescription: string;

  // Hero
  eyebrow: string;
  breadcrumbLabel: string;
  h1: { lead: string; italic: string; tail: string };
  sub: string;
  heroCtaLabel: string;
  heroStat: { value: string; label: string };

  // Problem (single editorial line)
  problem: string;

  // Approach (3 phases)
  approach: [ServiceApproach, ServiceApproach, ServiceApproach];

  // Deliverables (5 concrete items)
  deliverables: [string, string, string, string, string];

  // Pricing signal
  pricing: { text: string; cta: string };

  // Service audit form copy
  audit: { challengeLabel: string; submitLabel: string };

  // FAQ (5 questions, full answers)
  faq: [ServiceFAQ, ServiceFAQ, ServiceFAQ, ServiceFAQ, ServiceFAQ];

  // Final CTA
  finalCtaLabel: string;

  // Outcome line (used by homepage Services section card)
  outcome: string;
};

export const SERVICES: ServiceData[] = [
  {
    slug: "seo",
    number: "01",
    shortName: "SEO",
    title: "SEO",
    metaTitle: "SEO services for D2C brands — compounding organic traffic",
    metaDescription:
      "Technical SEO, content, and link building for D2C brands. Built to compound over 12+ months — not chase weekly ranking screenshots.",
    eyebrow: "Service · 01",
    breadcrumbLabel: "SEO",
    h1: { lead: "SEO that", italic: "compounds", tail: ", not vanity rankings." },
    sub: "We build organic engines that pay back over 12 months. Not 'rank #1 for one keyword' — organic that funds your next ad month.",
    heroCtaLabel: "Get a free SEO audit",
    heroStat: { value: "4.7×", label: "Avg. organic revenue lift" },
    problem:
      "Most agencies report on rankings. We report on revenue from organic.",
    approach: [
      {
        title: "Audit",
        description:
          "We tear apart your existing SEO — technical, content, backlinks, GSC. You get a 30-page doc with everything broken and what to fix first.",
      },
      {
        title: "Build",
        description:
          "Topic-cluster strategy, content briefs, link building, and on-page fixes. Shipped in 90 days with a clear scorecard.",
      },
      {
        title: "Compound",
        description:
          "Once organic is flowing we double down on what's working and kill what isn't. Quarterly content reviews, monthly traffic + revenue reports.",
      },
    ],
    deliverables: [
      "Technical audit + 90-day roadmap",
      "Topic-cluster strategy + content briefs",
      "Backlink campaign with reporting",
      "Monthly traffic + revenue report",
      "Slack channel + weekly Looms",
    ],
    pricing: {
      text: "SEO engagements start at ₹85,000/month. Free audit and quote in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest SEO challenge",
      submitLabel: "Request SEO audit",
    },
    faq: [
      {
        question: "How long until I see SEO results?",
        answer:
          "Technical wins land in 4–6 weeks. Content + links compound over 4–6 months. Anyone promising faster is selling content velocity, not durable rankings. Our 90-day roadmap stages the work so you see indexation wins early while the content engine ramps.",
      },
      {
        question: "Do you do local SEO for India?",
        answer:
          "Yes — Google Business Profile, India-specific schema, hreflang for Hindi + English variants, and link strategies that account for regional sources like top Indian niche publications. We've shipped local SEO for D2C brands across Tier 1 and Tier 2 cities.",
      },
      {
        question: "What's included in your audit?",
        answer:
          "A 30-page document covering technical health (Core Web Vitals, indexation, schema), content gap analysis against 3 competitors, backlink profile review, conversion tracking sanity check, and a 90-day priority matrix. Plus a Loom walkthrough so you see how we'd attack it.",
      },
      {
        question: "Can you work with my existing developer?",
        answer:
          "Yes — we hand off prioritized tickets with implementation notes, not vague suggestions. We've shipped SEO through in-house teams, freelance devs, and Shopify Plus agencies. Happy to embed in your Slack and join weekly stand-ups.",
      },
      {
        question: "How is your reporting structured?",
        answer:
          "Weekly Loom (5–10 min) showing what we shipped + what we learned. Monthly written report with traffic, conversions, organic revenue, and the next three priorities. Quarterly review with you and your founder. No 100-page deck nobody reads.",
      },
    ],
    finalCtaLabel: "Book a 20-min SEO call",
    outcome: "Organic traffic that compounds, not vanity rankings.",
  },

  {
    slug: "performance-marketing",
    number: "02",
    shortName: "Performance Marketing",
    title: "Performance Marketing",
    metaTitle: "Performance marketing agency — Meta & Google ads for D2C",
    metaDescription:
      "Meta + Google paid media with a ROAS target you actually hit. Creative testing, full-funnel attribution, weekly reviews — not monthly slide decks.",
    eyebrow: "Service · 02",
    breadcrumbLabel: "Performance Marketing",
    h1: {
      lead: "Performance marketing that hits",
      italic: "ROAS targets",
      tail: " — not just runs ads.",
    },
    sub: "Meta + Google paid media with attribution that holds up to scrutiny. We test creative weekly, kill what doesn't work, and report on revenue — not impressions.",
    heroCtaLabel: "Get a free Meta audit",
    heroStat: { value: "3.8×", label: "Avg. blended ROAS" },
    problem:
      "Most agencies run ads and report on impressions. We run ads and report on payback.",
    approach: [
      {
        title: "Audit",
        description:
          "Account structure, creative concept clusters, attribution setup, GA4 + tracking sanity. You get a 30-page doc with what's broken and the order to fix it.",
      },
      {
        title: "Build",
        description:
          "Campaign restructure, new creative concepts shot in-house, MMM model, and pixel re-implementation. Live in 14 days.",
      },
      {
        title: "Scale",
        description:
          "Weekly creative drops, daily monitoring, monthly MMM review, quarterly creative kill list. We scale spend only when payback proves out.",
      },
    ],
    deliverables: [
      "Account audit + 90-day rebuild plan",
      "New creative concept clusters (10–15/month)",
      "Tracking + attribution stack",
      "Weekly performance review (Loom)",
      "Slack channel + monthly MMM",
    ],
    pricing: {
      text: "Performance marketing retainers start at ₹1,50,000/month. Free Meta audit and forecast in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest paid marketing challenge",
      submitLabel: "Request Meta audit",
    },
    faq: [
      {
        question: "What ROAS should I target?",
        answer:
          "Depends on AOV, repeat rate, and gross margin. For a high-margin D2C brand with 30% repeat customers, 2.5×–3× blended is typically healthy. We model your specific contribution-margin floor in the first 2 weeks so we know exactly when to scale.",
      },
      {
        question: "Do you use AI / Advantage+?",
        answer:
          "Yes — we lean heavily on Meta Advantage+ and Google PMax for prospecting, but only after the creative library is broad enough to feed them. Black-box algorithms still need fuel; bad creative + Advantage+ just loses money faster.",
      },
      {
        question: "Will you create the ad creative or do I need to?",
        answer:
          "We do both. We run a small in-house studio for static and short-form video, and we'll either supplement your team or take it over. Most D2C brands need 10–15 fresh creative concepts per month to keep CPMs sane.",
      },
      {
        question: "Do you do CAPI / server-side tracking?",
        answer:
          "Yes — every engagement starts with CAPI, GA4 measurement protocol, and server-side GTM. iOS 14.5+ basically requires it; without it your reporting drifts further from reality each month.",
      },
      {
        question: "What's your minimum monthly ad spend?",
        answer:
          "We work best with brands spending ₹3L+/month on paid. Below that, fixed retainer math doesn't work for either side. If you're under that threshold, we'll recommend a self-managed Meta audit and check back when you scale.",
      },
    ],
    finalCtaLabel: "Book a 20-min Meta call",
    outcome: "Meta + Google ads with a ROAS target you actually hit.",
  },

  {
    slug: "social-media",
    number: "03",
    shortName: "Social Media",
    title: "Social Media",
    metaTitle: "Social media management for D2C brands — content that drives AOV",
    metaDescription:
      "Editorial short-form content for Instagram, TikTok, and YouTube. Built to lift brand recall and AOV — not just engagement screenshots.",
    eyebrow: "Service · 03",
    breadcrumbLabel: "Social Media",
    h1: { lead: "Social that", italic: "sells", tail: ", not just gets seen." },
    sub: "Editorial short-form for Instagram, TikTok, and YouTube. We're after AOV and brand recall — not vanity views and a follower count screenshot.",
    heroCtaLabel: "Get a free social audit",
    heroStat: { value: "+58%", label: "Avg. AOV lift from social" },
    problem:
      "Most social agencies post on schedule. We post to sell — every piece traces back to revenue or brand recall.",
    approach: [
      {
        title: "Audit",
        description:
          "Brand voice, content gap analysis, competitor teardown, and a content-to-revenue map. You see what's working in your category and what you're missing.",
      },
      {
        title: "Build",
        description:
          "Editorial calendar, content shoots (in-house and on-location), and the first 30 days of content. Hooks tested, formats sequenced for compounding reach.",
      },
      {
        title: "Compound",
        description:
          "Weekly drops, monthly engagement review, and a quarterly creative kill list. Less posting, more thinking.",
      },
    ],
    deliverables: [
      "Brand-voice + content strategy doc",
      "30 posts/month across IG, TikTok, YouTube",
      "Monthly content shoot day",
      "Monthly performance + AOV report",
      "Slack channel + weekly editorial review",
    ],
    pricing: {
      text: "Social media retainers start at ₹95,000/month. Free social audit and content roadmap in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest social challenge",
      submitLabel: "Request social audit",
    },
    faq: [
      {
        question: "What if my AOV doesn't lift?",
        answer:
          "It will move within 90 days if the work is right — but you'll see the leading indicators (saves, comments-to-DM rate, branded search) within 30. If neither moves by day 90, we offer 30 days at no charge to course-correct or you can exit.",
      },
      {
        question: "Do you produce video and photo?",
        answer:
          "Yes — we have a small in-house studio for short-form video and product stills. For lifestyle and on-location we coordinate with local crews in Jaipur, Mumbai, and Delhi.",
      },
      {
        question: "Will my team have to provide content?",
        answer:
          "Not for execution. We do need your involvement for brand voice approval (week 1–2) and quarterly direction. Founder time after launch is typically 1–2 hours per week.",
      },
      {
        question: "Which platforms do you support?",
        answer:
          "Primary: Instagram, TikTok, YouTube Shorts. Secondary: LinkedIn for founder-led brands, Pinterest for visual D2C. We do not run X, Threads, or Facebook organic — they're not where D2C buyers live anymore.",
      },
      {
        question: "Do you run paid social too?",
        answer:
          "Yes, but it's a separate engagement — see Performance Marketing. We frequently bundle them; organic and paid talk to each other constantly when run by the same team.",
      },
    ],
    finalCtaLabel: "Book a 20-min social call",
    outcome: "Content that builds the brand and drives the AOV.",
  },

  {
    slug: "web-development",
    number: "04",
    shortName: "Web Development",
    title: "Web Development",
    metaTitle: "Web development for D2C brands — fast, accessible Next.js sites",
    metaDescription:
      "Custom Next.js sites built to score 95+ on Lighthouse, ship with proper a11y, and turn brand visitors into customers.",
    eyebrow: "Service · 04",
    breadcrumbLabel: "Web Development",
    h1: {
      lead: "Sites that",
      italic: "ship fast",
      tail: ", load faster, and convert.",
    },
    sub: "Custom Next.js builds with a 95+ Lighthouse score, real accessibility, and analytics wired into your performance marketing stack.",
    heroCtaLabel: "Get a free site audit",
    heroStat: { value: "97", label: "Avg. Lighthouse performance score" },
    problem:
      "Most agencies ship templates. We ship custom sites that hit performance, a11y, and CRO targets from day one.",
    approach: [
      {
        title: "Audit",
        description:
          "We benchmark your existing site on Core Web Vitals, accessibility, conversion paths, and SEO. You see exactly what's costing revenue and what to do about it.",
      },
      {
        title: "Build",
        description:
          "Wireframes, design, and a custom Next.js build with type-safe content, animations on a budget, and analytics wired before launch. 8–12 week timeline.",
      },
      {
        title: "Compound",
        description:
          "Post-launch we instrument heatmaps, run A/B tests on key pages, and ship monthly conversion-rate improvements. Sites should get better every quarter, not stale.",
      },
    ],
    deliverables: [
      "UX audit + wireframes + design system",
      "Custom Next.js build (TypeScript, App Router)",
      "Analytics + tracking implementation",
      "95+ Lighthouse score across pages",
      "30-day post-launch CRO sprint",
    ],
    pricing: {
      text: "Site builds start at ₹3,50,000 for a 5–8 page brand site. Free audit and scope in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest site challenge",
      submitLabel: "Request site audit",
    },
    faq: [
      {
        question: "Why Next.js and not WordPress / Webflow?",
        answer:
          "Next.js gives us complete control over performance, SEO, and analytics with no platform lock-in. Webflow is faster to ship but harder to optimize past a point; WordPress is the opposite. For brands targeting 95+ Lighthouse and serious SEO, Next.js is the right tool.",
      },
      {
        question: "How long does a typical build take?",
        answer:
          "8–12 weeks for a 5–8 page brand site. Custom integrations or e-commerce push it to 14–16. We do not do 'rush' builds — corners cut up front cost more in CRO and tech debt later.",
      },
      {
        question: "Will I be able to update content myself?",
        answer:
          "Yes — every build ships with a CMS (Sanity by default, or your stack of choice). Marketing edits content, designers tweak layouts, and we're available for structural changes.",
      },
      {
        question: "Do you handle hosting?",
        answer:
          "Yes — Vercel for production by default, with custom domain setup, edge config, and uptime monitoring. Hosting is included for the first year of any build retainer.",
      },
      {
        question: "Do you migrate from Shopify, Webflow, WordPress?",
        answer:
          "Yes — we've migrated brands off all three. Migration plans include redirects, SEO continuity, content port, and a soft launch period to catch regressions.",
      },
    ],
    finalCtaLabel: "Book a 20-min build call",
    outcome: "Fast, accessible Next.js sites that score 95+ on Lighthouse.",
  },

  {
    slug: "shopify",
    number: "05",
    shortName: "Shopify Development",
    title: "Shopify Development",
    metaTitle: "Shopify development & rebuilds — stores that convert at 3.5%+",
    metaDescription:
      "Theme rebuilds, custom checkouts, and app stack tuning. We rebuild D2C Shopify stores to convert at 3.5%+ without losing brand integrity.",
    eyebrow: "Service · 05",
    breadcrumbLabel: "Shopify",
    h1: {
      lead: "Shopify stores that",
      italic: "convert",
      tail: ", not just look good.",
    },
    sub: "Theme rebuilds, custom checkouts, and app stack tuning. Our average client lifts conversion from ~1.5% to 3.5%+ in 90 days.",
    heroCtaLabel: "Get a free Shopify audit",
    heroStat: { value: "+185%", label: "Avg. conversion rate lift" },
    problem:
      "Most Shopify themes look good on day one and rot over time. We build for the 90-day-to-3-year window.",
    approach: [
      {
        title: "Audit",
        description:
          "Theme review, app stack health, checkout funnel breakdown, and a CRO-prioritized 30-page report. You see where conversion is leaking and what to fix in what order.",
      },
      {
        title: "Build",
        description:
          "Custom theme work, app rationalization (kill the 8 redundant ones), checkout extensions, and SEO-clean structure. Launched in 4–8 weeks.",
      },
      {
        title: "Compound",
        description:
          "Monthly CRO sprints on the highest-leverage pages, A/B tests with real statistical thresholds, and quarterly checkout reviews. Stores should keep improving.",
      },
    ],
    deliverables: [
      "Shopify audit + 90-day CRO roadmap",
      "Custom theme or theme rebuild",
      "Checkout extensions + app stack tuning",
      "Monthly CRO sprint + A/B testing",
      "Slack channel + weekly Looms",
    ],
    pricing: {
      text: "Shopify rebuilds start at ₹2,50,000. Free audit and scope in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest Shopify challenge",
      submitLabel: "Request Shopify audit",
    },
    faq: [
      {
        question: "Shopify vs Shopify Plus — do I need to upgrade?",
        answer:
          "Most D2C brands don't need Plus until they cross ₹5cr/year, run B2B alongside D2C, or need custom checkout extensions. We'll tell you straight if you'd benefit from the upgrade; we don't get a kickback.",
      },
      {
        question: "Will you keep my existing theme or rebuild from scratch?",
        answer:
          "Depends on theme health. We audit first — if the theme is fundamentally clean (Dawn, Sense, Impulse), we'll iterate on it. If it's an old custom theme with 4 different developers' fingerprints, rebuild is usually faster and cheaper long-term.",
      },
      {
        question: "How do you handle apps?",
        answer:
          "Less is more. We typically reduce an average D2C store from 18–25 installed apps to 6–9. Every app costs page weight, conversion, and recurring revenue. We replace what we can with native Shopify functionality or theme code.",
      },
      {
        question: "Can you migrate me from WooCommerce / Magento?",
        answer:
          "Yes — we've done both. Migration includes product catalog, customer data, order history, redirects, and SEO continuity. Plan on 4–6 weeks depending on catalog size.",
      },
      {
        question: "What about post-launch support?",
        answer:
          "Every rebuild includes 30 days of bug-fix support and 90 days of CRO sprint access. Beyond that, brands typically retainer with us monthly for ongoing CRO and theme evolution.",
      },
    ],
    finalCtaLabel: "Book a 20-min Shopify call",
    outcome: "Stores that convert at 3.5%+, from theme to checkout.",
  },

  {
    slug: "app-development",
    number: "06",
    shortName: "App Development",
    title: "App Development",
    metaTitle: "Mobile app development for D2C brands — React Native that ships",
    metaDescription:
      "Native-quality React Native apps for D2C brands. Built to ship faster than full-native, perform better than web, and integrate with your Shopify stack.",
    eyebrow: "Service · 06",
    breadcrumbLabel: "App Development",
    h1: {
      lead: "Apps that",
      italic: "ship",
      tail: ", not pilots that die in QA.",
    },
    sub: "React Native apps with real native performance, deep Shopify integration, and analytics that match your web stack. Brands launch in 12–16 weeks, not 12 months.",
    heroCtaLabel: "Get a free app audit",
    heroStat: { value: "12 wk", label: "Avg. launch timeline" },
    problem:
      "Most app projects die between v1 and traction. We scope to ship and iterate — not gold-plate a v1 nobody downloads.",
    approach: [
      {
        title: "Audit",
        description:
          "Use-case validation, competitor app teardowns, native vs React Native decision, and a 12-week launch plan. You see whether you should even build an app before we quote.",
      },
      {
        title: "Build",
        description:
          "Design, React Native build with native modules where they matter (payments, push, deep linking), TestFlight + Play Console rollout. Launched in 12–16 weeks.",
      },
      {
        title: "Compound",
        description:
          "Post-launch we monitor crash-free rate, conversion in-app, and add features tied to retention metrics. Apps are alive, not shipped.",
      },
    ],
    deliverables: [
      "App scope + use-case validation",
      "React Native build (iOS + Android)",
      "App Store + Play Store submission",
      "Analytics + crash + retention tracking",
      "90-day post-launch support sprint",
    ],
    pricing: {
      text: "App builds start at ₹6,50,000 for a focused v1 launch. Free scoping call in 48 hours.",
      cta: "Request a quote",
    },
    audit: {
      challengeLabel: "Biggest app challenge",
      submitLabel: "Request app scoping call",
    },
    faq: [
      {
        question: "React Native or native iOS/Android?",
        answer:
          "For 90% of D2C and content apps, React Native ships in half the time at near-native performance with one codebase. Native makes sense for high-graphics games, AR-heavy use cases, or 1M+ DAU consumer apps. We'll tell you which fits and why.",
      },
      {
        question: "How long does a v1 take?",
        answer:
          "12–16 weeks for a focused v1 with 5–7 core flows. We scope hard for launch and explicitly defer secondary flows to v1.1; gold-plating v1 is the most common reason apps never see traction.",
      },
      {
        question: "Do you handle App Store / Play Store submission?",
        answer:
          "Yes — including account setup, screenshots, copy, review responses, and rejection handling. First-app submission gets rejected on something pedantic ~70% of the time; we plan a 1-week buffer for it.",
      },
      {
        question: "How does it integrate with my Shopify store?",
        answer:
          "We use Shopify Storefront API for products, customer accounts, and checkout. Customers can use one account across web and app, and you can run app-only promos via Shopify discount codes.",
      },
      {
        question: "What about ongoing maintenance?",
        answer:
          "After the 90-day post-launch sprint, brands typically retainer with us for ongoing iteration, OS updates (iOS / Android annual), and crash fixes. Mobile is not 'ship and forget' — OS updates break things every year.",
      },
    ],
    finalCtaLabel: "Book a 20-min app call",
    outcome: "Native-quality React Native apps that ship in 12–16 weeks.",
  },
];

export function findService(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
