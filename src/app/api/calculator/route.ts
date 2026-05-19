/**
 * POST /api/calculator
 *
 * Wizard submission. Recomputes the price range server-side and
 * persists everything as a Lead via the shared submitLead() helper
 * so the same captcha / honeypot / consent gates apply as on the
 * other forms.
 */
import { NextResponse } from "next/server";
import { getCalculatorConfig } from "@/lib/content";
import { submitLead } from "@/lib/leads";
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
  consent?: boolean;
  honeypot?: string;
  captchaToken?: string;
  locale?: "da" | "en";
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
  const locale = body.locale === "da" || body.locale === "en" ? body.locale : "en";
  const config = await getCalculatorConfig(locale);
  const range = calculateRange(answers, config);

  const result = await submitLead({
    source: "calculator",
    name: body.contact?.name ?? "",
    phone: body.contact?.phone,
    email: body.contact?.email,
    message: body.contact?.message,
    serviceInterest: answers.type,
    extras: { answers, range },
    honeypot: body.honeypot,
    captchaToken: body.captchaToken,
    locale,
    consent: Boolean(body.consent),
    request,
  });

  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true, leadId: result.leadId, range });
}
