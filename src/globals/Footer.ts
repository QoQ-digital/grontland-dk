import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const Footer: GlobalConfig = {
  slug: "footer",
  admin: { group: "Settings" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    {
      name: "columns",
      type: "array",
      labels: { singular: "Column", plural: "Columns" },
      fields: [
        { name: "heading", type: "text", localized: true, required: true },
        {
          name: "links",
          type: "array",
          fields: [
            { name: "label", type: "text", localized: true, required: true },
            { name: "href", type: "text", required: true },
          ],
        },
      ],
    },
    { name: "copyright", type: "text", localized: true },
  ],
};
