import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { LocaleProvider } from "@/components/LocaleProvider";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LocaleProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
        </LocaleProvider>
      </body>
    </html>
  );
}
