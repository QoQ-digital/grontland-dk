import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    const payload: Record<string, string> = {};
    fd.forEach((value, key) => {
      if (typeof value === "string") payload[key] = value;
    });

    if (!payload.gdpr) {
      return NextResponse.json(
        { ok: false, error: "GDPR consent required" },
        { status: 400 }
      );
    }
    if (!payload.email) {
      return NextResponse.json(
        { ok: false, error: "Email required" },
        { status: 400 }
      );
    }

    console.info("[contact]", {
      ts: new Date().toISOString(),
      ...payload,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] failed", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
