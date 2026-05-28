import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Users } from "./src/collections/Users.ts";
import { Media } from "./src/collections/Media.ts";
import { Services } from "./src/collections/Services.ts";
import { Cases } from "./src/collections/Cases.ts";
import { Posts } from "./src/collections/Posts.ts";
import { Authors } from "./src/collections/Authors.ts";
import { Tags } from "./src/collections/Tags.ts";
import { Reviews } from "./src/collections/Reviews.ts";
import { Team } from "./src/collections/Team.ts";
import { Certificates } from "./src/collections/Certificates.ts";
import { Leads } from "./src/collections/Leads.ts";
import { AuditLog } from "./src/collections/AuditLog.ts";
import { Pages } from "./src/collections/Pages.ts";

import { SiteSettings } from "./src/globals/SiteSettings.ts";
import { Header } from "./src/globals/Header.ts";
import { Footer } from "./src/globals/Footer.ts";
import { HomePage } from "./src/globals/HomePage.ts";
import { AboutPage } from "./src/globals/AboutPage.ts";
import { ForContractorsPage } from "./src/globals/ForContractorsPage.ts";
import { CalculatorConfig } from "./src/globals/CalculatorConfig.ts";
import { Warranty } from "./src/globals/Warranty.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  secret:
    process.env.PAYLOAD_SECRET ||
    "unsafe-dev-only-set-PAYLOAD_SECRET-in-env-local",
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " · Grønt Land DK",
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Cases,
    Posts,
    Authors,
    Tags,
    Reviews,
    Team,
    Certificates,
    Leads,
    AuditLog,
    Pages,
  ],
  globals: [
    SiteSettings,
    Header,
    Footer,
    HomePage,
    AboutPage,
    ForContractorsPage,
    CalculatorConfig,
    Warranty,
  ],
  editor: lexicalEditor({}),
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URI ||
        "postgres://grontland:grontland_dev@localhost:5433/grontland",
    },
  }),
  localization: {
    locales: [
      { label: "Dansk", code: "da" },
      { label: "English", code: "en" },
    ],
    defaultLocale: "da",
    fallback: true,
  },
  plugins: [
    s3Storage({
      collections: { media: { prefix: "media" } },
      bucket: process.env.S3_BUCKET || "grontland-media",
      config: {
        endpoint: process.env.S3_ENDPOINT || "http://localhost:9000",
        region: process.env.S3_REGION || "eu-central-1",
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || "grontland",
          secretAccessKey:
            process.env.S3_SECRET_ACCESS_KEY || "grontland_dev_minio",
        },
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== "false",
      },
    }),
  ],
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
});
