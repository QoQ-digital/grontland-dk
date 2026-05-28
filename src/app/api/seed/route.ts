/**
 * POST /api/seed -- idempotent dev seed.
 *
 * Triggered from `npm run seed` (see scripts/run-seed.mjs) so the work
 * runs inside the already-running Next.js process, which lets us use
 * the Payload Local API and the env loading Next does for us. This
 * sidesteps tsx + payload-run + @next/env interop issues.
 *
 * Hard-disabled in production. In dev no auth is needed.
 */
import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/getPayload";
import { cases as caseSeed } from "../../../../scripts/data/cases";
import { services as serviceSeed } from "../../../../scripts/data/services";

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

// Build a Lexical doc from a tiny markdown-ish DSL:
//   "## Heading" / "### Heading"
//   "- bullet" (consecutive lines become one list)
//   blank line separates blocks; everything else is a paragraph
type LexNode = Record<string, unknown>;
const buildDoc = (markdown: string): LexicalRoot => {
  const lines = markdown.split("\n");
  const blocks: LexNode[] = [];
  let i = 0;
  const txt = (text: string) => ({ type: "text", text, version: 1 });
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    const h2 = /^##\s+(.+)$/.exec(line);
    const h3 = /^###\s+(.+)$/.exec(line);
    if (h2) {
      blocks.push({ type: "heading", tag: "h2", version: 1, children: [txt(h2[1])] });
      i++;
      continue;
    }
    if (h3) {
      blocks.push({ type: "heading", tag: "h3", version: 1, children: [txt(h3[1])] });
      i++;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: LexNode[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push({
          type: "listitem",
          version: 1,
          children: [txt(lines[i].trim().slice(2))],
        });
        i++;
      }
      blocks.push({ type: "list", listType: "bullet", version: 1, children: items });
      continue;
    }
    // Paragraph: gather consecutive non-empty non-special lines.
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^##/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("- ")
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push({
      type: "paragraph",
      version: 1,
      children: [txt(pLines.join(" "))],
    });
  }
  return {
    root: {
      type: "root",
      version: 1,
      direction: "ltr",
      format: "",
      indent: 0,
      children: blocks as LexicalRoot["root"]["children"],
    },
  };
};

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Seed endpoint disabled in production" },
      { status: 403 },
    );
  }

  const payload = await getPayloadClient();
  const log: string[] = [];

  // Owner user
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
    log.push(`+ user ${ADMIN_EMAIL}`);
  } else {
    log.push(`= user ${ADMIN_EMAIL}`);
  }

  // Per-service process flows (six steps each)
  const PROCESS_BY_SLUG: Record<string, Array<{ number: string; title: string; description: string; imageLabel: string }>> = {
    renovation: [
      { number: "01", title: "Site visit & survey", description: "We walk through, measure and listen. You receive a written summary within three days.", imageLabel: "site survey" },
      { number: "02", title: "Concept & quote", description: "A clear scope, fixed price range and a recommended team — broken down trade by trade.", imageLabel: "concept boards" },
      { number: "03", title: "Drawings & permits", description: "Plans, elevations, materials. We file and track all permits with the local authority.", imageLabel: "drawings" },
      { number: "04", title: "Demolition & rough-in", description: "Careful protection of stairs and neighbours. Daily clean-up. Photo report twice a week.", imageLabel: "rough-in" },
      { number: "05", title: "Finish & install", description: "Cabinetry, tile, paint, lighting — installed by craftsmen we've worked with for years.", imageLabel: "finishing" },
      { number: "06", title: "Walkthrough & 5-year care", description: "Punch list, handover binder, 5-year service plan. We answer the phone after the keys turn.", imageLabel: "handover" },
    ],
    construction: [
      { number: "01", title: "Site survey & feasibility", description: "Soil, access and BR18 envelope analysed on site. Written feasibility note within a week.", imageLabel: "site survey" },
      { number: "02", title: "Design & permits", description: "Architectural drawings, structural calcs, full kommune submission tracked through approval.", imageLabel: "drawings" },
      { number: "03", title: "Foundation & structure", description: "Excavation, concrete or screw piles, frame raised by our in-house carpentry team.", imageLabel: "structure" },
      { number: "04", title: "Envelope & services", description: "Insulation, cladding, roof, plumbing and electrical first-fix. Watertight before winter.", imageLabel: "envelope" },
      { number: "05", title: "Interior & finish", description: "Joinery, floors, kitchen, bathrooms — same crew as renovation projects, same standard.", imageLabel: "finishing" },
      { number: "06", title: "Handover & warranty", description: "AB18 takeover meeting, full documentation binder, 5-year workmanship warranty.", imageLabel: "handover" },
    ],
    landscaping: [
      { number: "01", title: "Site visit & soil check", description: "We walk the plot, photograph existing planting, take soil samples where useful.", imageLabel: "site survey" },
      { number: "02", title: "Concept & planting plan", description: "Mood drawing, planting schedule and a maintenance year-plan. Quote tied to each.", imageLabel: "planting plan" },
      { number: "03", title: "Clearing & ground works", description: "Removal of unwanted growth, soil improvements, drainage corrections.", imageLabel: "clearing" },
      { number: "04", title: "Hardscape & paths", description: "Paving, decking, edging, retaining structures — set before any planting starts.", imageLabel: "hardscape" },
      { number: "05", title: "Planting & lighting", description: "Trees, hedges, perennials installed in the right season; night-lighting tuned on site.", imageLabel: "planting" },
      { number: "06", title: "First-year aftercare", description: "Watering plan, pruning visits, replanting guarantee on perennials for the first season.", imageLabel: "aftercare" },
    ],
    terraces: [
      { number: "01", title: "Site visit & measure", description: "Surface levelling and drainage path established on site, options sketched on the spot.", imageLabel: "site survey" },
      { number: "02", title: "Design & materials", description: "Thermowood, composite or stone — material samples brought to you, fixed quote within a week.", imageLabel: "samples" },
      { number: "03", title: "Foundation & frame", description: "Adjustable pedestals or concrete pads, joist frame in pressure-treated or oak.", imageLabel: "foundation" },
      { number: "04", title: "Decking & stone", description: "Boards or slabs laid with hidden fixings, expansion gaps respected, edges mitred clean.", imageLabel: "decking" },
      { number: "05", title: "Fixtures & extras", description: "Pergola, outdoor kitchen, lighting, planter boxes — installed and commissioned together.", imageLabel: "fixtures" },
      { number: "06", title: "Care plan & handover", description: "Cleaning kit, annual oiling reminder, 5-year warranty on structure and fixings.", imageLabel: "handover" },
    ],
  };

  // Services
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
      process: PROCESS_BY_SLUG[s.slug] ?? [],
    };
    if (existing.totalDocs > 0) {
      await payload.update({ collection: "services", id: existing.docs[0].id, data, locale: "da" });
      await payload.update({ collection: "services", id: existing.docs[0].id, data, locale: "en" });
      log.push(`= service ${s.slug}`);
    } else {
      const created = await payload.create({ collection: "services", data, locale: "da" });
      await payload.update({ collection: "services", id: created.id, data, locale: "en" });
      log.push(`+ service ${s.slug}`);
    }
  }

  // Cases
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
      await payload.update({ collection: "cases", id: existing.docs[0].id, data, locale: "da" });
      await payload.update({ collection: "cases", id: existing.docs[0].id, data, locale: "en" });
      log.push(`= case ${c.slug}`);
    } else {
      const created = await payload.create({ collection: "cases", data, locale: "da" });
      await payload.update({ collection: "cases", id: created.id, data, locale: "en" });
      log.push(`+ case ${c.slug}`);
    }
  }

  // SiteSettings
  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      companyName: "Grønt Land DK",
      phone: "+45 91 70 01 03",
      emergencyPhone: "+45 91 70 01 00",
      emergencyHours: "Døgnet rundt for igangværende projekter",
      email: "grontlanddk@gmail.com",
      cvr: "12345678",
      authorizations: [
        { label: "Aut. byggeentreprise", number: "BR-00000" },
      ],
      memberships: [],
      social: {
        instagram: "https://instagram.com/grontlanddk",
        tiktok: "",
        linkedin: "",
        facebook: "",
      },
      map: { latitude: 55.6761, longitude: 12.5683, zoom: 11 },
    },
  });
  log.push("= site-settings");

  // Header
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
  log.push("= header");

  // Footer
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
  log.push("= footer");

  // HomePage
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
  log.push("= home-page");

  // CalculatorConfig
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
  log.push("= calculator-config");

  // -------- Warranty --------
  await payload.updateGlobal({
    slug: "warranty",
    data: {
      headline: "5-year workmanship warranty",
      summary:
        "Every project ships with a written warranty exceeding the Danish AB18 standard. It covers the workmanship — from foundation to finish — for the full guarantee period.",
      lengthYears: 5,
      covered: [
        { title: "Structural carpentry and joinery", description: "Frames, beams, fitted cabinetry — any failure in our installation work is corrected at our cost." },
        { title: "Tile, stone and floor laying", description: "Cracking, lifting or improper joints in any surface we installed." },
        { title: "Painting and finishing", description: "Peeling, blistering or visible defects in finishes we applied." },
        { title: "Subcontracted trades we coordinated", description: "Plumbing, electrical and HVAC issues caused by trades we hired stay our responsibility." },
      ],
      notCovered: [
        { title: "Normal wear and tear", description: "Scuffs, fading and material aging from everyday use." },
        { title: "Damage from misuse", description: "Impact damage, chemical spills, water damage from negligence." },
        { title: "Acts of nature", description: "Storm, flood, fire, ground movement or other force majeure events." },
        { title: "Modifications by others", description: "Work done by third parties on top of our installation voids the relevant warranty." },
      ],
    },
  });
  log.push("= warranty");

  // -------- Author --------
  const existingAuthor = await payload.find({
    collection: "authors",
    where: { name: { equals: "Grønt Land DK Team" } },
    limit: 1,
  });
  let authorId: string | number;
  if (existingAuthor.totalDocs === 0) {
    const a = await payload.create({
      collection: "authors",
      data: { name: "Grønt Land DK Team", role: "Studio", bio: "Renovation, construction and landscape, Copenhagen." },
    });
    authorId = a.id;
    log.push("+ author Grønt Land DK Team");
  } else {
    authorId = existingAuthor.docs[0].id;
    log.push("= author Grønt Land DK Team");
  }

  // -------- Tags --------
  const tagSeeds = [
    { slug: "guides", name: "Guides" },
    { slug: "inspiration", name: "Inspiration" },
    { slug: "behind-the-scenes", name: "Behind the scenes" },
  ];
  const tagIds: Record<string, string | number> = {};
  for (const tag of tagSeeds) {
    const existing = await payload.find({
      collection: "tags",
      where: { slug: { equals: tag.slug } },
      limit: 1,
    });
    if (existing.totalDocs === 0) {
      const t = await payload.create({
        collection: "tags",
        data: { slug: tag.slug, name: tag.name },
        locale: "da",
      });
      await payload.update({
        collection: "tags",
        id: t.id,
        data: { name: tag.name },
        locale: "en",
      });
      tagIds[tag.slug] = t.id;
      log.push(`+ tag ${tag.slug}`);
    } else {
      tagIds[tag.slug] = existing.docs[0].id;
      log.push(`= tag ${tag.slug}`);
    }
  }

  // -------- Posts --------
  const postSeeds = [
    {
      slug: "choosing-the-right-terrace-material",
      title: "How to choose the right terrace material",
      excerpt:
        "Thermowood, composite or stone — how we decide on a typical Copenhagen project.",
      tags: ["guides", "inspiration"],
      publishedAt: "2026-04-12T09:00:00Z",
      body: `A terrace is the room that lives outside. The right material decides whether it ages into the garden or whether it becomes a maintenance task. Here is how we think about it on a typical project around Copenhagen.

## Thermowood

Thermally modified pine and ash are our default. The colour starts warm and silvers into a soft grey over two seasons. Maintenance is light — a yearly oiling keeps the colour, or leave it to grey.

## Composite

For roof terraces and shaded courtyards we recommend composite. It does not warp, it does not splinter, and the surface drains. We avoid the cheaper grades — the cellulose-heavy ones fade visibly within three years.

## Granite or clinker

Stone is the long answer. A correctly laid stone terrace will outlive the building. We use Bornholm granite where we can, with permeable joints so rain reaches the ground beneath.

## The questions to ask

Before choosing, work through these:

- How much sun does the surface get?
- Is rainwater going to pool?
- Are there roots underneath that will move?
- How long do you plan to live with this?

The last one matters most. Composite makes sense for a ten-year horizon. Stone makes sense for forty.`,
    },
    {
      slug: "six-steps-of-a-renovation",
      title: "The six steps of a renovation",
      excerpt:
        "From the first phone call to the keys — exactly what happens on a Grønt Land DK project.",
      tags: ["guides", "behind-the-scenes"],
      publishedAt: "2026-03-04T09:00:00Z",
      body: `Renovating a Copenhagen flat or house is the same process every time, even if the materials differ. We document it here so you know what to expect from your first phone call.

## 1. Site visit

We come to your home for an hour. Measure, listen, photograph. You receive a written summary within three days.

## 2. Concept and quote

A clear scope, fixed price range and a recommended team — broken down trade by trade. Nothing in fine print.

## 3. Drawings and permits

Plans, elevations, materials. We file and track all permits with the local authority. This is where the slow work happens and where most projects either save or lose two months.

## 4. Demolition and rough-in

Careful protection of stairs and neighbours. Daily clean-up. Photo report twice a week, on the same WhatsApp thread.

## 5. Finish and install

Cabinetry, tile, paint, lighting — installed by craftsmen we have worked with for years. Site stays clean.

## 6. Walkthrough and 5-year care

Punch list, handover binder, 5-year service plan. We answer the phone after the keys turn.`,
    },
    {
      slug: "five-plants-that-read-year-round",
      title: "Five plants that read year-round",
      excerpt:
        "A garden that looks alive in February is a garden you will use. Five plants we keep in almost every project.",
      tags: ["inspiration"],
      publishedAt: "2026-02-08T09:00:00Z",
      body: `A garden that looks alive in February is a garden you will use. Here are five plants we keep in almost every Copenhagen project.

## Hornbeam (Carpinus betulus)

The northern alternative to beech. Holds its dry leaves through winter, so a hedge stays solid even in January. Tolerates pruning beautifully.

## Box (Buxus sempervirens)

For low evergreen structure. Choose Suffruticosa for tight hedges, or the Korean variety if you have had box blight nearby.

## Yew (Taxus baccata)

Dark, calm, formal. Recovers from hard pruning unlike most conifers.

## Hellebore (Helleborus orientalis)

Flowers in February when nothing else does. Plant in groups of seven for visual weight.

## Birch (Betula utilis var. jacquemontii)

For the white winter trunk. Group three together and you will find yourself looking out the window in January.`,
    },
  ];

  for (const p of postSeeds) {
    const existing = await payload.find({
      collection: "posts",
      where: { slug: { equals: p.slug } },
      limit: 1,
      // include drafts so we update them even if unpublished
      draft: true,
    });
    const data = {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      body: buildDoc(p.body),
      author: authorId,
      tags: p.tags.map((s) => tagIds[s]).filter(Boolean),
      publishedAt: p.publishedAt,
      _status: "published" as const,
    };
    if (existing.totalDocs > 0) {
      await payload.update({
        collection: "posts",
        id: existing.docs[0].id,
        data,
        locale: "da",
      });
      await payload.update({
        collection: "posts",
        id: existing.docs[0].id,
        data,
        locale: "en",
      });
      log.push(`= post ${p.slug}`);
    } else {
      const created = await payload.create({
        collection: "posts",
        data,
        locale: "da",
      });
      await payload.update({
        collection: "posts",
        id: created.id,
        data,
        locale: "en",
      });
      log.push(`+ post ${p.slug}`);
    }
  }

  // -------- Generic CMS pages --------
  const pageSeeds = [
    {
      slug: "danish-building-rules",
      title: "Danish building rules — BR18, AB18 and energy ratings",
      summary:
        "A quick orientation to the three Danish frameworks that govern a Copenhagen renovation or build: BR18 (technical), AB18 (contractual) and the energy-rating system. Written for owners who don't read regulation for a living.",
      body: `Most Copenhagen renovations and new builds intersect three Danish frameworks at once: BR18 (the technical building regulation), AB18 (the standard contract terms between client and contractor) and the energy-rating system (the A–G classification on every dwelling). Knowing which is which lets you read a quote without surprises later.

## BR18 — Bygningsreglementet 2018

BR18 is the current Danish building regulation. It sets the minimum technical standard for everything from insulation thickness to fire escape, accessibility, ventilation, indoor climate and energy performance. It applies whenever you build new, extend, or change the use of a building.

What it means for a renovation:

- Window replacements have to meet U-value targets.
- Bathroom and kitchen drainage must follow the current ventilation rules.
- Any change that touches the building envelope likely needs a permit (byggetilladelse) from the kommune.

We handle the kommune correspondence in-house — drawings, calculations and follow-up — so you don't end up reading 200 pages of regulation yourself.

## AB18 — the standard contract

AB18 is the Danish standard set of contract terms between client and contractor. It is not a law; it's a template both parties agree to use. It defines payment schedule, change-order rules, defect liability, warranty periods, conflict resolution and force majeure.

Most quotes from us reference "AB18 modified" — meaning we use AB18 as the base, but our 5-year workmanship warranty exceeds the AB18 minimum (which is generally 5 years on workmanship but with narrower scope). The result is more cover for you, not less.

## Energy ratings (Energimærke)

Every Danish dwelling has an energy rating on the A–G scale, updated every 10 years or after a major renovation. A renovation that significantly changes the building envelope triggers a re-rating.

Improving the rating typically requires:

- Better envelope insulation (especially walls and roof).
- Modern windows (typically triple-glazed).
- Heat-pump or district-heating connection instead of oil/gas boilers.
- Mechanical ventilation with heat recovery for sealed envelopes.

A jump from D to B during a full renovation is realistic; A is usually reserved for new builds or deep retrofits.

## Permits — what we file for you

For most projects we file:

- Byggetilladelse (building permit) when the envelope, structure or layout changes.
- Anmeldelse (notification) for smaller works.
- Asbestos / lead disclosure when applicable.
- Updated BBR (building registry) entry after handover.

Permits take 6–10 weeks in Copenhagen kommune on average. We start them as soon as drawings are agreed so they don't block the build.

## Where to read more

Bygningsreglementet 2018: bygningsreglementet.dk

AB18 full text: voldgift.dk

Energy ratings: sparenergi.dk

If you're unsure which rules apply to your project, send us a description and we'll write back with a feasibility note in plain language.`,
    },
  ];

  for (const p of pageSeeds) {
    const existing = await payload.find({
      collection: "pages",
      where: { slug: { equals: p.slug } },
      limit: 1,
      draft: true,
    });
    const data = {
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      body: buildDoc(p.body),
      _status: "published" as const,
    };
    if (existing.totalDocs > 0) {
      await payload.update({ collection: "pages", id: existing.docs[0].id, data, locale: "da" });
      await payload.update({ collection: "pages", id: existing.docs[0].id, data, locale: "en" });
      log.push(`= page ${p.slug}`);
    } else {
      const created = await payload.create({ collection: "pages", data, locale: "da" });
      await payload.update({ collection: "pages", id: created.id, data, locale: "en" });
      log.push(`+ page ${p.slug}`);
    }
  }

  return NextResponse.json({ ok: true, log });
}
