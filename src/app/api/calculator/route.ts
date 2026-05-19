/**
 * POST /api/calculator
 *
 * Stores a calculator submission as a Lead with source="calculator"
 * and the answers + computed range in the `payload` JSON column.
 *
 * The price range is recomputed server-side from CalculatorConfig
 * (the client is untrusted). The full client-provided answer object
 * is also stored so the sales conversation can pick up exactly what
 * the user picked.
 *
 * Transactional email delivery (Resend) lands in Phase 4 with the
 * other lead-generating forms. For now the record is persisted and
 * the lead is visible in /admin → Sales → Leads.
 */
import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/getPayload";
import { getCalculatorConfig } from "@/lib/content";
import {
  calculateRange,
  CONSTRUCTION_KINDS,
  LANDSCAPING_KINDS,
  RENOVATION_KINDS,
  RENOVATION_SCOPES,
  STOREY_KEYS,
  TERRACE_KINDS,
  URGENCY_KEYS,
  WORK_TYPES,
  type CalculatorAnswers,
} from "@/lib/calculator";

type Body = {
  answers?: Partial<CalculatorAnswers>;
  contact?: {
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  };
  locale?: string;
};

const isIn = <T extends string>(value: unknown, allowed: readonly T[]): value is T =>
  typeof value === "string" && (allowed as readonly string[]).includes(value);

const parseAnswers = (input: unknown): CalculatorAnswers | null => {
  if (!input || typeof input !== "object") return null;
  const a = input as Record<string, unknown>;
  if (!isIn(a.type, WORK_TYPES)) return null;
  const out: CalculatorAnswers = { type: a.type };
  if (typeof a.area === "number" && a.area > 0 && a.area < 100000) out.area = a.area;
  if (isIn(a.storey, STOREY_KEYS)) out.storey = a.storey;
  if (isIn(a.urgency, URGENCY_KEYS)) out.urgency = a.urgency;
  if (isIn(a.renovationKind, RENOVATION_KINDS)) out.renovationKind = a.renovationKind;
  if (isIn(a.renovationScope, RENOVATION_SCOPES)) out.renovationScope = a.renovationScope;
  if (isIn(a.constructionKind, CONSTRUCTION_KINDS)) out.constructionKind = a.constructionKind;
  if (isIn(a.landscapingKind, LANDSCAPING_KINDS)) out.landscapingKind = a.landscapingKind;
  if (isIn(a.terraceKind, TERRACE_KINDS)) out.terraceKind = a.terraceKind;
  return out;
};

const trim = (s: string | undefined, max = 500) =>
  s ? String(s).slice(0, max).trim() : "";

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const answers = parseAnswers(body.answers);
  if (!answers) {
    return NextResponse.json({ error: "Invalid answers" }, { status: 422 });
  }

  const name = trim(body.contact?.name, 200);
  const phone = trim(body.contact?.phone, 60);
  const email = trim(body.contact?.email, 200);
  const message = trim(body.contact?.message, 4000);
  if (!name || (!phone && !email)) {
    return NextResponse.json(
      { error: "Name and at least one of phone/email are required" },
      { status: 422 },
    );
  }

  const locale = body.locale === "da" || body.locale === "en" ? body.locale : "en";
  const config = await getCalculatorConfig(locale);
  const range = calculateRange(answers, config);

  const ua = request.headers.get("user-agent") ?? "";
  const referrer = request.headers.get("referer") ?? "";

  try {
    const payload = await getPayloadClient();
    await payload.create({
      collection: "leads",
      data: {
        source: "calculator",
        status: "new",
        name,
        phone,
        email,
        serviceInterest: answers.type,
        message,
        payload: { answers, range },
        userAgent: ua.slice(0, 500),
        referrer: referrer.slice(0, 500),
        locale,
        consent: {
          privacyAccepted: true,
          marketingAccepted: false,
          policyVersion: "v1",
          acceptedAt: new Date().toISOString(),
        },
      },
    });
  } catch (err) {
    console.error("[calculator] failed to persist lead", err);
    return NextResponse.json({ error: "Storage failure" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, range });
}
