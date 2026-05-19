import * as React from "react";
import Image from "next/image";

type Format = number;
type TextNode = { type: "text"; text: string; format?: Format };
type LinebreakNode = { type: "linebreak" };
type LinkNode = {
  type: "link";
  fields?: { url?: string; newTab?: boolean; linkType?: string };
  children?: Node[];
};
type ParagraphNode = { type: "paragraph"; children?: Node[]; format?: string };
type HeadingNode = {
  type: "heading";
  tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children?: Node[];
};
type ListNode = {
  type: "list";
  listType: "bullet" | "number" | "check";
  children?: ListItemNode[];
};
type ListItemNode = { type: "listitem"; children?: Node[]; value?: number };
type QuoteNode = { type: "quote"; children?: Node[] };
type HorizontalRuleNode = { type: "horizontalrule" };
type UploadValue = {
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
  filename?: string;
  caption?: string | null;
};
type UploadNode = {
  type: "upload";
  relationTo?: string;
  value?: UploadValue | string;
  fields?: { caption?: string };
};
type Node =
  | TextNode
  | LinebreakNode
  | LinkNode
  | ParagraphNode
  | HeadingNode
  | ListNode
  | ListItemNode
  | QuoteNode
  | HorizontalRuleNode
  | UploadNode
  | { type: string; children?: Node[] };

type RootDoc = {
  root: { type: "root"; children?: Node[]; direction?: string; format?: string };
};

const FORMAT = {
  bold: 1,
  italic: 1 << 1,
  strikethrough: 1 << 2,
  underline: 1 << 3,
  code: 1 << 4,
  subscript: 1 << 5,
  superscript: 1 << 6,
};

const renderText = (node: TextNode, key: React.Key) => {
  let el: React.ReactNode = node.text;
  const f = node.format ?? 0;
  if (f & FORMAT.code) el = <code key={key}>{el}</code>;
  if (f & FORMAT.bold) el = <strong key={key}>{el}</strong>;
  if (f & FORMAT.italic) el = <em key={key}>{el}</em>;
  if (f & FORMAT.underline) el = <u key={key}>{el}</u>;
  if (f & FORMAT.strikethrough) el = <s key={key}>{el}</s>;
  return <React.Fragment key={key}>{el}</React.Fragment>;
};

const slugifyHeading = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const textOf = (children?: Node[]): string => {
  if (!children) return "";
  return children
    .map((c) => {
      if (c.type === "text") return (c as TextNode).text;
      const withChildren = c as { children?: Node[] };
      if (withChildren.children) return textOf(withChildren.children);
      return "";
    })
    .join("");
};

const renderNodes = (nodes: Node[] | undefined): React.ReactNode => {
  if (!nodes) return null;
  return nodes.map((n, i) => renderNode(n, i));
};

const renderNode = (node: Node, key: React.Key): React.ReactNode => {
  switch (node.type) {
    case "text":
      return renderText(node as TextNode, key);
    case "linebreak":
      return <br key={key} />;
    case "paragraph": {
      const p = node as ParagraphNode;
      const children = renderNodes(p.children);
      // Skip empty paragraphs (just a linebreak or whitespace).
      const txt = textOf(p.children).trim();
      if (!txt && !p.children?.some((c) => c.type === "upload" || c.type === "link")) return null;
      return (
        <p key={key} style={{ fontSize: 17, lineHeight: 1.7, margin: "0 0 18px" }}>
          {children}
        </p>
      );
    }
    case "heading": {
      const h = node as HeadingNode;
      const Tag = h.tag;
      const txt = textOf(h.children);
      const id = slugifyHeading(txt);
      const sizeMap: Record<HeadingNode["tag"], number> = {
        h1: 44,
        h2: 34,
        h3: 24,
        h4: 20,
        h5: 18,
        h6: 16,
      };
      return (
        <Tag
          key={key}
          id={id}
          className="serif"
          style={{
            fontSize: sizeMap[h.tag],
            margin: h.tag === "h2" ? "44px 0 16px" : "32px 0 12px",
            fontWeight: 400,
            lineHeight: 1.2,
            scrollMarginTop: 90,
          }}
        >
          {renderNodes(h.children)}
        </Tag>
      );
    }
    case "list": {
      const l = node as ListNode;
      const Tag = l.listType === "number" ? "ol" : "ul";
      return (
        <Tag
          key={key}
          style={{ margin: "0 0 18px", paddingLeft: 24, fontSize: 17, lineHeight: 1.7 }}
        >
          {renderNodes(l.children)}
        </Tag>
      );
    }
    case "listitem":
      return <li key={key}>{renderNodes((node as ListItemNode).children)}</li>;
    case "quote":
      return (
        <blockquote
          key={key}
          className="serif"
          style={{
            margin: "32px 0",
            padding: "0 0 0 24px",
            borderLeft: "2px solid var(--forest)",
            fontSize: 22,
            lineHeight: 1.45,
            fontStyle: "italic",
            color: "var(--ink)",
          }}
        >
          {renderNodes((node as QuoteNode).children)}
        </blockquote>
      );
    case "horizontalrule":
      return (
        <hr
          key={key}
          style={{
            border: 0,
            borderTop: "1px solid var(--line)",
            margin: "40px 0",
          }}
        />
      );
    case "link": {
      const ln = node as LinkNode;
      const href = ln.fields?.url ?? "#";
      const newTab = ln.fields?.newTab;
      return (
        <a
          key={key}
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
          style={{ color: "var(--forest)", textDecoration: "underline" }}
        >
          {renderNodes(ln.children)}
        </a>
      );
    }
    case "upload": {
      const u = node as UploadNode;
      const v = typeof u.value === "object" ? u.value : null;
      if (!v?.url) return null;
      return (
        <figure key={key} style={{ margin: "32px 0" }}>
          <Image
            src={v.url}
            alt={v.alt ?? ""}
            width={v.width ?? 1280}
            height={v.height ?? 720}
            sizes="(min-width: 900px) 800px, 100vw"
            style={{ width: "100%", height: "auto", borderRadius: 4 }}
          />
          {(u.fields?.caption || v.caption) && (
            <figcaption
              style={{
                marginTop: 10,
                fontSize: 13,
                color: "var(--ink-mute)",
                textAlign: "center",
              }}
            >
              {u.fields?.caption ?? v.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    default: {
      const withChildren = node as { children?: Node[] };
      if (withChildren.children) return <React.Fragment key={key}>{renderNodes(withChildren.children)}</React.Fragment>;
      return null;
    }
  }
};

export const extractHeadings = (
  doc: RootDoc | undefined | null,
): Array<{ id: string; text: string; level: 2 | 3 }> => {
  if (!doc?.root?.children) return [];
  const out: Array<{ id: string; text: string; level: 2 | 3 }> = [];
  const walk = (nodes: Node[]) => {
    for (const n of nodes) {
      if (n.type === "heading") {
        const h = n as HeadingNode;
        if (h.tag === "h2" || h.tag === "h3") {
          const text = textOf(h.children);
          if (text) {
            out.push({
              id: slugifyHeading(text),
              text,
              level: h.tag === "h2" ? 2 : 3,
            });
          }
        }
      }
      const withChildren = n as { children?: Node[] };
      if (withChildren.children) walk(withChildren.children);
    }
  };
  walk(doc.root.children);
  return out;
};

export default function LexicalRenderer({ content }: { content: RootDoc | undefined | null }) {
  if (!content?.root?.children) return null;
  return <>{renderNodes(content.root.children)}</>;
}
