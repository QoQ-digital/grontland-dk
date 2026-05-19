import * as React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container, Eyebrow, Placeholder } from "@/components/atoms";
import { Link } from "@/i18n/navigation";
import { getPosts, getTags, safeStaticParams, type PostListView } from "@/lib/content";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: "da" | "en"; slug: string }> };

export async function generateStaticParams() {
  return safeStaticParams(async () => {
    const out: Array<{ locale: string; slug: string }> = [];
    for (const locale of routing.locales) {
      const tags = await getTags(locale as "da" | "en");
      for (const tag of tags) out.push({ locale, slug: tag.slug });
    }
    return out;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tags = await getTags(locale);
  const tag = tags.find((t) => t.slug === slug);
  if (!tag) return { title: "Tag" };
  return {
    title: `${tag.name} · ${locale === "da" ? "Blog" : "Blog"}`,
    description:
      locale === "da"
        ? `Artikler i kategorien ${tag.name} fra Grønt Land DK.`
        : `Posts tagged ${tag.name} from Grønt Land DK.`,
    alternates: {
      canonical: `/${locale}/blog/tag/${slug}`,
      languages: {
        da: `/da/blog/tag/${slug}`,
        en: `/en/blog/tag/${slug}`,
      },
    },
  };
}

const formatDate = (iso: string | null, locale: string) => {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(locale === "da" ? "da-DK" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
};

const PostCard = ({
  post,
  locale,
  index,
}: {
  post: PostListView;
  locale: string;
  index: number;
}) => (
  <Link
    href={`/blog/${post.slug}`}
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 16,
      textDecoration: "none",
      color: "var(--ink)",
    }}
  >
    {post.cover?.url ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={post.cover.url}
        alt={post.cover.alt ?? post.title}
        style={{
          width: "100%",
          aspectRatio: "16 / 9",
          objectFit: "cover",
          borderRadius: 2,
        }}
      />
    ) : (
      <Placeholder
        label={post.title.toLowerCase()}
        tone={index % 2 === 0 ? "leaf" : "sand"}
        ratio="16 / 9"
      />
    )}
    <div>
      <h3
        className="serif"
        style={{ fontSize: 24, lineHeight: 1.2, margin: 0, fontWeight: 400 }}
      >
        {post.title}
      </h3>
      <p
        style={{
          marginTop: 8,
          fontSize: 14,
          color: "var(--ink-body)",
          lineHeight: 1.55,
        }}
      >
        {post.excerpt}
      </p>
      <div
        style={{
          marginTop: 10,
          fontSize: 12,
          color: "var(--ink-mute)",
        }}
      >
        {formatDate(post.publishedAt, locale)} · {post.readingTime} min
      </div>
    </div>
  </Link>
);

export default async function BlogTagPage({ params }: Props) {
  const { locale, slug } = await params;
  const tags = await getTags(locale);
  const tag = tags.find((t) => t.slug === slug);
  if (!tag) notFound();

  const { posts, total } = await getPosts(locale, { tagSlug: slug, limit: 50 });

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{ padding: "60px 40px 28px", borderBottom: "1px solid var(--line)" }}
        className="gl-padding-x"
      >
        <Container>
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "var(--ink-mute)",
              textTransform: "uppercase",
            }}
          >
            <Link href="/blog" style={{ color: "var(--ink-mute)", textDecoration: "none" }}>
              Blog
            </Link>
            {" / "}
            <span style={{ color: "var(--forest)" }}>{tag.name}</span>
          </div>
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
            {tag.name}
          </h1>
          <div
            style={{
              marginTop: 20,
              fontSize: 14,
              color: "var(--ink-mute)",
            }}
          >
            {total} {locale === "da" ? (total === 1 ? "indlæg" : "indlæg") : total === 1 ? "post" : "posts"}
          </div>
        </Container>
      </section>

      <section
        style={{
          padding: "22px 40px",
          background: "var(--bg-elev)",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Link
            href="/blog"
            style={{
              padding: "6px 12px",
              fontSize: 13,
              background: "transparent",
              color: "var(--ink-body)",
              border: "1px solid var(--line-2)",
              borderRadius: 999,
              textDecoration: "none",
            }}
          >
            {locale === "da" ? "Alle" : "All"}
          </Link>
          {tags.map((t) => {
            const active = t.slug === slug;
            return (
              <Link
                key={t.slug}
                href={`/blog/tag/${t.slug}`}
                style={{
                  padding: "6px 12px",
                  fontSize: 13,
                  background: active ? "var(--forest)" : "transparent",
                  color: active ? "#FBF9F4" : "var(--ink-body)",
                  border: "1px solid " + (active ? "var(--forest)" : "var(--line-2)"),
                  borderRadius: 999,
                  textDecoration: "none",
                }}
              >
                {t.name}
              </Link>
            );
          })}
        </Container>
      </section>

      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
          }}
          className="gl-grid-3"
        >
          {posts.map((p, i) => (
            <PostCard key={p.slug} post={p} locale={locale} index={i} />
          ))}
          {posts.length === 0 && (
            <p
              style={{
                color: "var(--ink-mute)",
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "80px 0",
              }}
            >
              {locale === "da" ? "Ingen indlæg i denne kategori endnu." : "No posts in this tag yet."}
            </p>
          )}
        </Container>
      </section>
    </div>
  );
}
