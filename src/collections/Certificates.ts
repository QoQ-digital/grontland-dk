import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const Certificates: CollectionConfig = {
  slug: "certificates",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "issuer", "year"],
    group: "Content",
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    { name: "issuer", type: "text" },
    { name: "year", type: "text" },
    { name: "file", type: "upload", relationTo: "media", required: true },
  ],
};
