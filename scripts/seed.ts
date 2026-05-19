/**
 * One-shot seed for local development.
 *
 * Loads the static content currently in src/lib/{services,cases}.ts into
 * Payload, populates SiteSettings, HomePage and CalculatorConfig with
 * reasonable defaults from ARCHITECTURE.md, and creates the initial
 * owner user.
 *
 * Idempotent: re-running upserts by slug / email / global slug.
 *
 * Usage:  npm run seed
 */
import { getPayload } from "payload";
import config from "../payload.config";
import { cases as caseSeed } from "../src/lib/cases";
import { services as serviceSeed } from "../src/lib/services";

type LexicalRoot = {
  root: {
    type: "root";
    children: Array<{
      type: "paragraph";
      version: 1;
      children: Array<{ type: "text"; text: string; version: 1 }>;
    }>;
    version: 1;
    direction: "ltr";
    format: "";
    indent: 0;
  };
};

const richText = (text: string | undefined): LexicalRoot | undefined => {
  if (!text) return undefined;
  return {
    root: {
      type: "root",
      version: 1,
      direction: "ltr",
      format: "",
      indent: 0,
      children: text.split(/\n\n+/).map((paragraph) => ({
        type: "paragraph",
        version: 1,
        children: [{ type: "text", text: paragraph.trim(), version: 1 }],
      })),
    },
  };
};

const main = async () => {
  const payload = await getPayload({ config });

  // -------- Owner user --------
  const ADMIN_EMAIL = "admin@grontland.dk";
  const existingUsers = await payload.find({
    collection: "users",
    where: { email: { equals: ADMIN_EMAIL } },
    limit: 1,
  });
  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: "users",
      data: {
        email: ADMIN_EMAIL,
        password: "ChangeMeImmediately!",
        name: "Owner",
        role: "owner",
      },
    });
    payload.logger.info(`Created owner user ${ADMIN_EMAIL}`);
  } else {
    payload.logger.info(`Owner user ${ADMIN_EMAIL} already exists`);
  }

  // -------- Services --------
  for (const s of serviceSeed) {
    const existing = await payload.find({
      collection: "services",
      where: { slug: { equals: s.slug } },
      limit: 1,
    });
    const data = {
      slug: s.slug,
      title: s.t,
      category: s.slug as "renovation" | "construction" | "landscaping" | "terraces",
      number: s.n,
      tone: s.tone,
      summary: s.desc,
      intro: s.intro,
      heroLabel: s.hero,
      bullets: s.bullets.map((b) => ({ text: b })),
      order: parseInt(s.n, 10),
    };
    if (existing.totalDocs > 0) {
      await payload.update({
        collection: "services",
        id: existing.docs[0].id,
        data,
        locale: "da",
      });
      await payload.update({
        collection: "services",
        id: existing.docs[0].id,
        data,
        locale: "en",
      });
      payload.logger.info(`Updated service: ${s.slug}`);
    } else {
      const created = await payload.create({
        collection: "services",
        data,
        locale: "da",
      });
      await payload.update({
        collection: "services",
        id: created.id,
        data,
        locale: "en",
      });
      payload.logger.info(`Created service: ${s.slug}`);
    }
  }

  // -------- Cases --------
  for (const c of caseSeed) {
    const existing = await payload.find({
      collection: "cases",
      where: { slug: { equals: c.slug } },
      limit: 1,
    });
    const data = {
      slug: c.slug,
      title: c.t,
      category: c.cat.toLowerCase() as "renovation" | "construction" | "landscaping" | "terraces",
      projectType: c.type.toLowerCase() as "apartment" | "house" | "commercial" | "garden",
      location: c.loc,
      year: c.year,
      area: c.area,
      tone: c.tone,
      featured: c.slug === "townhouse-osterbro" || c.slug === "summer-cottage-tisvilde",
      intro: c.intro,
      brief: richText(c.brief),
      approach: richText(c.approach),
      result: richText(c.result),
      facts: c.facts.map(([key, value]) => ({ key, value })),
      quote: c.quote,
      quoteBy: c.quoteBy,
      _status: "published" as const,
    };
    if (existing.totalDocs > 0) {
      await payload.update({
        collection: "cases",
        id: existing.docs[0].id,
        data,
        locale: "da",
      });
      await payload.update({
        collection: "cases",
        id: existing.docs[0].id,
        data,
        locale: "en",
      });
      payload.logger.info(`Updated case: ${c.slug}`);
    } else {
      const created = await payload.create({
        collection: "cases",
        data,
        locale: "da",
      });
      await payload.update({
        collection: "cases",
        id: created.id,
        data,
        locale: "en",
      });
      payload.logger.info(`Created case: ${c.slug}`);
    }
  }

  // -------- SiteSettings --------
  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      companyName: "Grønt Land DK",
      phone: "+45 91 70 01 03",
      email: "grontlanddk@gmail.com",
      social: {
        instagram: "https://instagram.com/grontlanddk",
        tiktok: "",
        linkedin: "",
        facebook: "",
      },
      map: { latitude: 55.6761, longitude: 12.5683, zoom: 11 },
    },
  });
  payload.logger.info("Updated site-settings global");

  // -------- Header --------
  await payload.updateGlobal({
    slug: "header",
    data: {
      items: [
        { label: "Services", href: "/services" },
        { label: "Cases", href: "/cases" },
        { label: "About Us", href: "/about" },
        { label: "For Contractors", href: "/for-contractors" },
        { label: "Contacts", href: "/contacts" },
        { label: "Blog", href: "/blog" },
      ],
      cta: { label: "Get a quote", href: "/#quote" },
    },
  });
  payload.logger.info("Updated header global");

  // -------- Footer --------
  await payload.updateGlobal({
    slug: "footer",
    data: {
      columns: [
        {
          heading: "Studio",
          links: [
            { label: "About", href: "/about" },
            { label: "Team", href: "/about#team" },
            { label: "Contact", href: "/contacts" },
          ],
        },
        {
          heading: "Work",
          links: [
            { label: "Services", href: "/services" },
            { label: "Cases", href: "/cases" },
            { label: "Blog", href: "/blog" },
          ],
        },
        {
          heading: "Legal",
          links: [
            { label: "Privacy", href: "/legal/privacy" },
            { label: "Cookies", href: "/legal/cookies" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Grønt Land DK`,
    },
  });
  payload.logger.info("Updated footer global");

  // -------- HomePage --------
  await payload.updateGlobal({
    slug: "home-page",
    data: {
      hero: {
        eyebrow: "Renovation · Construction · Landscape",
        headlineHtml: "Patient<br/>building, <em>rooted</em><br/>in the North.",
        subhead:
          "We renovate apartments, build houses and shape gardens around Copenhagen — with the calm and care that good craft requires.",
        stats: [
          { number: "11", label: "Years in Denmark" },
          { number: "240+", label: "Finished projects" },
          { number: "98%", label: "On time, on budget" },
        ],
      },
      currentJob: {
        label: "On site now",
        description: "Townhouse refurbishment in Østerbro — week 6 of 14.",
        progress: 42,
      },
      servicesIntro: {
        eyebrow: "What we do",
        headlineHtml: "Four crafts, <em>one studio</em>.",
      },
      beforeAfter: {
        eyebrow: "Before & after",
        headlineHtml: "The honest review<br/>is in the <em>walls</em>.",
        subhead:
          "Drag the slider. Each project is documented end-to-end — the dust, the careful planning, the day the keys go back to the owner.",
      },
      quoteCta: {
        eyebrow: "Quick quote",
        headlineHtml: "A free estimate<br/>in <em>24 hours</em>.",
        body:
          "Tell us what you'd like to build, renovate or grow. We answer with a transparent budget range and a recommended next step — no obligation.",
        bullets: [
          { text: "We respond within 24 hours" },
          { text: "Site visit included for projects above 80 m²" },
          { text: "Fixed-price option after the survey" },
        ],
      },
    },
  });
  payload.logger.info("Updated home-page global");

  // -------- CalculatorConfig (rates from ARCHITECTURE.md) --------
  await payload.updateGlobal({
    slug: "calculator-config",
    data: {
      disclaimer: "Indicative price, excl. VAT. Final quote after site visit.",
      renovation: {
        apartment: {
          cosmetic: { min: 2500, max: 4500 },
          standard: { min: 6000, max: 10000 },
          premium: { min: 10000, max: 16000 },
        },
        house: {
          cosmetic: { min: 3000, max: 5000 },
          standard: { min: 7000, max: 11000 },
          premium: { min: 11000, max: 18000 },
        },
        commercial: {
          cosmetic: { min: 3500, max: 6000 },
          standard: { min: 8000, max: 12000 },
          premium: { min: 12000, max: 20000 },
        },
      },
      construction: {
        extension: { min: 18000, max: 28000 },
        newBuild: { min: 22000, max: 35000 },
        summerCottage: { min: 15000, max: 25000 },
        workshop: { min: 10000, max: 18000 },
      },
      landscaping: {
        lawnAndPlanting: { min: 400, max: 900 },
        paving: { min: 1500, max: 3000 },
        drainage: { min: 1200, max: 2500 },
        fullDesign: { min: 2500, max: 5000 },
      },
      terraces: {
        deckThermowood: { min: 2500, max: 4500 },
        deckComposite: { min: 3500, max: 5500 },
        terraceStone: { min: 4000, max: 6500 },
        pergola: { min: 80000, max: 200000 },
        outdoorKitchen: { min: 100000, max: 300000 },
      },
      modifiers: {
        storey: { one: 1.0, two: 1.05, threePlus: 1.15 },
        urgency: { asap: 1.0, oneToThreeMonths: 1.05, later: 1.0 },
      },
      roundingDkk: 5000,
      rangeNote:
        "Final quote may differ after site visit, typically within 15% of this range.",
    },
  });
  payload.logger.info("Updated calculator-config global");

  payload.logger.info("✓ Seed complete");
  process.exit(0);
};

main().catch((err) => {
  console.error("✗ Seed failed:", err);
  process.exit(1);
});
