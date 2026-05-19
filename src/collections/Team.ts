import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const Team: CollectionConfig = {
  slug: "team",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "role", "order"],
    group: "Content",
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", localized: true, required: true },
    { name: "bio", type: "textarea", localized: true },
    { name: "photo", type: "upload", relationTo: "media" },
    {
      name: "certificates",
      type: "relationship",
      relationTo: "certificates",
      hasMany: true,
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar" },
    },
  ],
};
