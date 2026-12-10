import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileResults } from "@/components/profile-results";
import {
  validateTestScore,
  validateAndConvertEarlierEditionScore,
  validateGpa,
  validateClassTopPct,
  validateWorkYears,
  validateSchools,
  validateMonths,
  type Inputs,
  type Check,
} from "@/lib/profile";

const steps = ["Target", "Academics", "Work", "Beyond work", "Story"];
const fieldClass = "mt-2 min-h-12 w-full rounded-lg border bg-card px-3 text-sm text-foreground";
const initial: Inputs = {
  degree: "MBA",
  tier: "T25",
  schoolsCount: 3,
  test: { type: "GMAT_FOCUS", focusEquiv: 655 },
  gpa: { scale: "US4", value: 3.4 },
  workYears: 4,
  progression: 1,
  scope: 1,
  impact: 1,
  leadership: 1,
  international: 0,
  goalClarity: 1,
  narrativeChecklist: 0,
};
const initialRaw = {
  schools: "3",
  test: "655",
  focus: "",
  gpa: "3.4",
  rank: "",
  years: "4",
  months: "",
};
type RawKey = keyof typeof initialRaw;
type LevelKey = "progression" | "scope" | "impact" | "leadership" | "goalClarity";
const evidence = [
  "I have three measurable stories",
  "I can explain why this degree, now",
  "I can explain why these schools",
  "I have drafted a goals statement",
];
const specialOptions = ["reapplicant", "scholarship", "other"] as const;

export function ProfileEvaluator() {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<Inputs>(initial);
  const [raw, setRaw] = useState(initialRaw);
  const [legacy, setLegacy] = useState(false);
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<Inputs | null>(null);
  const checks: Partial<Record<RawKey, Check>> = {
    schools: validateSchools(raw.schools),
    years: validateWorkYears(raw.years),
  };
  if (input.test.type !== "NONE") {
    if (legacy) {
      const converted = validateAndConvertEarlierEditionScore(raw.test);
      checks.test = converted.ok ? { ok: true, value: converted.value.focusEquivalent } : converted;
    } else checks.test = validateTestScore(input.test.type, raw.test);
    if (input.test.type === "GRE") checks.focus = validateTestScore("GMAT_FOCUS", raw.focus);
  }
  if (input.gpa.scale !== "UK_CLASS" && input.gpa.scale !== "OTHER")
    checks.gpa = validateGpa(input.gpa.scale, raw.gpa);
  if (raw.rank || input.gpa.scale === "OTHER") checks.rank = validateClassTopPct(raw.rank);
  if (raw.months) checks.months = validateMonths(raw.months);
  const keys: RawKey[] =
    step === 0
      ? ["schools"]
      : step === 1
        ? ["test", "focus", "gpa", "rank"]
        : step === 2
          ? ["years"]
          : step === 4
            ? ["months"]
            : [];
  const valid = keys.every((key) => checks[key]?.ok !== false);
  function field(key: RawKey, label: string, note?: string) {
    const check = checks[key];
    const error = touched[key] && check?.ok === false ? check.message : null;
    return (
      <div>
        <label htmlFor={`profile-${key}`} className="text-sm font-bold">
          {label}
        </label>
        <input
          id={`profile-${key}`}
          className={fieldClass}
          value={raw[key]}
          inputMode={
            key === "test" || key === "focus" || key === "schools" || key === "rank"
              ? "numeric"
              : "decimal"
          }
          onChange={(event) => setRaw({ ...raw, [key]: event.target.value })}
          onBlur={() => setTouched({ ...touched, [key]: true })}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `error-${key}` : undefined}
        />
        {note && <p className="mt-2 text-xs leading-5 text-muted-foreground">{note}</p>}
        {error && (
          <p id={`error-${key}`} role="alert" className="mt-2 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
  function select(
    label: string,
    value: string | number,
    options: readonly (readonly [string | number, string])[],
    change: (value: string) => void,
  ) {
    return (
      <label className="text-sm font-bold">
        {label}
        <select
          aria-label={label}
          className={fieldClass}
          value={value}
          onChange={(e) => change(e.target.value)}
        >
          {options.map(([v, text]) => (
            <option key={v} value={v}>
              {text}
            </option>
          ))}
        </select>
      </label>
    );
  }
  function level(key: LevelKey, label: string, labels: string[]) {
    return select(
      label,
      input[key],
      labels.map((label, index) => [index, label] as const),
      (value) => setInput({ ...input, [key]: Number(value) as Inputs[LevelKey] }),
    );
  }
  function next() {
    setTouched({ ...touched, ...Object.fromEntries(keys.map((key) => [key, true])) });
    if (!valid) return;
    if (step < 4) {
      setStep(step + 1);
      return;
    }
    if (Object.values(checks).some((check) => check?.ok === false)) return;
    const value = (key: RawKey) => {
      const check = checks[key];
      return check?.ok ? check.value : 0;
    };
    const gpa: Inputs["gpa"] = {
      scale: input.gpa.scale,
      ...(input.gpa.scale === "UK_CLASS"
        ? { value: raw.gpa }
        : input.gpa.scale === "OTHER"
          ? {}
          : { value: value("gpa") }),
      ...(raw.rank ? { classTopPct: value("rank") } : {}),
    };
    setResult({
      ...input,
      schoolsCount: value("schools"),
      workYears: value("years"),
      test:
        input.test.type === "NONE"
          ? { type: "NONE" }
          : {
              type: legacy ? "GMAT_FOCUS" : input.test.type,
              focusEquiv: input.test.type === "GRE" ? value("focus") : value("test"),
            },
      gpa,
      narrativeChecklist: checked.filter(Boolean).length as Inputs["narrativeChecklist"],
      ...(raw.months ? { monthsToDeadline: value("months") } : {}),
    });
  }
  let content: ReactNode;
  if (step === 0)
    content = (
      <>
        {select(
          "Target degree",
          input.degree,
          [
            ["MBA", "MBA"],
            ["MiM", "MiM"],
          ],
          (degree) => setInput({ ...input, degree: degree as Inputs["degree"] }),
        )}
        {select(
          "Target school tier",
          input.tier,
          [
            ["M7", "M7"],
            ["T15", "Top 15"],
            ["T25", "Top 25"],
            ["T50", "Top 50"],
            ["Regional", "Regional"],
          ],
          (tier) => setInput({ ...input, tier: tier as Inputs["tier"] }),
        )}
        {field(
          "schools",
          "Number of schools",
          "1–10 schools. More than five calls for custom support.",
        )}
      </>
    );
  else if (step === 1)
    content = (
      <>
        {select(
          "Test type",
          input.test.type,
          [
            ["GMAT_FOCUS", "GMAT Focus"],
            ["GRE", "GRE"],
            ["NONE", "Not yet taken"],
          ],
          (type) => {
            setInput({ ...input, test: { type: type as Inputs["test"]["type"] } });
            setLegacy(false);
            setRaw({ ...raw, test: "", focus: "" });
            setTouched({});
          },
        )}
        {input.test.type === "GMAT_FOCUS" && (
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={legacy}
              onChange={(e) => {
                setLegacy(e.target.checked);
                setRaw({ ...raw, test: "" });
                setTouched({});
              }}
            />{" "}
            I have an earlier-edition score
          </label>
        )}
        {input.test.type !== "NONE" &&
          field(
            "test",
            legacy
              ? "Earlier-edition GMAT total"
              : input.test.type === "GRE"
                ? "GRE total (Verbal + Quant)"
                : "GMAT Focus total",
          )}
        {legacy &&
          (() => {
            const conversion = validateAndConvertEarlierEditionScore(raw.test);
            return conversion.ok ? (
              <p className="text-sm text-muted-foreground">
                Focus equivalent: {conversion.value.focusEquivalent} (GMAC linked range{" "}
                {conversion.value.focusRange.min}–{conversion.value.focusRange.max}; rounded
                midpoint).
              </p>
            ) : null;
          })()}
        {input.test.type === "GRE" &&
          field(
            "focus",
            "GMAC Focus-equivalent score",
            "Automatic GRE conversion is not available. Enter the equivalent obtained from GMAC’s official comparison tool; do not enter your raw GRE total here.",
          )}
        {select(
          "Undergraduate grading scale",
          input.gpa.scale,
          [
            ["US4", "US / Canada · 4.0"],
            ["UK_CLASS", "UK degree classification"],
            ["DE", "Germany · 1.0–4.0"],
            ["FR20", "France · /20"],
            ["IN_CGPA10", "India CGPA · /10"],
            ["PCT", "Percentage"],
            ["OTHER", "Other / class standing"],
          ],
          (scale) => {
            setInput({ ...input, gpa: { scale: scale as Inputs["gpa"]["scale"] } });
            setRaw({ ...raw, gpa: scale === "UK_CLASS" ? "2:1" : "" });
            setTouched({});
          },
        )}
        {input.gpa.scale === "UK_CLASS"
          ? select(
              "Degree classification",
              raw.gpa,
              [
                ["first", "First"],
                ["2:1", "2:1"],
                ["2:2", "2:2"],
                ["third", "Third"],
              ],
              (gpa) => setRaw({ ...raw, gpa }),
            )
          : input.gpa.scale !== "OTHER"
            ? field(
                "gpa",
                "Undergraduate grade",
                "Conversions are approximate. Report your original grade on real applications.",
              )
            : null}
        {field(
          "rank",
          input.gpa.scale === "OTHER"
            ? "Class standing · top X%"
            : "Class standing · top X% (optional)",
        )}
      </>
    );
  else if (step === 2)
    content = (
      <>
        {field("years", "Work experience in years")}
        {level("progression", "Career progression", [
          "No progression yet",
          "One promotion or step up",
          "Multiple steps up",
          "Rapid advancement",
        ])}
        {level("scope", "Scope of responsibility", [
          "Individual contributor",
          "Led projects",
          "Led a small team",
          "Managed 5+ people, budget or P&L",
        ])}
        {level("impact", "Evidence of work impact", [
          "Not yet documented",
          "Qualitative impact",
          "Quantified impact",
          "Quantified and recognized impact",
        ])}
      </>
    );
  else if (step === 3)
    content = (
      <>
        {level("leadership", "Leadership beyond work", [
          "None yet",
          "Some mentoring or involvement",
          "Led a community or student initiative",
          "Sustained leadership with clear impact",
        ])}
        <label className="flex items-start gap-3 text-sm leading-6">
          <input
            type="checkbox"
            className="mt-1"
            checked={input.international === 1}
            onChange={(e) => setInput({ ...input, international: e.target.checked ? 1 : 0 })}
          />
          I have lived, studied or worked abroad, or worked in global teams
        </label>
      </>
    );
  else
    content = (
      <>
        {level("goalClarity", "Career goal clarity", [
          "Still unsure",
          "General direction",
          "Specific goal",
          "Specific goal linked to the program",
        ])}
        <fieldset>
          <legend className="text-sm font-bold">Your narrative evidence</legend>
          <div className="mt-4 space-y-4">
            {evidence.map((label, index) => (
              <label key={label} className="flex items-start gap-3 text-sm leading-6">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={checked[index] ?? false}
                  onChange={(e) =>
                    setChecked(checked.map((v, i) => (i === index ? e.target.checked : v)))
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {field("months", "Months to deadline (optional)")}
        <fieldset>
          <legend className="text-sm font-bold">Special considerations (optional)</legend>
          <div className="mt-4 space-y-3">
            {specialOptions.map((option) => (
              <label key={option} className="flex items-center gap-3 text-sm capitalize">
                <input
                  type="checkbox"
                  checked={input.special?.includes(option) ?? false}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      special: e.target.checked
                        ? [...(input.special ?? []), option]
                        : (input.special ?? []).filter((v) => v !== option),
                    })
                  }
                />
                {option === "scholarship" ? "Scholarship focus" : option}
              </label>
            ))}
          </div>
        </fieldset>
      </>
    );
  return (
    <div className="mx-auto max-w-4xl">
      {result ? (
        <ProfileResults
          input={result}
          onEdit={() => {
            setResult(null);
            setStep(0);
          }}
        />
      ) : (
        <>
          <ol aria-label="Evaluation progress" className="mb-8 grid grid-cols-5 gap-2">
            {steps.map((name, index) => (
              <li
                key={name}
                aria-current={index === step ? "step" : undefined}
                className={`border-t-2 pt-3 text-center text-xs leading-5 ${index === step ? "border-coral font-bold text-foreground" : "border-border text-muted-foreground"}`}
              >
                <span className="block">{index + 1}</span>
                {name}
              </li>
            ))}
          </ol>
          <h2 className="font-display text-4xl">{steps[step]}</h2>
          <p className="mt-3 text-xs text-muted-foreground">
            Step {step + 1} of 5 · Private, browser-only evaluation
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            noValidate
            className="mt-7"
          >
            <div className="grid gap-6">{content}</div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft /> Back
              </Button>
              <Button type="submit" disabled={!valid}>
                {step === 4 ? "Evaluate my profile" : "Next"}
                <ArrowRight />
              </Button>
            </div>
          </form>
          <p className="mt-6 text-xs leading-5 text-muted-foreground">
            Indicative only. Benchmarks and conversion assumptions are provisional and not
            calibrated against admissions outcomes. No inputs are stored or sent.
          </p>
        </>
      )}
    </div>
  );
}
