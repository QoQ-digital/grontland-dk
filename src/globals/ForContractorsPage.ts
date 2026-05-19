import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";

export const ForContractorsPage: GlobalConfig = {
  slug: "for-contractors-page",
  admin: { group: "Pages" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    { name: "headlineHtml", type: "textarea", localized: true },
    { name: "intro", type: "richText", localized: true },
    {
      name: "scenarios",
      type: "array",
      labels: { singular: "Scenario", plural: "Cooperation scenarios" },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    seoFields,
  ],
};
