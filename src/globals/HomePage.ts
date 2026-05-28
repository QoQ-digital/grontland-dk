import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  admin: { group: "Pages" },
  access: { read: publicRead, update: canEditContent },
  fields: [
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text", localized: true },
        { name: "headlineHtml", type: "textarea", localized: true, admin: { description: "Headline; you may include <em>...</em>." } },
        { name: "subhead", type: "textarea", localized: true },
        { name: "image", type: "upload", relationTo: "media" },
        {
          name: "video",
          type: "upload",
          relationTo: "media",
          admin: {
            description:
              "Optional .mp4/.webm shown in the hero with muted autoplay loop. Image above is used as the poster.",
          },
        },
        {
          name: "stats",
          type: "array",
          fields: [
            { name: "number", type: "text", required: true },
            { name: "label", type: "text", localized: true, required: true },
          ],
        },
      ],
    },
    {
      name: "currentJob",
      type: "group",
      admin: { description: "The \"on site now\" overlay shown on the hero." },
      fields: [
        { name: "label", type: "text", localized: true, defaultValue: "On site now" },
        { name: "description", type: "textarea", localized: true },
        { name: "progress", type: "number", min: 0, max: 100, defaultValue: 0 },
      ],
    },
    {
      name: "servicesIntro",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text", localized: true },
        { name: "headlineHtml", type: "textarea", localized: true },
      ],
    },
    {
      name: "beforeAfter",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text", localized: true },
        { name: "headlineHtml", type: "textarea", localized: true },
        { name: "subhead", type: "textarea", localized: true },
        { name: "featuredCases", type: "relationship", relationTo: "cases", hasMany: true },
      ],
    },
    {
      name: "quoteCta",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text", localized: true },
        { name: "headlineHtml", type: "textarea", localized: true },
        { name: "body", type: "textarea", localized: true },
        {
          name: "bullets",
          type: "array",
          fields: [{ name: "text", type: "text", localized: true, required: true }],
        },
      ],
    },
  ],
};
