import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const Header: GlobalConfig = {
  slug: "header",
  admin: { group: "Settings" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    {
      name: "items",
      type: "array",
      labels: { singular: "Menu item", plural: "Menu items" },
      fields: [
        { name: "label", type: "text", localized: true, required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    {
      name: "cta",
      type: "group",
      fields: [
        { name: "label", type: "text", localized: true },
        { name: "href", type: "text" },
      ],
    },
  ],
};
