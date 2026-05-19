import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "grontland.dk" },
      { protocol: "https", hostname: "**.grontland.dk" },
    ],
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
