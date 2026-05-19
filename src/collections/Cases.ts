import type { CollectionConfig } from "payload";
import { canEditContent, publishedOrAuthenticated } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";
import { slugField } from "../fields/slug.ts";
import { SERVICE_CATEGORIES } from "./Services.ts";

export const PROJECT_TYPES = ["apartment", "house", "commercial", "garden"] as const;

export const Cases: CollectionConfig = {
  slug: "cases",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "projectType", "year", "featured", "_status"],
    group: "Content",
  },
  versions: { drafts: true },
  access: {
    read: publishedOrAuthenticated,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField("title"),
    {
      name: "category",
      type: "select",
      required: true,
      options: SERVICE_CATEGORIES.map((c) => ({ label: c, value: c })),
    },
    {
      name: "projectType",
      type: "select",
      required: true,
      options: PROJECT_TYPES.map((p) => ({ label: p, value: p })),
    },
    { name: "location", type: "text", required: true, localized: true },
    { name: "year", type: "text", required: true },
    { name: "area", type: "text", required: true },
    {
      name: "tone",
      type: "select",
      defaultValue: "leaf",
      options: [
        { label: "Leaf (green)", value: "leaf" },
        { label: "Sand (warm)", value: "sand" },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Surface on the homepage Before/After section." },
    },
    {
      name: "cover",
      type: "upload",
      relationTo: "media",
      admin: { description: "Card and hero image." },
    },
    { name: "intro", type: "textarea", required: true, localized: true },
    { name: "brief", type: "richText", localized: true },
    { name: "approach", type: "richText", localized: true },
    { name: "result", type: "richText", localized: true },
    {
      name: "facts",
      type: "array",
      labels: { singular: "Fact", plural: "Facts" },
      fields: [
        { name: "key", type: "text", localized: true, required: true },
        { name: "value", type: "text", localized: true, required: true },
      ],
    },
    {
      name: "beforeAfter",
      type: "array",
      labels: { singular: "Before/After pair", plural: "Before/After pairs" },
      fields: [
        { name: "before", type: "upload", relationTo: "media", required: true },
        { name: "after", type: "upload", relationTo: "media", required: true },
        { name: "caption", type: "text", localized: true },
      ],
    },
    {
      name: "gallery",
      type: "array",
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
    },
    { name: "quote", type: "textarea", localized: true },
    { name: "quoteBy", type: "text", localized: true },
    {
      name: "relatedServices",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
    },
    seoFields,
  ],
};
