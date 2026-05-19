import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";
import { slugField } from "../fields/slug.ts";

export const Tags: CollectionConfig = {
  slug: "tags",
  admin: { useAsTitle: "name", group: "Content" },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    slugField("name"),
  ],
};
