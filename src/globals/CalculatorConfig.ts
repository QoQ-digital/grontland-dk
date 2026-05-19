import type { GlobalConfig } from "payload";
import { canEditContent, isOwner, publicRead } from "../access/index.ts";

const rateRow = (label: string) => ({
  name: label,
  type: "group" as const,
  fields: [
    { name: "min", type: "number" as const, required: true },
    { name: "max", type: "number" as const, required: true },
  ],
});

export const CalculatorConfig: GlobalConfig = {
  slug: "calculator-config",
  admin: { group: "Settings" },
  access: { read: publicRead, update: isOwner },
  fields: [
    {
      name: "disclaimer",
      type: "textarea",
      localized: true,
      defaultValue: "Indicative price, excl. VAT. Final quote after site visit.",
    },
    {
      name: "renovation",
      type: "group",
      label: "Renovation — DKK per m²",
      fields: [
        {
          name: "apartment",
          type: "group",
          fields: [rateRow("cosmetic"), rateRow("standard"), rateRow("premium")],
        },
        {
          name: "house",
          type: "group",
          fields: [rateRow("cosmetic"), rateRow("standard"), rateRow("premium")],
        },
        {
          name: "commercial",
          type: "group",
          fields: [rateRow("cosmetic"), rateRow("standard"), rateRow("premium")],
        },
      ],
    },
    {
      name: "construction",
      type: "group",
      label: "Construction — DKK per m²",
      fields: [
        rateRow("extension"),
        rateRow("newBuild"),
        rateRow("summerCottage"),
        rateRow("workshop"),
      ],
    },
    {
      name: "landscaping",
      type: "group",
      label: "Landscaping — DKK per m²",
      fields: [
        rateRow("lawnAndPlanting"),
        rateRow("paving"),
        rateRow("drainage"),
        rateRow("fullDesign"),
      ],
    },
    {
      name: "terraces",
      type: "group",
      label: "Terraces / outdoor",
      fields: [
        rateRow("deckThermowood"),
        rateRow("deckComposite"),
        rateRow("terraceStone"),
        rateRow("pergola"),
        rateRow("outdoorKitchen"),
      ],
    },
    {
      name: "modifiers",
      type: "group",
      fields: [
        {
          name: "storey",
          type: "group",
          fields: [
            { name: "one", type: "number", defaultValue: 1.0 },
            { name: "two", type: "number", defaultValue: 1.05 },
            { name: "threePlus", type: "number", defaultValue: 1.15 },
          ],
        },
        {
          name: "urgency",
          type: "group",
          fields: [
            { name: "asap", type: "number", defaultValue: 1.0 },
            { name: "oneToThreeMonths", type: "number", defaultValue: 1.05 },
            { name: "later", type: "number", defaultValue: 1.0 },
          ],
        },
      ],
    },
    {
      name: "roundingDkk",
      type: "number",
      defaultValue: 5000,
      admin: { description: "Round final min/max to the nearest N DKK." },
    },
    {
      name: "rangeNote",
      type: "textarea",
      localized: true,
      defaultValue:
        "Final quote may differ after site visit, typically within 15% of this range.",
    },
  ],
};
