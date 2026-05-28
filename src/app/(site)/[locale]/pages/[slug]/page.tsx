import * as React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/atoms";
import LexicalRenderer from "@/components/blog/LexicalRenderer";
import { getPage, getPages, safeStaticParams } from "@/lib/content";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: "da" | "en"; slug: string }> };

export async function generateStaticParams() {
  return safeStaticParams(async () => {
    const out: Array<{ locale: string; slug: string }> = [];
    for (const locale of routing.locales) {
      const pages = await getPages(locale as "da" | "en");
      for (const p of pages) out.push({ locale, slug: p.slug });
    }
    return out;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await getPage(slug, locale);
  if (!page) return { title: "Page" };
  return {
    title: page.seo?.title || page.title,
    description: page.seo?.description || page.summary || undefined,
    alternates: {
      canonical: `/${locale}/pages/${page.slug}`,
      languages: {
        da: `/da/pages/${page.slug}`,
        en: `/en/pages/${page.slug}`,
      },
    },
  };
}

export default async function CmsPage({ params }: Props) {
  const { locale, slug } = await params;
  const page = await getPage(slug, locale);
  if (!page) notFound();

  return (
    <article style={{ background: "var(--bg)" }}>
      <section
        style={{ padding: "60px 40px 32px", borderBottom: "1px solid var(--line)" }}
        className="gl-padding-x"
      >
        <Container max={760}>
          <Eyebrow num="↘">
            {locale === "da" ? "Vidensbank" : "Resources"}
          </Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 60,
              lineHeight: 1.1,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              margin: "16px 0 0",
              paddingBottom: "0.05em",
            }}
          >
            {page.title}
          </h1>
          {page.summary && (
            <p
              style={{
                marginTop: 24,
                fontSize: 19,
                color: "var(--ink-body)",
                lineHeight: 1.55,
              }}
            >
              {page.summary}
            </p>
          )}
        </Container>
      </section>
      <section style={{ padding: "60px 40px 100px" }} className="gl-padding-x">
        <Container max={760}>
          <LexicalRenderer content={page.body as Parameters<typeof LexicalRenderer>[0]["content"]} />
        </Container>
      </section>
    </article>
  );
}
