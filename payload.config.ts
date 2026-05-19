import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Users } from "./src/collections/Users";
import { Media } from "./src/collections/Media";
import { Services } from "./src/collections/Services";
import { Cases } from "./src/collections/Cases";
import { Posts } from "./src/collections/Posts";
import { Authors } from "./src/collections/Authors";
import { Tags } from "./src/collections/Tags";
import { Reviews } from "./src/collections/Reviews";
import { Team } from "./src/collections/Team";
import { Certificates } from "./src/collections/Certificates";
import { Leads } from "./src/collections/Leads";
import { AuditLog } from "./src/collections/AuditLog";

import { SiteSettings } from "./src/globals/SiteSettings";
import { Header } from "./src/globals/Header";
import { Footer } from "./src/globals/Footer";
import { HomePage } from "./src/globals/HomePage";
import { AboutPage } from "./src/globals/AboutPage";
import { ForContractorsPage } from "./src/globals/ForContractorsPage";
import { CalculatorConfig } from "./src/globals/CalculatorConfig";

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
  ],
  globals: [
    SiteSettings,
    Header,
    Footer,
    HomePage,
    AboutPage,
    ForContractorsPage,
    CalculatorConfig,
  ],
  editor: lexicalEditor({}),
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URI ||
        "postgres://grontland:grontland_dev@localhost:5432/grontland",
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
