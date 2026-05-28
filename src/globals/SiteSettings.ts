import type { GlobalConfig } from "payload";
import { canEditContent, isOwner, publicRead } from "../access/index.ts";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  admin: { group: "Settings" },
  access: { read: publicRead, update: isOwner },
  fields: [
    { name: "companyName", type: "text", required: true, defaultValue: "Grønt Land DK" },
    { name: "phone", type: "text" },
    {
      name: "emergencyPhone",
      type: "text",
      admin: { description: "Out-of-hours emergency line. Shown separately in the footer and on /contacts when set." },
    },
    {
      name: "emergencyHours",
      type: "text",
      localized: true,
      admin: { description: "When the emergency line is staffed. e.g. \"Døgnet rundt\" / \"24/7\"." },
    },
    { name: "email", type: "email" },
    {
      name: "cvr",
      type: "text",
      admin: { description: "Danish CVR number, shown in the footer." },
    },
    {
      name: "authorizations",
      type: "array",
      labels: { singular: "Authorization", plural: "Authorizations" },
      admin: { description: "Industry authorizations / licences shown in the footer." },
      fields: [
        { name: "label", type: "text", required: true, admin: { description: "e.g. \"Aut. byggeentreprise\"" } },
        { name: "number", type: "text", required: true, admin: { description: "e.g. \"ASBE-40116\"" } },
      ],
    },
    {
      name: "memberships",
      type: "array",
      labels: { singular: "Industry membership", plural: "Industry memberships" },
      admin: { description: "Trade-association logos rendered as a trust strip in the footer." },
      fields: [
        { name: "name", type: "text", required: true, admin: { description: "e.g. \"Dansk Byggeri\"" } },
        { name: "logo", type: "upload", relationTo: "media", required: true },
        { name: "url", type: "text", admin: { description: "Optional link to the association." } },
      ],
    },
    { name: "address", type: "textarea", localized: true },
    {
      name: "hours",
      type: "array",
      labels: { singular: "Schedule line", plural: "Hours" },
      fields: [
        { name: "label", type: "text", localized: true, required: true },
        { name: "value", type: "text", localized: true, required: true },
      ],
    },
    {
      name: "social",
      type: "group",
      fields: [
        { name: "instagram", type: "text" },
        { name: "tiktok", type: "text" },
        { name: "linkedin", type: "text" },
        { name: "facebook", type: "text" },
      ],
    },
    {
      name: "map",
      type: "group",
      fields: [
        { name: "latitude", type: "number" },
        { name: "longitude", type: "number" },
        { name: "zoom", type: "number", defaultValue: 11 },
      ],
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "defaultTitle", type: "text", localized: true },
        { name: "defaultDescription", type: "textarea", localized: true },
        { name: "defaultOgImage", type: "upload", relationTo: "media" },
      ],
    },
  ],
};
