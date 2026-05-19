import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const REVIEW_KINDS = ["private", "business", "contractor"] as const;

export const Reviews: CollectionConfig = {
  slug: "reviews",
  admin: {
    useAsTitle: "author",
    defaultColumns: ["author", "kind", "featured", "createdAt"],
    group: "Content",
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "author", type: "text", required: true },
    { name: "role", type: "text", localized: true },
    {
      name: "kind",
      type: "select",
      required: true,
      defaultValue: "private",
      options: REVIEW_KINDS.map((k) => ({ label: k, value: k })),
    },
    { name: "companyName", type: "text", admin: { description: "For contractor reviews." } },
    { name: "companyUrl", type: "text" },
    { name: "photo", type: "upload", relationTo: "media" },
    { name: "text", type: "textarea", localized: true, required: true },
    { name: "relatedCase", type: "relationship", relationTo: "cases" },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
  ],
};
