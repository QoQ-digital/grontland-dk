/**
 * Transactional email via Resend.
 *
 * Two messages per lead:
 *   1. Owner notification — high-information plain summary.
 *   2. Client auto-reply — localised "thanks, we will respond"
 *      with the case-management contact details.
 *
 * No-op when RESEND_API_KEY is missing so dev works without a real
 * API key. In that case we log the message instead of sending.
 */
import { Resend } from "resend";

type LeadSnapshot = {
  id: string | number | null;
  source: string;
  name: string;
  phone?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
  locale?: "da" | "en";
  extras?: Record<string, unknown>;
};

const FROM = process.env.RESEND_FROM ?? "Grønt Land DK <hello@grontland.dk>";
const NOTIFY = process.env.LEADS_NOTIFICATION_EMAIL ?? "";
const apiKey = process.env.RESEND_API_KEY ?? "";

let client: Resend | null = null;
const getClient = (): Resend | null => {
  if (!apiKey) return null;
  if (!client) client = new Resend(apiKey);
  return client;
};

const escapeHtml = (s: string | undefined) =>
  (s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// === Owner notification ===

const renderNotificationText = (lead: LeadSnapshot): string => {
  const lines = [
    `New lead: ${lead.source}`,
    "",
    `Name:    ${lead.name}`,
    lead.phone ? `Phone:   ${lead.phone}` : "",
    lead.email ? `Email:   ${lead.email}` : "",
    lead.serviceInterest ? `Service: ${lead.serviceInterest}` : "",
    lead.locale ? `Locale:  ${lead.locale}` : "",
    "",
    lead.message ? `Message:\n${lead.message}` : "",
    "",
    lead.extras && Object.keys(lead.extras).length > 0
      ? `Form payload:\n${JSON.stringify(lead.extras, null, 2)}`
      : "",
    "",
    lead.id !== null ? `Lead ID: ${lead.id}` : "",
  ];
  return lines.filter((l) => l !== "").join("\n");
};

const renderNotificationHtml = (lead: LeadSnapshot): string => `
<!doctype html>
<html><body style="font-family:Inter,Helvetica,Arial,sans-serif;color:#1B2620;line-height:1.55;">
  <h2 style="margin:0 0 12px;font-weight:500;">New lead — ${escapeHtml(lead.source)}</h2>
  <table style="border-collapse:collapse;font-size:14px;">
    <tr><td style="padding:4px 12px 4px 0;color:#7E9382;">Name</td><td>${escapeHtml(lead.name)}</td></tr>
    ${lead.phone ? `<tr><td style="padding:4px 12px 4px 0;color:#7E9382;">Phone</td><td><a href="tel:${escapeHtml(lead.phone)}">${escapeHtml(lead.phone)}</a></td></tr>` : ""}
    ${lead.email ? `<tr><td style="padding:4px 12px 4px 0;color:#7E9382;">Email</td><td><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></td></tr>` : ""}
    ${lead.serviceInterest ? `<tr><td style="padding:4px 12px 4px 0;color:#7E9382;">Service</td><td>${escapeHtml(lead.serviceInterest)}</td></tr>` : ""}
    ${lead.locale ? `<tr><td style="padding:4px 12px 4px 0;color:#7E9382;">Locale</td><td>${escapeHtml(lead.locale)}</td></tr>` : ""}
  </table>
  ${lead.message ? `<h3 style="margin:20px 0 6px;font-weight:500;">Message</h3><pre style="background:#F4F1EA;padding:12px;white-space:pre-wrap;border-radius:4px;">${escapeHtml(lead.message)}</pre>` : ""}
  ${
    lead.extras && Object.keys(lead.extras).length > 0
      ? `<h3 style="margin:20px 0 6px;font-weight:500;">Form payload</h3><pre style="background:#F4F1EA;padding:12px;font-family:JetBrains Mono,monospace;font-size:12px;white-space:pre-wrap;border-radius:4px;">${escapeHtml(JSON.stringify(lead.extras, null, 2))}</pre>`
      : ""
  }
  ${lead.id !== null ? `<p style="color:#7E9382;font-size:12px;margin-top:20px;">Lead ID: ${escapeHtml(String(lead.id))}</p>` : ""}
</body></html>`;

export const sendLeadNotification = async (lead: LeadSnapshot): Promise<void> => {
  const c = getClient();
  if (!c) {
    console.info("[email] RESEND_API_KEY missing — skipping owner notification", {
      source: lead.source,
      name: lead.name,
    });
    return;
  }
  if (!NOTIFY) {
    console.warn("[email] LEADS_NOTIFICATION_EMAIL missing — skipping owner notification");
    return;
  }
  try {
    await c.emails.send({
      from: FROM,
      to: NOTIFY,
      replyTo: lead.email || undefined,
      subject: `New lead — ${lead.source} — ${lead.name}`,
      text: renderNotificationText(lead),
      html: renderNotificationHtml(lead),
    });
  } catch (err) {
    console.error("[email] failed to send owner notification", err);
  }
};

// === Client auto-reply ===

const AUTO_REPLY_COPY = {
  da: {
    subject: "Tak for din henvendelse — Grønt Land DK",
    greeting: (name: string) => `Hej ${name},`,
    body: [
      "Tak — vi har modtaget din forespørgsel.",
      "Vi vender tilbage inden for 24 timer på den næste arbejdsdag.",
      "Hvis du har brug for at fange os hurtigere, må du gerne ringe direkte på +45 70 12 34 56.",
    ],
    signature: "Mvh,\nGrønt Land DK\nKøbenhavn",
  },
  en: {
    subject: "Thanks — we received your request · Grønt Land DK",
    greeting: (name: string) => `Hi ${name},`,
    body: [
      "Thanks — we received your inquiry.",
      "We will respond within 24 hours on the next working day.",
      "If you need to reach us sooner, feel free to call us directly at +45 70 12 34 56.",
    ],
    signature: "Best,\nGrønt Land DK\nCopenhagen",
  },
};

export const sendLeadAutoReply = async (lead: LeadSnapshot): Promise<void> => {
  if (!lead.email) return;
  const c = getClient();
  if (!c) {
    console.info("[email] RESEND_API_KEY missing — skipping auto-reply");
    return;
  }
  const copy = AUTO_REPLY_COPY[lead.locale ?? "en"];
  const text = [copy.greeting(lead.name), "", ...copy.body, "", copy.signature].join("\n");
  const html = `<!doctype html><html><body style="font-family:Inter,Helvetica,Arial,sans-serif;color:#1B2620;line-height:1.55;font-size:15px;">
  <p>${escapeHtml(copy.greeting(lead.name))}</p>
  ${copy.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
  <p style="color:#7E9382;white-space:pre-line;">${escapeHtml(copy.signature)}</p>
</body></html>`;
  try {
    await c.emails.send({
      from: FROM,
      to: lead.email,
      subject: copy.subject,
      text,
      html,
    });
  } catch (err) {
    console.error("[email] failed to send auto-reply", err);
  }
};

export const sendLeadEmails = async (lead: LeadSnapshot): Promise<void> => {
  await Promise.allSettled([sendLeadNotification(lead), sendLeadAutoReply(lead)]);
};
