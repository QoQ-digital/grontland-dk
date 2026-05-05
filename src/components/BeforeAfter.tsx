"use client";

import * as React from "react";
import { Placeholder } from "./atoms";

type Tone = "leaf" | "sand" | "forest" | "sky" | "clay";

type Props = {
  height?: number;
  beforeLabel?: string;
  afterLabel?: string;
  beforeTone?: Tone;
  afterTone?: Tone;
};

export default function BeforeAfter({
  height = 380,
  beforeLabel = "BEFORE · existing condition",
  afterLabel = "AFTER · finished interior",
  beforeTone = "sand",
  afterTone = "leaf",
}: Props) {
  const [pos, setPos] = React.useState(52);
  const ref = React.useRef<HTMLDivElement>(null);

  const movePointer = React.useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        height,
        overflow: "hidden",
        borderRadius: 4,
        userSelect: "none",
        cursor: "ew-resize",
      }}
      onMouseMove={(e) => movePointer(e.clientX)}
      onTouchMove={(e) => movePointer(e.touches[0].clientX)}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-label="Before and after comparison"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
      }}
    >
      <Placeholder label={afterLabel} tone={afterTone} height={height} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: pos + "%",
          overflow: "hidden",
        }}
      >
        <Placeholder
          label={beforeLabel}
          tone={beforeTone}
          height={height}
          style={{ width: (100 / pos) * 100 + "%", minWidth: "100%" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: pos + "%",
          width: 2,
          background: "#FBF9F4",
          pointerEvents: "none",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 36,
            height: 36,
            borderRadius: 999,
            background: "#FBF9F4",
            border: "1px solid var(--line-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            color: "var(--forest)",
          }}
        >
          ⇆
        </div>
      </div>
      <span
        className="mono"
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          padding: "4px 10px",
          background: "rgba(27,38,32,0.7)",
          color: "#FBF9F4",
          fontSize: 10,
          letterSpacing: "0.1em",
        }}
      >
        BEFORE
      </span>
      <span
        className="mono"
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          padding: "4px 10px",
          background: "rgba(27,38,32,0.7)",
          color: "#FBF9F4",
          fontSize: 10,
          letterSpacing: "0.1em",
        }}
      >
        AFTER
      </span>
    </div>
  );
}
