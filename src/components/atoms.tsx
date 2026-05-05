import * as React from "react";
import Link from "next/link";

type LogoProps = { size?: number; color?: string };

export const Logo = ({ size = 22, color = "currentColor" }: LogoProps) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color }}>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path
        d="M14 2 C7 2 2 7 2 14 c0 7 5 12 12 12 c4 0 7-2 9-5"
        stroke={color}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M14 7 c-3 0 -6 3 -6 7 c0 4 3 7 6 7 c2 0 4-1 5-3"
        stroke={color}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M14 14 L24 14"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
    <span
      style={{
        fontFamily: "'Instrument Serif', serif",
        fontSize: size * 0.95,
        lineHeight: 1,
        letterSpacing: "-0.01em",
      }}
    >
      Grønt Land
    </span>
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: size * 0.5,
        opacity: 0.55,
        marginLeft: -2,
      }}
    >
      DK
    </span>
  </span>
);

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  style?: React.CSSProperties;
  icon?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  href,
  style = {},
  icon = true,
  type,
  onClick,
}: ButtonProps) => {
  const sizes: Record<string, React.CSSProperties> = {
    sm: { padding: "8px 14px", fontSize: 13 },
    md: { padding: "12px 22px", fontSize: 14 },
    lg: { padding: "16px 28px", fontSize: 15 },
  };
  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: "var(--forest)",
      color: "#FBF9F4",
      border: "1px solid var(--forest)",
    },
    secondary: {
      background: "transparent",
      color: "var(--forest)",
      border: "1px solid var(--forest)",
    },
    ghost: {
      background: "transparent",
      color: "var(--ink)",
      border: "1px solid var(--line-2)",
    },
    light: {
      background: "var(--bg-card)",
      color: "var(--ink)",
      border: "1px solid var(--line)",
    },
  };
  const baseStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 999,
    fontWeight: 500,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "all .2s ease",
    cursor: "pointer",
    ...sizes[size],
    ...variants[variant],
    ...style,
  };
  const content = (
    <>
      {children}
      {icon && (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M2 7 H12 M8 3 L12 7 L8 11"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} style={baseStyle}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} style={baseStyle} onClick={onClick}>
      {content}
    </button>
  );
};

type BadgeTone = "moss" | "sand" | "dark" | "ghost";

export const Badge = ({
  children,
  tone = "moss",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
}) => {
  const tones: Record<BadgeTone, { bg: string; color: string; border: string }> = {
    moss: {
      bg: "var(--leaf-tint)",
      color: "var(--forest)",
      border: "var(--moss-soft)",
    },
    sand: {
      bg: "var(--sand)",
      color: "var(--ink)",
      border: "var(--sand-deep)",
    },
    dark: { bg: "var(--forest)", color: "#FBF9F4", border: "var(--forest)" },
    ghost: {
      bg: "transparent",
      color: "var(--ink-mute)",
      border: "var(--line-2)",
    },
  };
  const t = tones[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        background: t.bg,
        color: t.color,
        border: `1px solid ${t.border}`,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {children}
    </span>
  );
};

type PlaceholderTone = "leaf" | "sand" | "forest" | "sky" | "clay";

export const Placeholder = ({
  label = "photo",
  height = 320,
  ratio,
  tone = "leaf",
  caption,
  style = {},
}: {
  label?: string;
  height?: number;
  ratio?: string;
  tone?: PlaceholderTone;
  caption?: string;
  style?: React.CSSProperties;
}) => {
  const tones: Record<PlaceholderTone, { a: string; b: string; ink: string }> = {
    leaf: { a: "#D9E2D0", b: "#C9D5BE", ink: "#3D5A47" },
    sand: { a: "#E8E1D2", b: "#DCD3BD", ink: "#6B5E45" },
    forest: { a: "#2A3F32", b: "#23362A", ink: "#B8CCB5" },
    sky: { a: "#D8E2E5", b: "#C7D3D7", ink: "#3D4F54" },
    clay: { a: "#E5C8B5", b: "#D9B89E", ink: "#7A4A2A" },
  };
  const t = tones[tone];
  const h = ratio ? null : height;
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: h ? h + "px" : "auto",
        aspectRatio: ratio || "auto",
        background: `repeating-linear-gradient(135deg, ${t.a} 0 14px, ${t.b} 14px 28px)`,
        borderRadius: 0,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: t.ink,
          opacity: 0.85,
          background: "rgba(255,255,255,0.55)",
          padding: "6px 12px",
          backdropFilter: "blur(2px)",
        }}
      >
        {label}
      </span>
      {caption && (
        <span
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            color: t.ink,
            opacity: 0.75,
          }}
        >
          {caption}
        </span>
      )}
    </div>
  );
};

export const Eyebrow = ({
  num,
  children,
  style = {},
}: {
  num?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div
    className="mono"
    style={{
      fontSize: 11,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--ink-mute)",
      display: "flex",
      alignItems: "center",
      gap: 10,
      ...style,
    }}
  >
    {num && <span style={{ color: "var(--forest)" }}>{num}</span>}
    {num && (
      <span style={{ width: 18, height: 1, background: "var(--line-2)" }} />
    )}
    <span>{children}</span>
  </div>
);

export const Display = ({
  children,
  size = 56,
  style = {},
  className,
}: {
  children: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}) => (
  <h2
    className={`serif gl-display ${className ?? ""}`}
    style={{
      margin: 0,
      fontSize: size,
      lineHeight: 1.05,
      letterSpacing: "-0.015em",
      color: "var(--ink)",
      fontWeight: 400,
      ...style,
    }}
  >
    {children}
  </h2>
);

export const Container = ({
  children,
  style = {},
  max = 1320,
  className,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  max?: number;
  className?: string;
}) => (
  <div
    className={`gl-padding-x ${className ?? ""}`.trim()}
    style={{ maxWidth: max, margin: "0 auto", padding: "0 40px", ...style }}
  >
    {children}
  </div>
);
