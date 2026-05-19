/**
 * Thin DeepL Free / Pro client.
 *
 * The endpoint is api-free.deepl.com for Free keys (suffix `:fx`) and
 * api.deepl.com for Pro — we detect from the key shape automatically.
 *
 * No-op when DEEPL_API_KEY is missing; callers must handle the
 * `disabled: true` branch.
 */

export type DeepLResult =
  | { ok: true; translated: string }
  | { ok: false; reason: "disabled" | "auth" | "request" | "rate-limit" | "unknown"; status?: number };

const endpoint = (key: string) =>
  key.endsWith(":fx")
    ? "https://api-free.deepl.com/v2/translate"
    : "https://api.deepl.com/v2/translate";

const toDeeplLang = (l: string): string => {
  // DeepL uses uppercase codes; EN can be EN-GB or EN-US — we pick GB.
  if (l.toLowerCase() === "en") return "EN-GB";
  return l.toUpperCase();
};

export const isDeepLConfigured = () => Boolean(process.env.DEEPL_API_KEY);

export const translate = async (
  text: string,
  from: string,
  to: string,
): Promise<DeepLResult> => {
  const key = process.env.DEEPL_API_KEY;
  if (!key) return { ok: false, reason: "disabled" };
  if (!text.trim()) return { ok: true, translated: text };

  try {
    const res = await fetch(endpoint(key), {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${key}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        text,
        source_lang: toDeeplLang(from),
        target_lang: toDeeplLang(to),
        preserve_formatting: "1",
      }).toString(),
    });
    if (res.status === 403) return { ok: false, reason: "auth", status: 403 };
    if (res.status === 429) return { ok: false, reason: "rate-limit", status: 429 };
    if (!res.ok) return { ok: false, reason: "request", status: res.status };
    const body = (await res.json()) as {
      translations?: Array<{ text?: string }>;
    };
    const translated = body.translations?.[0]?.text;
    if (typeof translated !== "string") return { ok: false, reason: "unknown" };
    return { ok: true, translated };
  } catch (err) {
    console.error("[deepl] request failed", err);
    return { ok: false, reason: "request" };
  }
};
