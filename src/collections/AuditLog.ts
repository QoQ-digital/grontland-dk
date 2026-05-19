import type { CollectionConfig } from "payload";
import { isOwner } from "../access/index.ts";

export const AuditLog: CollectionConfig = {
  slug: "audit-log",
  admin: {
    useAsTitle: "action",
    defaultColumns: ["createdAt", "action", "collection", "documentId", "user"],
    group: "Admin",
  },
  access: {
    read: isOwner,
    create: () => false,
    update: () => false,
    delete: isOwner,
  },
  fields: [
    { name: "action", type: "text", required: true },
    { name: "collection", type: "text" },
    { name: "documentId", type: "text" },
    { name: "user", type: "relationship", relationTo: "users" },
    { name: "before", type: "json" },
    { name: "after", type: "json" },
    { name: "note", type: "text" },
  ],
};
