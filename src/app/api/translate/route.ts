/**
 * POST /api/translate — DA → EN (or any pair) via DeepL.
 *
 * Gated on Payload session: only owner, editor or translator can
 * call this. The architecture lets editors translate any post,
 * translators only English, so we keep the role check broad — the
 * column-level write rules in Payload still enforce the locale
 * boundaries on the destination field.
 *
 * Body: { from: "da", to: "en", text: string }
 * Reply: { translated: string }
 */
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { translate, isDeepLConfigured } from "@/lib/deepl";
import { getPayloadClient } from "@/lib/getPayload";

type Body = { from?: string; to?: string; text?: string };

const ALLOWED_ROLES = new Set(["owner", "editor", "translator"]);

export async function POST(request: Request) {
  if (!isDeepLConfigured()) {
    return NextResponse.json(
      { error: "DeepL is not configured" },
      { status: 503 },
    );
  }

  // Authenticate via Payload session cookie.
  try {
    const payload = await getPayloadClient();
    const h = await headers();
    const auth = await payload.auth({ headers: h });
    if (!auth.user || !ALLOWED_ROLES.has(String((auth.user as { role?: string }).role ?? ""))) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  } catch (err) {
    console.error("[translate] auth check failed", err);
    return NextResponse.json({ error: "Auth failure" }, { status: 500 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const from = (body.from ?? "").toLowerCase();
  const to = (body.to ?? "").toLowerCase();
  const text = typeof body.text === "string" ? body.text : "";
  if (!from || !to || !text) {
    return NextResponse.json({ error: "from, to and text are required" }, { status: 400 });
  }
  if (text.length > 50_000) {
    return NextResponse.json({ error: "Text too large" }, { status: 413 });
  }

  const result = await translate(text, from, to);
  if (!result.ok) {
    const status = result.status ?? (result.reason === "disabled" ? 503 : 502);
    return NextResponse.json({ error: result.reason }, { status });
  }
  return NextResponse.json({ translated: result.translated });
}
