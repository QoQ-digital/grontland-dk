"use client";

import * as React from "react";
import { Container, Display, Eyebrow, Button } from "./atoms";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid var(--moss-soft)",
  borderRadius: 4,
  background: "#FBF9F4",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "var(--ink)",
};

type Props = { serviceLabel: string };

export default function ContactInline({ serviceLabel }: Props) {
  const [state, setState] = React.useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [message, setMessage] = React.useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("type", serviceLabel);
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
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
    <section
      style={{
        background: "var(--leaf-tint)",
        borderTop: "1px solid var(--moss-soft)",
        padding: "100px 40px",
      }}
      className="gl-padding-x"
    >
      <Container max={1100}>
        <div
          className="gl-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <Eyebrow num="↘">Start a {serviceLabel.toLowerCase()}</Eyebrow>
            <Display size={56} style={{ marginTop: 16 }}>
              Tell us about
              <br />
              the <em>space</em>.
            </Display>
            <p
              style={{
                marginTop: 20,
                fontSize: 16,
                color: "var(--ink-body)",
                lineHeight: 1.55,
                maxWidth: 380,
              }}
            >
              We&apos;ll come back within 24 hours with a first range and the
              next step.
            </p>
          </div>
          <form
            onSubmit={onSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <input name="name" required style={inp} placeholder="Name" />
            <input
              name="contact"
              required
              style={inp}
              placeholder="Phone or email"
            />
            <input name="postcode" style={inp} placeholder="Postcode · area (m²)" />
            <textarea
              name="message"
              rows={3}
              style={{ ...inp, fontFamily: "inherit", resize: "vertical" }}
              placeholder={`A short description of the ${serviceLabel.toLowerCase()}…`}
            />
            <label style={{ display: "flex", gap: 10, fontSize: 12, color: "var(--ink-body)" }}>
              <input type="checkbox" name="gdpr" required defaultChecked /> I agree to the privacy policy &amp; GDPR.
            </label>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <Button
                type="submit"
                size="lg"
                style={{ alignSelf: "flex-start", marginTop: 6, opacity: state === "sending" ? 0.7 : 1 }}
              >
                {state === "sending" ? "Sending…" : "Request a quote"}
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
        </div>
      </Container>
    </section>
  );
}
