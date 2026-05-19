import { NextResponse } from "next/server";
import { submitLead } from "@/lib/leads";

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  serviceInterest?: string;
  consent?: boolean;
  honeypot?: string;
  captchaToken?: string;
  locale?: "da" | "en";
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const result = await submitLead({
    source: "contact",
    name: body.name ?? "",
    phone: body.phone,
    email: body.email,
    message: body.message,
    serviceInterest: body.serviceInterest,
    honeypot: body.honeypot,
    captchaToken: body.captchaToken,
    locale: body.locale,
    consent: Boolean(body.consent),
    request,
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true, leadId: result.leadId });
}
