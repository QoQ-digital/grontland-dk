import type { CollectionConfig } from "payload";
import { canEditContent, publishedOrAuthenticated } from "../access/index.ts";
import { seoFields } from "../fields/seo.ts";
import { slugField } from "../fields/slug.ts";

/**
 * Generic CMS pages. Used for everything that's "just content":
 * regulatory overviews (BR18, AB18, energy ratings), Privacy
 * Policy, Cookies Policy, About sub-pages, etc.
 *
 * Public URL: /{locale}/pages/{slug}. Drafts work via Payload's
 * version system; only published pages are visible to anonymous
 * visitors.
 */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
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
      name: "summary",
      type: "textarea",
      localized: true,
      admin: { description: "Optional lead paragraph rendered under the title." },
    },
    {
      name: "body",
      type: "richText",
      localized: true,
      required: true,
    },
    seoFields,
  ],
};
