import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";

export const AboutPage: GlobalConfig = {
  slug: "about-page",
  admin: { group: "Pages" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    { name: "headlineHtml", type: "textarea", localized: true },
    { name: "intro", type: "richText", localized: true },
    {
      name: "values",
      type: "array",
      labels: { singular: "Value", plural: "Values" },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    seoFields,
  ],
};
