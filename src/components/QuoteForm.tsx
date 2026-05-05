"use client";

import * as React from "react";
import { Button } from "./atoms";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid var(--line-2)",
  borderRadius: 4,
  background: "var(--bg-card)",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "var(--ink)",
};

const TYPES = ["Renovation", "Construction", "Landscape", "Terrace"] as const;

type FormState = "idle" | "sending" | "ok" | "error";

export default function QuoteForm() {
  const [type, setType] = React.useState<string>(TYPES[0]);
  const [state, setState] = React.useState<FormState>("idle");
  const [message, setMessage] = React.useState<string>("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("type", type);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: fd,
      });
      if (!res.ok) throw new Error("bad response");
      setState("ok");
      setMessage("Thank you — we'll get back to you within 24 hours.");
      (e.target as HTMLFormElement).reset();
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{
        background: "var(--bg-elev)",
        border: "1px solid var(--line)",
        padding: 32,
        borderRadius: 8,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: "0.1em",
          color: "var(--forest)",
        }}
      >
        01 — PROJECT TYPE
      </div>
      <div
        className="gl-grid-4"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
        }}
      >
        {TYPES.map((t) => (
          <label
            key={t}
            style={{
              padding: "12px 10px",
              textAlign: "center",
              fontSize: 13,
              border: "1px solid var(--line-2)",
              borderRadius: 4,
              cursor: "pointer",
              background: t === type ? "var(--forest)" : "var(--bg-card)",
              color: t === type ? "#FBF9F4" : "var(--ink)",
              userSelect: "none",
            }}
          >
            <input
              type="radio"
              name="type-radio"
              value={t}
              checked={t === type}
              onChange={() => setType(t)}
              style={{ display: "none" }}
            />
            {t}
          </label>
        ))}
      </div>

      <div
        className="gl-grid-2"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              color: "var(--ink-mute)",
              marginBottom: 6,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Name
          </div>
          <input
            name="name"
            required
            style={inp}
            placeholder="Lars Jensen"
            autoComplete="name"
          />
        </div>
        <div>
          <div
            style={{
              fontSize: 11,
              color: "var(--ink-mute)",
              marginBottom: 6,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Phone
          </div>
          <input
            name="phone"
            required
            style={inp}
            placeholder="+45 …"
            autoComplete="tel"
          />
        </div>
      </div>
      <div>
        <div
          style={{
            fontSize: 11,
            color: "var(--ink-mute)",
            marginBottom: 6,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Postcode &amp; area (m²)
        </div>
        <input
          name="postcode"
          style={inp}
          placeholder="2100  ·  85 m²"
        />
      </div>
      <div>
        <div
          style={{
            fontSize: 11,
            color: "var(--ink-mute)",
            marginBottom: 6,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Tell us about the project
        </div>
        <textarea
          name="message"
          rows={3}
          style={{ ...inp, resize: "vertical", fontFamily: "inherit" }}
          placeholder="A brief description — what, when, any references…"
        />
      </div>
      <label
        style={{
          display: "flex",
          gap: 10,
          fontSize: 12,
          color: "var(--ink-body)",
        }}
      >
        <input type="checkbox" name="gdpr" required defaultChecked /> I agree to
        the privacy policy &amp; GDPR terms.
      </label>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <Button
          type="submit"
          size="lg"
          style={{ alignSelf: "flex-start", opacity: state === "sending" ? 0.7 : 1 }}
        >
          {state === "sending" ? "Sending…" : "Send request"}
        </Button>
        {message && (
          <span
            className="mono"
            style={{
              fontSize: 12,
              color: state === "error" ? "var(--clay)" : "var(--forest)",
            }}
          >
            {message}
          </span>
        )}
      </div>
    </form>
  );
}
