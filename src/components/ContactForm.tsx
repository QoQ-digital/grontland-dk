"use client";

import * as React from "react";
import { Button } from "./atoms";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  border: "1px solid var(--line-2)",
  borderRadius: 4,
  background: "var(--bg-card)",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "var(--ink)",
};

export default function ContactForm() {
  const [state, setState] = React.useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [message, setMessage] = React.useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("source", "contacts");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      if (!res.ok) throw new Error();
      setState("ok");
      setMessage("Thank you — we'll come back within 24 hours.");
      (e.target as HTMLFormElement).reset();
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again or call us.");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 14 }}
    >
      <div
        className="gl-grid-2"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        <input name="name" required style={inp} placeholder="Name" autoComplete="name" />
        <input name="phone" style={inp} placeholder="Phone" autoComplete="tel" />
      </div>
      <input
        name="email"
        type="email"
        required
        style={inp}
        placeholder="Email"
        autoComplete="email"
      />
      <select
        name="audience"
        style={{ ...inp, appearance: "auto" }}
        defaultValue="private"
      >
        <option value="private">I&apos;m a private client</option>
        <option value="business">I&apos;m a developer / business</option>
        <option value="architect">I&apos;m an architect / studio</option>
        <option value="other">Other</option>
      </select>
      <textarea
        name="message"
        rows={4}
        required
        style={{ ...inp, fontFamily: "inherit", resize: "vertical" }}
        placeholder="Tell us about the project…"
      />
      <label
        style={{
          display: "flex",
          gap: 10,
          fontSize: 12,
          color: "var(--ink-body)",
        }}
      >
        <input type="checkbox" name="gdpr" required defaultChecked /> I agree to
        the privacy policy &amp; GDPR.
      </label>
      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Button
          type="submit"
          size="lg"
          style={{
            alignSelf: "flex-start",
            marginTop: 6,
            opacity: state === "sending" ? 0.7 : 1,
          }}
        >
          {state === "sending" ? "Sending…" : "Send message"}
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
