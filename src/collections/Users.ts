import type { CollectionConfig } from "payload";

export const ROLES = ["owner", "editor", "translator", "sales", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "name", "role", "disabled"],
    group: "Admin",
  },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 10,
    lockTime: 15 * 60 * 1000,
  },
  access: {
    create: ({ req }) => req.user?.role === "owner",
    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "owner") return true;
      return { id: { equals: req.user.id } };
    },
    update: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "owner") return true;
      return { id: { equals: req.user.id } };
    },
    delete: ({ req }) => req.user?.role === "owner",
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "viewer",
      options: ROLES.map((r) => ({ label: r, value: r })),
      access: {
        update: ({ req }) => req.user?.role === "owner",
      },
    },
    {
      name: "disabled",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Soft-deactivate the account without deleting it." },
      access: {
        update: ({ req }) => req.user?.role === "owner",
      },
    },
  ],
};
