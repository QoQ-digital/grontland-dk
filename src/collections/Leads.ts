import type { CollectionConfig } from "payload";
import { fieldOwnerOrSales, isOwnerOrSales } from "../access/index.ts";

export const LEAD_SOURCES = [
  "quote",
  "service",
  "contractors",
  "contact",
  "calculator",
] as const;

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "quoted",
  "won",
  "lost",
] as const;

const maskPhone = (v?: string | null) => {
  if (!v) return v;
  if (v.length < 4) return "***";
  return v.slice(0, -3).replace(/[0-9]/g, "*") + v.slice(-3);
};

const maskEmail = (v?: string | null) => {
  if (!v) return v;
  const [name, domain] = v.split("@");
  if (!domain) return "***";
  return name.slice(0, 1) + "***@" + domain;
};

export const Leads: CollectionConfig = {
  slug: "leads",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["createdAt", "source", "name", "phone", "status", "serviceInterest"],
    group: "Sales",
  },
  access: {
    create: () => true,
    read: ({ req }) => {
      const role = req.user?.role;
      if (!role) return false;
      if (role === "owner" || role === "sales") return true;
      if (role === "viewer" || role === "editor" || role === "translator") return true;
      return false;
    },
    update: isOwnerOrSales,
    delete: ({ req }) => req.user?.role === "owner",
  },
  hooks: {
    afterRead: [
      ({ doc, req }) => {
        const role = req.user?.role;
        if (role === "owner" || role === "sales") return doc;
        return {
          ...doc,
          phone: maskPhone(doc.phone),
          email: maskEmail(doc.email),
          message: role === "viewer" ? "***" : doc.message,
        };
      },
    ],
  },
  fields: [
    {
      name: "source",
      type: "select",
      required: true,
      options: LEAD_SOURCES.map((s) => ({ label: s, value: s })),
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: LEAD_STATUSES.map((s) => ({ label: s, value: s })),
      access: { update: fieldOwnerOrSales },
    },
    { name: "name", type: "text", required: true },
    { name: "phone", type: "text" },
    { name: "email", type: "email" },
    {
      name: "serviceInterest",
      type: "text",
      admin: { description: "Pre-filled service slug if the form was on a service page." },
    },
    { name: "message", type: "textarea" },
    {
      name: "payload",
      type: "json",
      admin: { description: "Form-specific extra data (e.g. calculator answers)." },
    },
    { name: "userAgent", type: "text", admin: { readOnly: true } },
    { name: "referrer", type: "text", admin: { readOnly: true } },
    { name: "locale", type: "text", admin: { readOnly: true } },
    {
      name: "consent",
      type: "group",
      fields: [
        { name: "privacyAccepted", type: "checkbox", defaultValue: false },
        { name: "marketingAccepted", type: "checkbox", defaultValue: false },
        { name: "policyVersion", type: "text" },
        { name: "acceptedAt", type: "date" },
      ],
    },
    {
      name: "notes",
      type: "array",
      access: { read: fieldOwnerOrSales, update: fieldOwnerOrSales, create: fieldOwnerOrSales },
      fields: [
        { name: "at", type: "date", required: true, defaultValue: () => new Date().toISOString() },
        { name: "by", type: "relationship", relationTo: "users" },
        { name: "text", type: "textarea", required: true },
      ],
    },
    {
      name: "anonymizedAt",
      type: "date",
      admin: { position: "sidebar", description: "Set on GDPR anonymization." },
    },
  ],
};
