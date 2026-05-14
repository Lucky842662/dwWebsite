import { NextResponse } from "next/server";
import { z } from "zod";

const REVENUE_OPTIONS = ["<₹5L", "₹5L–₹25L", "₹25L–₹1cr", "₹1cr+"] as const;
const CHALLENGE_OPTIONS = [
  "Low traffic",
  "Low conversion",
  "High CAC",
  "Scaling ads",
  "Other",
] as const;

const Body = z.object({
  email: z.string().email(),
  storeUrl: z.string().url(),
  revenue: z.enum(REVENUE_OPTIONS),
  challenge: z.enum(CHALLENGE_OPTIONS),
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "validation", issues: parsed.error.issues },
      { status: 422 },
    );
  }

  // TODO: forward parsed.data to CRM / email queue / Slack webhook.
  console.log("[audit]", parsed.data);
  return NextResponse.json({ ok: true });
}
