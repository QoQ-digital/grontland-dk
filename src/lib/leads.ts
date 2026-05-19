/**
 * Unified lead-submission pipeline shared by /api/contact,
 * /api/quote, /api/contractors and /api/calculator.
 *
 * Responsibilities:
 *  1. Drop bot submissions silently (filled honeypot).
 *  2. Verify hCaptcha when HCAPTCHA_SECRET is configured (no-op in
 *     dev so we don't need a real key locally).
 *  3. Validate the minimum fields (name + phone-or-email).
 *  4. Persist a Leads doc via Payload Local API.
 *  5. Trigger transactional emails (lands in the email commit;
 *     the placeholder hook is here so callers don't change later).
 */
import { LEAD_SOURCES } from "@/collections/Leads";
import { sendLeadEmails } from "./email";
import { getPayloadClient } from "./getPayload";

export type LeadSource = (typeof LEAD_SOURCES)[number];

export type SubmitLeadInput = {
  source: LeadSource;
  name: string;
  phone?: string;
  email?: string;
  message?: string;
  serviceInterest?: string;
  /** Form-specific extras (calculator answers, contractor company info, etc.) */
  extras?: Record<string, unknown>;
  /** Honeypot input value — must be empty. */
  honeypot?: string;
  /** hCaptcha response token from the client widget. */
  captchaToken?: string;
  /** Locale the user was on when submitting. */
  locale?: "da" | "en";
  /** Pass-through request headers — we read User-Agent and Referer. */
  request?: Request;
  /** Whether the GDPR consent box was checked client-side. */
  consent: boolean;
};

export type SubmitLeadResult =
  | { ok: true; leadId: string | number | null }
  | { ok: false; status: number; error: string };

const trim = (s: string | undefined, max = 500) =>
  s ? String(s).slice(0, max).trim() : "";

const verifyHCaptcha = async (token: string | undefined): Promise<boolean> => {
  const secret = process.env.HCAPTCHA_SECRET;
  if (!secret) return true; // No secret configured = no captcha required (dev).
  if (!token) return false;
  try {
    const res = await fetch("https://api.hcaptcha.com/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }).toString(),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { success?: boolean };
    return Boolean(body.success);
  } catch (err) {
    console.error("[leads] hCaptcha verify failed", err);
    return false;
  }
};

export const submitLead = async (input: SubmitLeadInput): Promise<SubmitLeadResult> => {
  // Honeypot — silently succeed so bots don't learn anything.
  if (input.honeypot && input.honeypot.length > 0) {
    return { ok: true, leadId: null };
  }

  if (!LEAD_SOURCES.includes(input.source)) {
    return { ok: false, status: 422, error: "Invalid source" };
  }

  if (!input.consent) {
    return { ok: false, status: 422, error: "Consent required" };
  }

  const name = trim(input.name, 200);
  const phone = trim(input.phone, 60);
  const email = trim(input.email, 200);
  const message = trim(input.message, 4000);
  const serviceInterest = trim(input.serviceInterest, 100);

  if (!name) return { ok: false, status: 422, error: "Name required" };
  if (!phone && !email) {
    return { ok: false, status: 422, error: "Phone or email required" };
  }

  const captchaOk = await verifyHCaptcha(input.captchaToken);
  if (!captchaOk) {
    return { ok: false, status: 401, error: "Captcha verification failed" };
  }

  const ua = input.request?.headers.get("user-agent") ?? "";
  const referrer = input.request?.headers.get("referer") ?? "";
  const locale = input.locale === "da" || input.locale === "en" ? input.locale : "en";

  try {
    const payload = await getPayloadClient();
    const lead = await payload.create({
      collection: "leads",
      data: {
        source: input.source,
        status: "new",
        name,
        phone: phone || undefined,
        email: email || undefined,
        serviceInterest: serviceInterest || undefined,
        message: message || undefined,
        payload: input.extras ?? undefined,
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

    // Fire-and-forget: emails should not block the HTTP response if Resend hangs.
    void sendLeadEmails({
      id: lead.id,
      source: input.source,
      name,
      phone: phone || undefined,
      email: email || undefined,
      serviceInterest: serviceInterest || undefined,
      message: message || undefined,
      locale,
      extras: input.extras,
    });

    return { ok: true, leadId: lead.id };
  } catch (err) {
    console.error("[leads] failed to persist", err);
    return { ok: false, status: 500, error: "Storage failure" };
  }
};
