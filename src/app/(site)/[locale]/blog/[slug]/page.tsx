import * as React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container, Eyebrow, Placeholder } from "@/components/atoms";
import { Link } from "@/i18n/navigation";
import LexicalRenderer, { extractHeadings } from "@/components/blog/LexicalRenderer";
import TableOfContents from "@/components/blog/TableOfContents";
import {
  getPost,
  getPosts,
  getRelatedPosts,
  safeStaticParams,
  type PostListView,
} from "@/lib/content";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: "da" | "en"; slug: string }> };

export async function generateStaticParams() {
  return safeStaticParams(async () => {
    const out: Array<{ locale: string; slug: string }> = [];
    for (const locale of routing.locales) {
      const { posts } = await getPosts(locale as "da" | "en", { limit: 1000 });
      for (const p of posts) out.push({ locale, slug: p.slug });
    }
    return out;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug, locale);
  if (!post) return { title: "Post" };
  const seo = post.seo;
  return {
    title: seo?.title ?? post.title,
    description: seo?.description ?? post.excerpt,
    alternates: {
      canonical: `/${locale}/blog/${post.slug}`,
      languages: {
        da: `/da/blog/${post.slug}`,
        en: `/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: seo?.title ?? post.title,
      description: seo?.description ?? post.excerpt,
      type: "article",
      images: seo?.image?.url ?? post.cover?.url ? [seo?.image?.url ?? post.cover?.url!] : undefined,
      publishedTime: post.publishedAt ?? undefined,
      authors: post.author ? [post.author.name] : undefined,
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

const RelatedCard = ({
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
      gap: 12,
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
      <div
        className="mono"
        style={{
          fontSize: 10,
          color: "var(--ink-mute)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        {post.tags.map((t) => t.name).join(" · ") || "POST"}
      </div>
      <h3
        className="serif"
        style={{
          fontSize: 22,
          lineHeight: 1.2,
          margin: 0,
          fontWeight: 400,
        }}
      >
        {post.title}
      </h3>
      <div
        style={{
          marginTop: 8,
          fontSize: 12,
          color: "var(--ink-mute)",
        }}
      >
        {formatDate(post.publishedAt, locale)} · {post.readingTime} min
      </div>
    </div>
  </Link>
);

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = await getPost(slug, locale);
  if (!post) notFound();

  const related = await getRelatedPosts(post, locale, 3);
  const headings = extractHeadings(post.body as Parameters<typeof extractHeadings>[0]);

  return (
    <article style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section
        style={{ padding: "60px 40px 32px", borderBottom: "1px solid var(--line)" }}
        className="gl-padding-x"
      >
        <Container max={920}>
          <div
            className="mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "var(--ink-mute)",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <Link href="/blog" style={{ color: "var(--ink-mute)", textDecoration: "none" }}>
              Blog
            </Link>
            {post.tags.length > 0 && (
              <>
                {" / "}
                <span style={{ color: "var(--forest)" }}>
                  {post.tags.map((t) => t.name).join(" · ")}
                </span>
              </>
            )}
          </div>
          <h1
            className="serif gl-hero-display"
            style={{
              fontSize: 60,
              lineHeight: 1.1,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              margin: "0 0 24px",
              paddingBottom: "0.05em",
            }}
          >
            {post.title}
          </h1>
          {post.excerpt && (
            <p
              style={{
                fontSize: 19,
                lineHeight: 1.5,
                color: "var(--ink-body)",
                maxWidth: 720,
                margin: "0 0 28px",
              }}
            >
              {post.excerpt}
            </p>
          )}
          <div
            style={{
              display: "flex",
              gap: 14,
              fontSize: 13,
              color: "var(--ink-mute)",
              alignItems: "center",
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
            <span>
              {post.readingTime} min {locale === "da" ? "læsning" : "read"}
            </span>
          </div>
        </Container>
      </section>

      {/* Cover */}
      {post.cover?.url && (
        <section style={{ padding: "32px 40px 0" }} className="gl-padding-x">
          <Container max={1100}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover.url}
              alt={post.cover.alt ?? post.title}
              style={{
                width: "100%",
                aspectRatio: "21 / 9",
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
          </Container>
        </section>
      )}

      {/* Body + ToC */}
      <section style={{ padding: "60px 40px" }} className="gl-padding-x">
        <Container
          max={1100}
          style={{
            display: "grid",
            gridTemplateColumns: headings.length >= 2 ? "minmax(0, 1fr) 220px" : "minmax(0, 720px)",
            gap: 60,
            justifyContent: "center",
            alignItems: "start",
          }}
          className="gl-blog-grid"
        >
          <div style={{ maxWidth: 720 }}>
            <LexicalRenderer content={post.body as Parameters<typeof LexicalRenderer>[0]["content"]} />
          </div>
          {headings.length >= 2 && <TableOfContents headings={headings} />}
        </Container>
      </section>

      {/* Author */}
      {post.author && (
        <section
          style={{
            padding: "40px 40px 60px",
            borderTop: "1px solid var(--line)",
          }}
          className="gl-padding-x"
        >
          <Container
            max={720}
            style={{ display: "flex", gap: 20, alignItems: "flex-start" }}
          >
            {post.author.photo?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.author.photo.url}
                alt={post.author.name}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: "var(--leaf-tint)",
                  flexShrink: 0,
                }}
              />
            )}
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: "var(--ink-mute)",
                  textTransform: "uppercase",
                }}
              >
                {locale === "da" ? "Skrevet af" : "Written by"}
              </div>
              <div
                className="serif"
                style={{
                  fontSize: 22,
                  margin: "6px 0",
                  fontWeight: 400,
                }}
              >
                {post.author.name}
              </div>
              {post.author.bio && (
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    color: "var(--ink-body)",
                    lineHeight: 1.55,
                  }}
                >
                  {post.author.bio}
                </p>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section
          style={{
            padding: "60px 40px",
            borderTop: "1px solid var(--line)",
            background: "var(--bg-elev)",
          }}
          className="gl-padding-x"
        >
          <Container>
            <Eyebrow num="↘">{locale === "da" ? "Læs også" : "Read next"}</Eyebrow>
            <div
              className="gl-grid-3"
              style={{
                marginTop: 32,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              {related.map((p, i) => (
                <RelatedCard key={p.slug} post={p} locale={locale} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            inLanguage: locale,
            url: `https://grontland.dk/${locale}/blog/${post.slug}`,
            ...(post.author && {
              author: { "@type": "Person", name: post.author.name },
            }),
            ...(post.cover?.url && {
              image: post.cover.url,
            }),
            publisher: {
              "@type": "Organization",
              name: "Grønt Land DK",
              url: "https://grontland.dk",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://grontland.dk/${locale}/blog/${post.slug}`,
            },
          }),
        }}
      />
    </article>
  );
}
