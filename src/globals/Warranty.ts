import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";

export const Warranty: GlobalConfig = {
  slug: "warranty",
  admin: { group: "Pages" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    {
      name: "headline",
      type: "text",
      localized: true,
      admin: { description: "Page title — e.g. \"5-year workmanship warranty\"" },
    },
    {
      name: "summary",
      type: "textarea",
      localized: true,
      admin: { description: "Two-sentence summary shown on /about as a teaser." },
    },
    {
      name: "lengthYears",
      type: "number",
      admin: { description: "Warranty length in years (5 by default)." },
      defaultValue: 5,
    },
    {
      name: "covered",
      type: "array",
      labels: { singular: "Covered item", plural: "What is covered" },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    {
      name: "notCovered",
      type: "array",
      labels: { singular: "Excluded item", plural: "What is not covered" },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    {
      name: "body",
      type: "richText",
      localized: true,
      admin: { description: "Full warranty terms (the legal long form). Rendered below the lists." },
    },
    seoFields,
  ],
};
