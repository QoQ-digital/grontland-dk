"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  CalculatorAnswers,
  calculateRange,
  CONSTRUCTION_KINDS,
  formatDkk,
  LANDSCAPING_KINDS,
  RateMatrix,
  RENOVATION_KINDS,
  RENOVATION_SCOPES,
  STOREY_KEYS,
  TERRACE_KINDS,
  URGENCY_KEYS,
  type ConstructionKind,
  type LandscapingKind,
  type RenovationKind,
  type RenovationScope,
  type StoreyKey,
  type TerraceKind,
  type UrgencyKey,
  type WorkType,
  WORK_TYPES,
} from "@/lib/calculator";
import ResponseBadge from "../ResponseBadge";

type Step = "type" | "details" | "urgency" | "result";
const STEP_ORDER: Step[] = ["type", "details", "urgency", "result"];

const card = (active: boolean) => ({
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "flex-start",
  gap: 10,
  padding: 20,
  background: active ? "var(--leaf-tint)" : "var(--bg-card)",
  border: "1px solid " + (active ? "var(--forest)" : "var(--line)"),
  borderRadius: 4,
  cursor: "pointer",
  textAlign: "left" as const,
  font: "inherit",
  width: "100%",
  transition: "background .15s, border-color .15s",
});

const sectionTitle: React.CSSProperties = {
  margin: "0 0 8px",
  fontSize: 32,
  fontWeight: 400,
  letterSpacing: "-0.015em",
  lineHeight: 1.2,
};

const sectionEyebrow = (n: number, total: number, label: string): React.CSSProperties => ({
  display: "block",
  fontSize: 11,
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
  color: "var(--ink-mute)",
  marginBottom: 16,
  fontFamily: "'JetBrains Mono', monospace",
});

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  fontSize: 16,
  background: "var(--bg-card)",
  border: "1px solid var(--line)",
  borderRadius: 4,
  outline: "none",
  font: "inherit",
};

const buttonPrimary: React.CSSProperties = {
  background: "var(--forest)",
  color: "#FBF9F4",
  border: "1px solid var(--forest)",
  borderRadius: 999,
  padding: "12px 24px",
  fontSize: 14,
  cursor: "pointer",
  fontFamily: "inherit",
};

const buttonSecondary: React.CSSProperties = {
  background: "transparent",
  color: "var(--ink)",
  border: "1px solid var(--line)",
  borderRadius: 999,
  padding: "12px 24px",
  fontSize: 14,
  cursor: "pointer",
  fontFamily: "inherit",
};

const StepIndicator = ({ current, total }: { current: number; total: number }) => (
  <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        style={{
          flex: 1,
          height: 3,
          background: i < current ? "var(--forest)" : "var(--line)",
          borderRadius: 2,
          transition: "background .25s",
        }}
      />
    ))}
  </div>
);

type Props = { config: RateMatrix; initialType?: WorkType };

export default function CalculatorWizard({ config, initialType }: Props) {
  const t = useTranslations("calculator");
  const tCommon = useTranslations("forms");
  const locale = useLocale() as "da" | "en";

  const [step, setStep] = React.useState<Step>(initialType ? "details" : "type");
  const [answers, setAnswers] = React.useState<CalculatorAnswers>({
    type: initialType ?? "renovation",
    ...(initialType ? {} : {}),
  });
  const [contact, setContact] = React.useState({ name: "", phone: "", email: "", message: "" });
  const [consent, setConsent] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<"idle" | "ok" | "error">("idle");

  const stepIdx = STEP_ORDER.indexOf(step);
  const range = calculateRange(answers, config);

  // Whether the user has filled in enough for "Next" to enable.
  const canAdvance = React.useMemo(() => {
    if (step === "type") return !!answers.type;
    if (step === "details") {
      if (answers.type === "renovation")
        return !!(answers.renovationKind && answers.renovationScope && answers.area);
      if (answers.type === "construction") return !!(answers.constructionKind && answers.area);
      if (answers.type === "landscaping") return !!(answers.landscapingKind && answers.area);
      if (answers.type === "terraces") {
        if (!answers.terraceKind) return false;
        // Pergola / outdoor kitchen don't need area.
        if (answers.terraceKind === "pergola" || answers.terraceKind === "outdoorKitchen") return true;
        return !!answers.area;
      }
    }
    if (step === "urgency") return !!answers.urgency;
    return true;
  }, [step, answers]);

  const advance = () => {
    const next = STEP_ORDER[stepIdx + 1];
    if (next) setStep(next);
  };
  const goBack = () => {
    const prev = STEP_ORDER[stepIdx - 1];
    if (prev) setStep(prev);
  };

  const setType = (type: WorkType) => {
    setAnswers({ type });
    advance();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitting(true);
    setSubmitState("idle");
    try {
      const res = await fetch("/api/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, contact, locale }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitState("ok");
    } catch {
      setSubmitState("error");
    } finally {
      setSubmitting(false);
    }
  };

  // === Step views ===

  const StepType = (
    <>
      <span style={sectionEyebrow(stepIdx + 1, 4, "")}>
        {t("step", { n: stepIdx + 1, total: 4 })}
      </span>
      <h2 className="serif" style={sectionTitle}>
        {t("stepTypeTitle")}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 16,
          marginTop: 24,
        }}
      >
        {WORK_TYPES.map((wt) => (
          <button
            key={wt}
            type="button"
            onClick={() => setType(wt)}
            style={card(answers.type === wt && step !== "type")}
          >
            <div
              className="mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "var(--forest)",
              }}
            >
              {String(WORK_TYPES.indexOf(wt) + 1).padStart(2, "0")}
            </div>
            <div className="serif" style={{ fontSize: 26, fontWeight: 400 }}>
              {t(`types.${wt}`)}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-body)", lineHeight: 1.5 }}>
              {t(`types.${wt}Desc`)}
            </div>
          </button>
        ))}
      </div>
    </>
  );

  const renderRenovationDetails = () => (
    <>
      <Label>{t("kindLabel")}</Label>
      <Choices
        options={RENOVATION_KINDS}
        getLabel={(k) => t(`renovationKind.${k}`)}
        value={answers.renovationKind}
        onChange={(k) => setAnswers({ ...answers, renovationKind: k as RenovationKind })}
      />
      <Label>{t("renovationScope.label")}</Label>
      <Choices
        options={RENOVATION_SCOPES}
        getLabel={(s) => t(`renovationScope.${s}`)}
        getDesc={(s) => t(`renovationScope.${s}Desc`)}
        value={answers.renovationScope}
        onChange={(s) => setAnswers({ ...answers, renovationScope: s as RenovationScope })}
      />
      <Label>{t("storey.label")}</Label>
      <Choices
        options={STOREY_KEYS}
        getLabel={(s) => t(`storey.${s}`)}
        value={answers.storey}
        onChange={(s) => setAnswers({ ...answers, storey: s as StoreyKey })}
      />
      <AreaInput
        value={answers.area}
        onChange={(v) => setAnswers({ ...answers, area: v })}
      />
    </>
  );

  const renderConstructionDetails = () => (
    <>
      <Label>{t("kindLabel")}</Label>
      <Choices
        options={CONSTRUCTION_KINDS}
        getLabel={(k) => t(`constructionKind.${k}`)}
        value={answers.constructionKind}
        onChange={(k) => setAnswers({ ...answers, constructionKind: k as ConstructionKind })}
      />
      <Label>{t("storey.label")}</Label>
      <Choices
        options={STOREY_KEYS}
        getLabel={(s) => t(`storey.${s}`)}
        value={answers.storey}
        onChange={(s) => setAnswers({ ...answers, storey: s as StoreyKey })}
      />
      <AreaInput
        value={answers.area}
        onChange={(v) => setAnswers({ ...answers, area: v })}
      />
    </>
  );

  const renderLandscapingDetails = () => (
    <>
      <Label>{t("kindLabel")}</Label>
      <Choices
        options={LANDSCAPING_KINDS}
        getLabel={(k) => t(`landscapingKind.${k}`)}
        value={answers.landscapingKind}
        onChange={(k) => setAnswers({ ...answers, landscapingKind: k as LandscapingKind })}
      />
      <AreaInput
        value={answers.area}
        onChange={(v) => setAnswers({ ...answers, area: v })}
      />
    </>
  );

  const renderTerracesDetails = () => {
    const isFlat = answers.terraceKind === "pergola" || answers.terraceKind === "outdoorKitchen";
    return (
      <>
        <Label>{t("kindLabel")}</Label>
        <Choices
          options={TERRACE_KINDS}
          getLabel={(k) => t(`terraceKind.${k}`)}
          value={answers.terraceKind}
          onChange={(k) => setAnswers({ ...answers, terraceKind: k as TerraceKind, area: isFlat ? undefined : answers.area })}
        />
        {!isFlat && (
          <AreaInput
            value={answers.area}
            onChange={(v) => setAnswers({ ...answers, area: v })}
          />
        )}
      </>
    );
  };

  const StepDetails = (
    <>
      <span style={sectionEyebrow(stepIdx + 1, 4, "")}>
        {t("step", { n: stepIdx + 1, total: 4 })}
      </span>
      <h2 className="serif" style={sectionTitle}>
        {t("stepDetailsTitle")}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
        {answers.type === "renovation" && renderRenovationDetails()}
        {answers.type === "construction" && renderConstructionDetails()}
        {answers.type === "landscaping" && renderLandscapingDetails()}
        {answers.type === "terraces" && renderTerracesDetails()}
      </div>
    </>
  );

  const StepUrgency = (
    <>
      <span style={sectionEyebrow(stepIdx + 1, 4, "")}>
        {t("step", { n: stepIdx + 1, total: 4 })}
      </span>
      <h2 className="serif" style={sectionTitle}>
        {t("stepUrgencyTitle")}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginTop: 24,
        }}
      >
        {URGENCY_KEYS.map((u) => (
          <button
            key={u}
            type="button"
            onClick={() => setAnswers({ ...answers, urgency: u as UrgencyKey })}
            style={card(answers.urgency === u)}
          >
            <div className="serif" style={{ fontSize: 22, fontWeight: 400 }}>
              {t(`urgency.${u}`)}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-body)", lineHeight: 1.5 }}>
              {t(`urgency.${u}Desc`)}
            </div>
          </button>
        ))}
      </div>
    </>
  );

  const StepResult = (
    <>
      <span style={sectionEyebrow(stepIdx + 1, 4, "")}>
        {t("step", { n: stepIdx + 1, total: 4 })}
      </span>
      <h2 className="serif" style={sectionTitle}>
        {t("stepResultTitle")}
      </h2>
      <div
        style={{
          marginTop: 24,
          padding: 24,
          background: "var(--bg-deep)",
          color: "#FBF9F4",
          borderRadius: 4,
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.14em",
            color: "#9FAFA4",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          {t("indicativePrice")}
        </div>
        {range ? (
          <div className="serif" style={{ fontSize: 38, lineHeight: 1.1 }}>
            {formatDkk(range.min, locale)} – {formatDkk(range.max, locale)} DKK
          </div>
        ) : (
          <div style={{ fontSize: 15, color: "#C4CDC7" }}>{t("pickToSee")}</div>
        )}
        {config.disclaimer && (
          <div style={{ marginTop: 14, fontSize: 12, color: "#9FAFA4", lineHeight: 1.55 }}>
            {config.disclaimer}
          </div>
        )}
        {config.rangeNote && (
          <div style={{ marginTop: 6, fontSize: 12, color: "#9FAFA4", lineHeight: 1.55 }}>
            {config.rangeNote}
          </div>
        )}
      </div>

      {submitState === "ok" ? (
        <div
          style={{
            marginTop: 32,
            padding: 20,
            border: "1px solid var(--moss-soft)",
            background: "var(--leaf-tint)",
            borderRadius: 4,
          }}
        >
          <div className="serif" style={{ fontSize: 22, marginBottom: 8 }}>
            {t("thankYouTitle")}
          </div>
          <div style={{ fontSize: 14, color: "var(--ink-body)", lineHeight: 1.55 }}>
            {t("thankYouBody")}
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}
        >
          <div style={{ alignSelf: "flex-start" }}>
            <ResponseBadge />
          </div>
          <input
            required
            placeholder={t("nameLabel")}
            value={contact.name}
            onChange={(e) => setContact({ ...contact, name: e.target.value })}
            style={inputStyle}
          />
          <input
            required
            placeholder={t("phoneLabel")}
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            style={inputStyle}
          />
          <input
            required
            type="email"
            placeholder={t("emailLabel")}
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            style={inputStyle}
          />
          <textarea
            placeholder={t("messageLabel")}
            value={contact.message}
            onChange={(e) => setContact({ ...contact, message: e.target.value })}
            rows={3}
            style={{ ...inputStyle, resize: "vertical" }}
          />
          <label style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--ink-body)" }}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            {tCommon.rich("consent", {
              policyLink: (chunks) => (
                <a href={`/${locale}/legal/privacy`} style={{ color: "var(--forest)" }}>
                  {chunks}
                </a>
              ),
            })}
          </label>
          {submitState === "error" && (
            <div style={{ fontSize: 13, color: "#B33" }}>
              {t("errorTitle")} {t("errorBody")}
            </div>
          )}
          <button
            type="submit"
            disabled={submitting || !consent}
            style={{
              ...buttonPrimary,
              alignSelf: "flex-start",
              opacity: submitting || !consent ? 0.6 : 1,
              cursor: submitting || !consent ? "not-allowed" : "pointer",
            }}
          >
            {submitting ? t("submitting") : t("submit")}
          </button>
        </form>
      )}
    </>
  );

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <StepIndicator current={stepIdx + 1} total={4} />

      {step === "type" && StepType}
      {step === "details" && StepDetails}
      {step === "urgency" && StepUrgency}
      {step === "result" && StepResult}

      {step !== "type" && step !== "result" && (
        <div
          style={{
            marginTop: 36,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button type="button" onClick={goBack} style={buttonSecondary}>
            ← {t("back")}
          </button>
          <button
            type="button"
            onClick={advance}
            disabled={!canAdvance}
            style={{
              ...buttonPrimary,
              opacity: canAdvance ? 1 : 0.5,
              cursor: canAdvance ? "pointer" : "not-allowed",
            }}
          >
            {t("next")} →
          </button>
        </div>
      )}
      {step === "result" && (
        <div style={{ marginTop: 36 }}>
          <button type="button" onClick={goBack} style={buttonSecondary}>
            ← {t("back")}
          </button>
        </div>
      )}
    </div>
  );
}

// === Sub-components ===

const Label = ({ children }: { children: React.ReactNode }) => (
  <div
    className="mono"
    style={{
      fontSize: 11,
      letterSpacing: "0.12em",
      color: "var(--ink-mute)",
      textTransform: "uppercase",
      marginTop: 8,
    }}
  >
    {children}
  </div>
);

type ChoiceProps<T extends string> = {
  options: readonly T[];
  value: T | undefined;
  onChange: (v: T) => void;
  getLabel: (v: T) => string;
  getDesc?: (v: T) => string;
};

function Choices<T extends string>({ options, value, onChange, getLabel, getDesc }: ChoiceProps<T>) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: options.length > 3 ? "repeat(2, 1fr)" : `repeat(${options.length}, 1fr)`,
        gap: 8,
      }}
    >
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          style={card(value === opt)}
        >
          <div style={{ fontSize: 15, fontWeight: 500 }}>{getLabel(opt)}</div>
          {getDesc && (
            <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>{getDesc(opt)}</div>
          )}
        </button>
      ))}
    </div>
  );
}

function AreaInput({
  value,
  onChange,
}: {
  value: number | undefined;
  onChange: (v: number | undefined) => void;
}) {
  const t = useTranslations("calculator");
  return (
    <div style={{ marginTop: 16 }}>
      <Label>{t("area")}</Label>
      <input
        type="number"
        min={1}
        max={5000}
        placeholder={t("areaPlaceholder")}
        value={value ?? ""}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          onChange(Number.isFinite(n) && n > 0 ? n : undefined);
        }}
        style={{ ...inputStyle, marginTop: 8 }}
      />
    </div>
  );
}
