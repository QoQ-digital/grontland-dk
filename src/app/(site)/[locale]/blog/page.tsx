import * as React from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container, Eyebrow, Placeholder } from "@/components/atoms";
import { Link } from "@/i18n/navigation";
import { getPosts, getTags, POSTS_PER_PAGE, type PostListView } from "@/lib/content";

type Props = {
  params: Promise<{ locale: "da" | "en" }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "da" ? "Blog · Inspiration og guides" : "Blog — Inspiration and guides",
    description:
      locale === "da"
        ? "Noter om håndværk, materialer, byggeprocesser og afsluttede projekter fra Grønt Land DK."
        : "Notes on craft, materials, building processes and finished projects from Grønt Land DK.",
    alternates: {
      canonical: `/${locale}/blog`,
      languages: { da: "/da/blog", en: "/en/blog" },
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
  featured = false,
  index,
}: {
  post: PostListView;
  locale: string;
  featured?: boolean;
  index: number;
}) => (
  <Link
    href={`/blog/${post.slug}`}
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 18,
      textDecoration: "none",
      color: "var(--ink)",
      gridColumn: featured ? "1 / -1" : undefined,
    }}
  >
    {post.cover?.url ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={post.cover.url}
        alt={post.cover.alt ?? post.title}
        style={{
          width: "100%",
          aspectRatio: featured ? "21 / 9" : "16 / 9",
          objectFit: "cover",
          borderRadius: 2,
        }}
      />
    ) : (
      <Placeholder
        label={post.title.toLowerCase()}
        tone={index % 2 === 0 ? "leaf" : "sand"}
        ratio={featured ? "21 / 9" : "16 / 9"}
      />
    )}
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        className="mono"
        style={{
          fontSize: 11,
          color: "var(--ink-mute)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        {post.tags.map((t) => t.name).join(" · ") || "POST"}
      </div>
      <h2
        className="serif"
        style={{
          margin: 0,
          fontSize: featured ? 44 : 26,
          lineHeight: 1.15,
          fontWeight: 400,
          letterSpacing: "-0.015em",
        }}
      >
        {post.title}
      </h2>
      <p
        style={{
          margin: 0,
          fontSize: featured ? 17 : 15,
          color: "var(--ink-body)",
          lineHeight: 1.55,
          maxWidth: featured ? 720 : undefined,
        }}
      >
        {post.excerpt}
      </p>
      <div
        style={{
          marginTop: 6,
          fontSize: 12,
          color: "var(--ink-mute)",
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        {post.author && <span>{post.author.name}</span>}
        {post.publishedAt && (
          <>
            <span aria-hidden>·</span>
            <span>{formatDate(post.publishedAt, locale)}</span>
          </>
        )}
        <span aria-hidden>·</span>
        <span>{post.readingTime} min</span>
      </div>
    </div>
  </Link>
);

export default async function BlogIndexPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const [{ posts, total, totalPages }, tags] = await Promise.all([
    getPosts(locale, { page }),
    getTags(locale),
  ]);
  const t = await getTranslations("nav");

  const [featured, ...rest] = posts;

  return (
    <div style={{ background: "var(--bg)" }}>
      <section
        style={{
          padding: "80px 40px 40px",
          borderBottom: "1px solid var(--line)",
        }}
        className="gl-padding-x"
      >
        <Container>
          <Eyebrow num="↘">{t("blog")}</Eyebrow>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 80,
              lineHeight: 1.05,
              margin: "20px 0 0",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              maxWidth: 1100,
              paddingBottom: "0.1em",
            }}
          >
            {locale === "da" ? (
              <>
                Noter om <em style={{ color: "var(--forest)" }}>håndværk</em>,
                <br /> materialer og processer.
              </>
            ) : (
              <>
                Notes on <em style={{ color: "var(--forest)" }}>craft</em>,
                <br /> materials and process.
              </>
            )}
          </h1>
        </Container>
      </section>

      {tags.length > 0 && (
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
            <span
              className="mono"
              style={{
                fontSize: 11,
                color: "var(--ink-mute)",
                letterSpacing: "0.12em",
                marginRight: 8,
              }}
            >
              TOPICS
            </span>
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/blog/tag/${tag.slug}`}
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
                {tag.name}
              </Link>
            ))}
          </Container>
        </section>
      )}

      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
          }}
          className="gl-grid-3"
        >
          {featured && (
            <PostCard
              post={featured}
              locale={locale}
              featured
              index={0}
            />
          )}
          {rest.map((p, i) => (
            <PostCard key={p.slug} post={p} locale={locale} index={i + 1} />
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
              {locale === "da" ? "Ingen indlæg endnu." : "No posts yet."}
            </p>
          )}
        </Container>

        {totalPages > 1 && (
          <Container
            style={{
              marginTop: 60,
              display: "flex",
              justifyContent: "center",
              gap: 12,
              alignItems: "center",
              fontSize: 14,
            }}
          >
            {page > 1 && (
              <Link
                href={page === 2 ? "/blog" : `/blog?page=${page - 1}`}
                style={{ color: "var(--forest)", textDecoration: "none" }}
              >
                ← {locale === "da" ? "Forrige" : "Previous"}
              </Link>
            )}
            <span style={{ color: "var(--ink-mute)" }}>
              {page} / {totalPages}
            </span>
            {page < totalPages && (
              <Link
                href={`/blog?page=${page + 1}`}
                style={{ color: "var(--forest)", textDecoration: "none" }}
              >
                {locale === "da" ? "Næste" : "Next"} →
              </Link>
            )}
          </Container>
        )}
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            url: `https://grontland.dk/${locale}/blog`,
            name: "Grønt Land DK Blog",
            inLanguage: locale,
            blogPost: posts.slice(0, 10).map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              datePublished: p.publishedAt,
              url: `https://grontland.dk/${locale}/blog/${p.slug}`,
            })),
            description:
              locale === "da"
                ? "Noter om håndværk, materialer og afsluttede projekter."
                : "Notes on craft, materials and finished projects.",
            ...(total ? { numberOfItems: total } : {}),
          }),
        }}
      />
    </div>
  );
}
