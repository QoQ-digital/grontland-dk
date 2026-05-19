import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grontland.dk"),
  title: {
    default: "Grønt Land DK — Renovation, construction and landscape, rooted in Copenhagen",
    template: "%s · Grønt Land DK",
  },
  description:
    "Grønt Land DK is a Copenhagen studio for renovation, construction and landscape — patient Scandinavian craft delivered on time and on budget.",
  openGraph: {
    type: "website",
    siteName: "Grønt Land DK",
    locale: "en_DK",
  },
  alternates: {
    languages: {
      "en-DK": "/",
      "da-DK": "/da",
    },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
