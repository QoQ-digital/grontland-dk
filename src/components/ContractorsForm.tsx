"use client";

import * as React from "react";
import { Container, Display, Button } from "./atoms";

const inp: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid #3D5A47",
  borderRadius: 4,
  background: "#23302A",
  fontFamily: "inherit",
  fontSize: 14,
  outline: 0,
  color: "#FBF9F4",
};

export default function ContractorsForm() {
  const [state, setState] = React.useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [message, setMessage] = React.useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("type", "Contractor");
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) throw new Error();
      setState("ok");
      setMessage("Thank you — we'll come back within 48 hours.");
      (e.target as HTMLFormElement).reset();
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      style={{
        background: "var(--forest)",
        color: "#FBF9F4",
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
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                color: "#9FAFA4",
              }}
            >
              ↘ START A COLLABORATION
            </div>
            <Display size={56} style={{ marginTop: 16, color: "#FBF9F4" }}>
              Send the drawings.
              <br />
              We&apos;ll <em>read them</em>.
            </Display>
            <p
              style={{
                marginTop: 20,
                fontSize: 16,
                color: "#C4CDC7",
                lineHeight: 1.55,
                maxWidth: 380,
              }}
            >
              We respond within 48 hours with a feasibility note and a budget
              range, NDA on request.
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
            <input name="company" required style={inp} placeholder="Studio / company" />
            <input name="name" required style={inp} placeholder="Contact name" />
            <input
              name="contact"
              type="email"
              required
              style={inp}
              placeholder="Email"
            />
            <textarea
              name="message"
              rows={3}
              style={{ ...inp, fontFamily: "inherit", resize: "vertical" }}
              placeholder="Project type, location, timeline…"
            />
            <input
              name="files"
              style={{
                ...inp,
                padding: "10px 16px",
                fontSize: 13,
                color: "#C4CDC7",
              }}
              type="file"
            />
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
                  background: "#FBF9F4",
                  color: "var(--forest)",
                  border: "1px solid #FBF9F4",
                  marginTop: 6,
                  opacity: state === "sending" ? 0.7 : 1,
                }}
              >
                {state === "sending" ? "Sending…" : "Send drawings"}
              </Button>
              {message && (
                <span
                  className="mono"
                  style={{
                    fontSize: 12,
                    color: state === "error" ? "#E8B7A0" : "#B8CCB5",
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
