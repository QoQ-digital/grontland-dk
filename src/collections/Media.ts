import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "../access/index.ts";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { useAsTitle: "filename", group: "Content" },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: ({ req }) => req.user?.role === "owner",
  },
  upload: {
    mimeTypes: ["image/*", "video/mp4", "video/webm", "application/pdf"],
    imageSizes: [
      { name: "thumbnail", width: 400, height: 300, fit: "cover" },
      { name: "card", width: 768 },
      { name: "feature", width: 1280 },
      { name: "og", width: 1200, height: 630, fit: "cover" },
    ],
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      localized: true,
      required: true,
      admin: { description: "Describe what's visible. Used by screen readers and SEO." },
    },
    { name: "caption", type: "text", localized: true },
    { name: "credit", type: "text", admin: { description: "Photographer or source attribution." } },
  ],
};
