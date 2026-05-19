import type { CollectionConfig } from "payload";
import { canEditContent, publishedOrAuthenticated } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";
import { slugField } from "../fields/slug.ts";

const stripText = (node: unknown): string => {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; children?: unknown[] };
  if (typeof n.text === "string") return n.text;
  if (Array.isArray(n.children)) return n.children.map(stripText).join(" ");
  return "";
};

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedAt", "author", "_status"],
    group: "Content",
  },
  versions: { drafts: true },
  access: {
    read: publishedOrAuthenticated,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const text = stripText(data?.body);
        const words = text.trim().split(/\s+/).filter(Boolean).length;
        data.readingTime = Math.max(1, Math.round(words / 200));
        return data;
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField("title"),
    { name: "excerpt", type: "textarea", localized: true },
    { name: "cover", type: "upload", relationTo: "media" },
    { name: "author", type: "relationship", relationTo: "authors" },
    { name: "tags", type: "relationship", relationTo: "tags", hasMany: true },
    {
      name: "publishedAt",
      type: "date",
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    {
      name: "readingTime",
      type: "number",
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Estimated minutes, computed on save.",
      },
    },
    { name: "body", type: "richText", localized: true, required: true },
    seoFields,
  ],
};
