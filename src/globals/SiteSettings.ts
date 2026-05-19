import type { GlobalConfig } from "payload";
import { canEditContent, isOwner, publicRead } from "../access/index.ts";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  admin: { group: "Settings" },
  access: { read: publicRead, update: isOwner },
  fields: [
    { name: "companyName", type: "text", required: true, defaultValue: "Grønt Land DK" },
    { name: "phone", type: "text" },
    { name: "email", type: "email" },
    { name: "address", type: "textarea", localized: true },
    {
      name: "hours",
      type: "array",
      labels: { singular: "Schedule line", plural: "Hours" },
      fields: [
        { name: "label", type: "text", localized: true, required: true },
        { name: "value", type: "text", localized: true, required: true },
      ],
    },
    {
      name: "social",
      type: "group",
      fields: [
        { name: "instagram", type: "text" },
        { name: "tiktok", type: "text" },
        { name: "linkedin", type: "text" },
        { name: "facebook", type: "text" },
      ],
    },
    {
      name: "map",
      type: "group",
      fields: [
        { name: "latitude", type: "number" },
        { name: "longitude", type: "number" },
        { name: "zoom", type: "number", defaultValue: 11 },
      ],
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "defaultTitle", type: "text", localized: true },
        { name: "defaultDescription", type: "textarea", localized: true },
        { name: "defaultOgImage", type: "upload", relationTo: "media" },
      ],
    },
  ],
};
