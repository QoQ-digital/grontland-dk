import type { Field } from "payload";

export const seoFields: Field = {
  name: "seo",
  type: "group",
  label: "SEO",
  admin: { position: "sidebar" },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      admin: { description: "Overrides the auto-generated <title>. Keep under 60 chars." },
    },
    {
      name: "description",
      type: "textarea",
      localized: true,
      admin: { description: "Meta description, 140-160 chars." },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: { description: "Open Graph / Twitter card image (1200x630)." },
    },
    {
      name: "canonical",
      type: "text",
      admin: { description: "Optional override for the canonical URL." },
    },
    {
      name: "noindex",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Hide from search engines." },
    },
  ],
};
