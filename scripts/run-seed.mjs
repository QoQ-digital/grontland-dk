/**
 * Hits the running dev server's /api/seed endpoint.
 *
 * Why through HTTP rather than a standalone Node script: it sidesteps
 * tsx + payload-run + @next/env interop issues by running inside the
 * Next.js process where env loading already works.
 *
 * Usage:
 *   1. In one terminal: npm run dev
 *   2. In another:      npm run seed
 */
const url = process.env.SEED_URL || "http://localhost:3000/api/seed";

const res = await fetch(url, { method: "POST" }).catch((err) => {
  console.error("✗ Could not reach", url);
  console.error(
    "  Make sure `npm run dev` is running, then re-run `npm run seed`.",
  );
  console.error("  Cause:", err.message);
  process.exit(1);
});

if (!res.ok) {
  console.error(`✗ Seed failed: HTTP ${res.status}`);
  console.error(await res.text());
  process.exit(1);
}

const data = await res.json();
if (data.log) {
  for (const line of data.log) console.log(line);
}
console.log("✓ Seed complete");
