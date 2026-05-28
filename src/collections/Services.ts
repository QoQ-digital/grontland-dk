import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";
import { slugField } from "../fields/slug.ts";

export const SERVICE_CATEGORIES = [
  "renovation",
  "construction",
  "landscaping",
  "terraces",
] as const;

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "order"],
    group: "Content",
  },
  access: {
    read: publicRead,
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
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Lower comes first on /services index." },
    },
    {
      name: "number",
      type: "text",
      required: true,
      admin: { description: "Display number, e.g. \"01\". Used on the index tile." },
    },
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
      name: "hero",
      type: "upload",
      relationTo: "media",
      admin: { description: "Hero photo for the service detail page." },
    },
    {
      name: "heroLabel",
      type: "text",
      localized: true,
      admin: { description: "Used as placeholder label when no hero image is set." },
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
      localized: true,
      admin: { description: "Short description shown on the /services index card." },
    },
    {
      name: "intro",
      type: "textarea",
      localized: true,
      admin: { description: "Lead paragraph on the service detail hero." },
    },
    {
      name: "bullets",
      type: "array",
      labels: { singular: "Bullet", plural: "Bullets" },
      fields: [{ name: "text", type: "text", localized: true, required: true }],
    },
    {
      name: "body",
      type: "richText",
      localized: true,
      admin: { description: "Main service description (\"how we approach it\")." },
    },
    {
      name: "advantages",
      type: "array",
      labels: { singular: "Advantage", plural: "Advantages" },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true },
      ],
    },
    {
      name: "process",
      type: "array",
      labels: { singular: "Process step", plural: "Process steps" },
      admin: {
        description:
          "Six-step delivery flow shown on the service detail page. Editable per service so renovation, construction, landscaping and terraces can each have their own.",
      },
      fields: [
        {
          name: "number",
          type: "text",
          required: true,
          admin: { description: "e.g. \"01\"" },
        },
        { name: "title", type: "text", localized: true, required: true },
        { name: "description", type: "textarea", localized: true, required: true },
        {
          name: "imageLabel",
          type: "text",
          localized: true,
          admin: { description: "Used as the placeholder caption when no image is uploaded." },
        },
      ],
    },
    {
      name: "faq",
      type: "array",
      labels: { singular: "Q/A", plural: "FAQ" },
      fields: [
        { name: "question", type: "text", localized: true, required: true },
        { name: "answer", type: "textarea", localized: true, required: true },
      ],
    },
    seoFields,
  ],
};
