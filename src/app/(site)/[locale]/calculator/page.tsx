import * as React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container, Eyebrow } from "@/components/atoms";
import CalculatorWizard from "@/components/calculator/CalculatorWizard";
import { getCalculatorConfig } from "@/lib/content";
import { WORK_TYPES, type WorkType } from "@/lib/calculator";

type Props = {
  params: Promise<{ locale: "da" | "en" }>;
  searchParams: Promise<{ type?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "calculator" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: `/${locale}/calculator`,
      languages: { da: "/da/calculator", en: "/en/calculator" },
    },
  };
}

export default async function CalculatorPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  const config = await getCalculatorConfig(locale);
  const t = await getTranslations({ locale, namespace: "calculator" });

  const initialType = WORK_TYPES.includes(sp.type as WorkType)
    ? (sp.type as WorkType)
    : undefined;

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{
          padding: "60px 40px 24px",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container>
          <Eyebrow num="↘">{t("title")}</Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 64,
              lineHeight: 1.1,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              margin: "16px 0 0",
              paddingBottom: "0.05em",
            }}
          >
            {t("title")}
          </h1>
          <p
            style={{
              marginTop: 20,
              maxWidth: 640,
              fontSize: 17,
              color: "var(--ink-body)",
              lineHeight: 1.5,
            }}
          >
            {t("subtitle")}
          </p>
        </Container>
      </section>

      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container>
          <CalculatorWizard config={config} initialType={initialType} />
        </Container>
      </section>
    </div>
  );
}
