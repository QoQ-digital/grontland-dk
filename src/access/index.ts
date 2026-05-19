import type { Access, FieldAccess } from "payload";
import type { Role } from "../collections/Users.ts";

const has = (role: Role | undefined, allowed: Role[]) =>
  !!role && allowed.includes(role);

export const isAuthenticated: Access = ({ req }) => !!req.user;

export const isOwner: Access = ({ req }) => req.user?.role === "owner";

export const isOwnerOrEditor: Access = ({ req }) =>
  has(req.user?.role, ["owner", "editor"]);

export const isOwnerOrSales: Access = ({ req }) =>
  has(req.user?.role, ["owner", "sales"]);

export const canEditContent: Access = ({ req }) =>
  has(req.user?.role, ["owner", "editor", "translator"]);

export const publicRead: Access = () => true;

export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true;
  return { _status: { equals: "published" } };
};

export const fieldOwnerOnly: FieldAccess = ({ req }) =>
  req.user?.role === "owner";

export const fieldOwnerOrEditor: FieldAccess = ({ req }) =>
  has(req.user?.role, ["owner", "editor"]);

export const fieldOwnerOrSales: FieldAccess = ({ req }) =>
  has(req.user?.role, ["owner", "sales"]);

export const fieldLocaleWritableByTranslator: FieldAccess = ({ req }) => {
  const role = req.user?.role;
  if (!role) return false;
  if (role === "owner" || role === "editor") return true;
  if (role === "translator") return req.locale === "en";
  return false;
};
