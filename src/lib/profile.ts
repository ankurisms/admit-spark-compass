import { BENCH } from "./benchmarks";
import { APPLICATION_PACKAGES, calculateInterviewTotal } from "./pricing";
export {
  convertEarlierEditionScore,
  validateAndConvertEarlierEditionScore,
  earlierToFocus,
} from "./concordance";
export type Degree = "MBA" | "MiM";
export type Tier = "M7" | "T15" | "T25" | "T50" | "Regional";
export type GpaScale = "US4" | "UK_CLASS" | "DE" | "FR20" | "IN_CGPA10" | "PCT" | "OTHER";
export type TestType = "GMAT_FOCUS" | "GMAT_EARLIER" | "GRE" | "NONE";

export interface Inputs {
  degree: Degree;
  tier: Tier;
  schoolsCount: number; // 1..n (n > 5 -> Custom)
  test: {
    type: TestType;
    focusEquiv?: number;
    legacyScore?: number;
    focusRange?: { min: number; max: number };
  }; // Retain original GMAT data; score using the Focus equivalent.
  gpa: { scale: GpaScale; value?: number | string; classTopPct?: number };
  workYears: number;
  progression: 0 | 1 | 2 | 3;
  scope: 0 | 1 | 2 | 3;
  impact: 0 | 1 | 2 | 3;
  leadership: 0 | 1 | 2 | 3;
  international: 0 | 1;
  goalClarity: 0 | 1 | 2 | 3;
  narrativeChecklist: 0 | 1 | 2 | 3 | 4;
  monthsToDeadline?: number;
  special?: ("reapplicant" | "scholarship" | "other")[];
}

// ---------- helpers ----------
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

// Standard normal CDF (Abramowitz & Stegun 7.1.26 erf approximation)
export function phi(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erf = 1 - poly * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

// Piecewise-linear interpolation; pts sorted by ascending x; clamps at the ends
export function interp(x: number, pts: [number, number][]): number {
  const first = pts[0];
  if (!first) throw new Error("Interpolation requires at least one anchor");
  if (x <= first[0]) return first[1];
  let previous = first;
  for (const point of pts.slice(1)) {
    if (x <= point[0])
      return (
        previous[1] + ((point[1] - previous[1]) * (x - previous[0])) / (point[0] - previous[0])
      );
    previous = point;
  }
  return previous[1];
}

// ---------- GPA -> 4.0 equivalent (approximate; verify anchors against GMAC's table) ----------
const UK: Record<string, number> = { first: 4.0, "2:1": 3.5, "2:2": 2.8, third: 2.0 };
const DE: [number, number][] = [
  [1.0, 4.0],
  [1.3, 3.7],
  [1.7, 3.3],
  [2.0, 3.0],
  [2.3, 2.7],
  [2.7, 2.3],
  [3.0, 2.0],
  [4.0, 1.0],
];
const FR: [number, number][] = [
  [8, 1.5],
  [10, 2.0],
  [12, 3.0],
  [14, 3.5],
  [16, 4.0],
];
const RANK: [number, number][] = [
  [5, 3.9],
  [10, 3.8],
  [25, 3.5],
  [50, 3.0],
  [100, 2.5],
]; // top X% -> 4.0 equiv (placeholder)

export function gpaTo4(g: Inputs["gpa"]): { gpa4: number; uncertainty: number } {
  let conv = 3.0;
  let u = 0.2; // extra spread for non-US scales
  switch (g.scale) {
    case "US4":
      conv = Number(g.value);
      u = 0;
      break;
    case "UK_CLASS":
      conv = UK[String(g.value)] ?? 3.0;
      break;
    case "DE":
      conv = interp(Number(g.value), DE);
      break;
    case "FR20":
      conv = interp(Number(g.value), FR);
      break;
    case "IN_CGPA10":
      conv = clamp(3.0 + 0.5 * (Number(g.value) - 7), 1.5, 4.0);
      break;
    case "PCT":
      conv = clamp(3.0 + 0.5 * (Number(g.value) / 9.5 - 7), 1.5, 4.0);
      break;
    case "OTHER":
      conv = g.classTopPct != null ? interp(g.classTopPct, RANK) : 3.0;
      u = 0.3;
      break;
  }
  if (g.classTopPct != null && g.scale !== "US4" && g.scale !== "OTHER") {
    conv = 0.5 * conv + 0.5 * interp(g.classTopPct, RANK);
    u = 0.15;
  }
  return { gpa4: clamp(conv, 1.0, 4.0), uncertainty: u };
}

// Work-experience fit curves (years -> fit), placeholders
const WX: Record<Degree, [number, number][]> = {
  MBA: [
    [0, 0.15],
    [1.5, 0.35],
    [3, 1.0],
    [7, 1.0],
    [10, 0.6],
    [13, 0.3],
  ],
  MiM: [
    [0, 0.8],
    [0.5, 1.0],
    [2, 1.0],
    [4, 0.6],
    [6, 0.3],
  ],
};

// ---------- scoring ----------
export interface Pillars {
  academic: number;
  professional: number;
  leadership: number;
  narrative: number;
}
export const WEIGHTS = { academic: 0.35, professional: 0.35, leadership: 0.1, narrative: 0.2 };
const FLOOR = 0.05;

export function pillars(i: Inputs): {
  p: Pillars;
  testMissing: boolean;
  gpa4: number;
  gpaU: number;
} {
  const b = BENCH[i.degree][i.tier];
  const { gpa4, uncertainty } = gpaTo4(i.gpa);
  const gpaSd = Math.sqrt(b.sdGpa ** 2 + uncertainty ** 2);
  const gpaFit = phi((gpa4 - b.muGpa) / gpaSd);

  const testMissing = i.test.type === "NONE" || i.test.focusEquiv == null;
  const focus = i.test.focusEquiv;
  const testFit = testMissing || focus == null ? null : phi((focus - b.muTest) / b.sdTest);
  const academic = testFit == null ? gpaFit : 0.6 * testFit + 0.4 * gpaFit;

  const wxFit = interp(i.workYears, WX[i.degree]);
  const professional =
    0.25 * wxFit + 0.25 * (i.progression / 3) + 0.25 * (i.scope / 3) + 0.25 * (i.impact / 3);
  const leadership = 0.7 * (i.leadership / 3) + 0.3 * i.international;
  const narrative = 0.5 * (i.goalClarity / 3) + 0.5 * (i.narrativeChecklist / 4);

  return {
    p: { academic, professional, leadership, narrative },
    testMissing,
    gpa4,
    gpaU: uncertainty,
  };
}

export function overall(p: Pillars): number {
  const f = (x: number) => Math.log(Math.max(FLOOR, Math.min(1, x)));
  return Math.exp(
    WEIGHTS.academic * f(p.academic) +
      WEIGHTS.professional * f(p.professional) +
      WEIGHTS.leadership * f(p.leadership) +
      WEIGHTS.narrative * f(p.narrative),
  );
}

export type Band = "Strong match" | "Within range" | "Stretch" | "Significant gap";
export const bandOf = (s: number): Band =>
  s >= 0.6 ? "Strong match" : s >= 0.45 ? "Within range" : s >= 0.3 ? "Stretch" : "Significant gap";

// ---------- levers (what-if) ----------
export function levers(i: Inputs) {
  const base = overall(pillars(i).p);
  const tries: {
    id: string;
    label: string;
    effort: number;
    apply: (x: Inputs) => Inputs;
    ok: (x: Inputs) => boolean;
  }[] = [
    {
      id: "narrative",
      label: "Sharpen goals and prepare 3 measurable stories",
      effort: 1.0,
      ok: (x) => x.narrativeChecklist < 4 || x.goalClarity < 3,
      apply: (x) => ({ ...x, narrativeChecklist: 4, goalClarity: 3 }),
    },
    {
      id: "impact",
      label: "Quantify and document your work impact",
      effort: 0.7,
      ok: (x) => x.impact < 3,
      apply: (x) => ({ ...x, impact: Math.min(3, x.impact + 1) as Inputs["impact"] }),
    },
    {
      id: "test",
      label: "Retake the test (+30 points)",
      effort: 0.5,
      ok: (x) =>
        x.test.type !== "NONE" &&
        x.test.focusEquiv != null &&
        x.test.focusEquiv < BENCH[x.degree][x.tier].muTest + BENCH[x.degree][x.tier].sdTest,
      apply: (x) => ({
        ...x,
        test: { type: "GMAT_FOCUS", focusEquiv: Math.min(805, (x.test.focusEquiv ?? 0) + 30) },
      }),
    },
    {
      id: "leadership",
      label: "Add leadership or community responsibility",
      effort: 0.4,
      ok: (x) => x.leadership < 3,
      apply: (x) => ({ ...x, leadership: Math.min(3, x.leadership + 1) as Inputs["leadership"] }),
    },
  ];
  return tries
    .filter((t) => t.ok(i))
    .map((t) => ({
      id: t.id,
      label: t.label,
      delta: overall(pillars(t.apply(i)).p) - base,
      rank: (overall(pillars(t.apply(i)).p) - base) * t.effort,
    }))
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 3)
    .map((l) => ({
      ...l,
      gain: l.delta >= 0.06 ? "High" : l.delta >= 0.03 ? "Moderate" : "Small",
    }));
}

// ---------- flags ----------
export function flags(i: Inputs, gpa4: number, testMissing: boolean): string[] {
  const f: string[] = [];
  if (testMissing) f.push("NO_TEST");
  if (i.degree === "MBA" && i.workYears > 10) f.push("WX_HIGH_CONSIDER_EMBA");
  if (i.degree === "MBA" && i.workYears < 1.5) f.push("WX_LOW_CONSIDER_DEFERRED_OR_MIM");
  if (i.degree === "MiM" && i.workYears > 4) f.push("WX_HIGH_CONSIDER_MBA");
  if (gpa4 < 3.0 && (i.tier === "M7" || i.tier === "T15")) f.push("LOW_GPA_ADDENDUM");
  if (i.monthsToDeadline != null && i.monthsToDeadline < 1.5 && i.schoolsCount >= 3)
    f.push("TIGHT_DEADLINE");
  return f;
}

// ---------- recommendations / packaging ----------
export const APP_PRICE = Object.fromEntries(
  APPLICATION_PACKAGES.map(({ schools, price }) => [schools, price]),
) as Record<1 | 3 | 5, number>;
export const interviewPrice = (n: number) => calculateInterviewTotal(Math.max(1, n));

export type Confidence = "High" | "Medium" | "Low";
// Display index: overall x 100, rounded to the nearest 5, shown with a range that widens as confidence falls.
export function displayIndex(overallScore: number, confidence: Confidence) {
  const value = Math.round(overallScore * 20) * 5;
  const half = confidence === "High" ? 5 : confidence === "Medium" ? 10 : 15;
  return { value, low: Math.max(0, value - half), high: Math.min(100, value + half) };
}

export function recommend(i: Inputs) {
  const { p, testMissing, gpa4 } = pillars(i);
  const score = overall(p);
  const confidence: Confidence =
    testMissing && i.gpa.scale === "OTHER"
      ? "Low"
      : testMissing || i.gpa.scale === "OTHER"
        ? "Medium"
        : "High";
  const index = displayIndex(score, confidence);
  const band = bandOf(index.value / 100); // band is taken from the rounded index so the two always agree
  const fl = flags(i, gpa4, testMissing);

  const appSize: 1 | 3 | 5 | null =
    i.schoolsCount <= 1 ? 1 : i.schoolsCount <= 3 ? 3 : i.schoolsCount <= 5 ? 5 : null;
  const sessions = Math.min(
    5,
    1 +
      Number(i.tier === "M7" || i.tier === "T15") +
      Number(p.narrative < 0.4) +
      Number(i.schoolsCount >= 3),
  );

  // Protective nudge only (never an automatic upsell): a thin application list is risky for a stretch profile.
  const schoolsNudge =
    (band === "Stretch" || band === "Significant gap") && i.schoolsCount <= 2
      ? "Consider 3 schools, with at least one a tier below your target, to spread risk."
      : null;

  const customReasons: string[] = [];
  // Only route to Custom for gaps the standard packages cannot fix quickly (academic / professional),
  // not for narrative or leadership gaps, which application prep addresses directly.
  const structuralGap = p.academic < 0.25 || p.professional < 0.3;
  if (band === "Significant gap" && structuralGap && !testMissing)
    customReasons.push("profile-building roadmap");
  if (fl.includes("WX_HIGH_CONSIDER_EMBA") || fl.includes("WX_HIGH_CONSIDER_MBA"))
    customReasons.push("program-fit review");
  if (appSize === null) customReasons.push("more than 5 schools");
  if (fl.includes("TIGHT_DEADLINE")) customReasons.push("tight deadline");
  if (i.special?.length) customReasons.push(i.special.join(", "));
  const custom = customReasons.length > 0;

  return {
    pillars: p,
    score,
    index,
    band,
    provisional: testMissing,
    flags: fl,
    confidence,
    applicationPrep: appSize ? { schools: appSize, price: APP_PRICE[appSize] } : null,
    schoolsNudge,
    interviewPrep: { sessions, price: interviewPrice(sessions) },
    custom,
    customReasons,
    primaryCta: custom ? "custom" : "packages",
    levers: levers(i),
  };
}

// ---------- pillar indicators (display) ----------
export type Indicator = "Strong" | "Moderate" | "Developing";
export const indicatorOf = (x: number): Indicator =>
  x >= 0.65 ? "Strong" : x >= 0.4 ? "Moderate" : "Developing";

// ---------- input validation ----------
export type Check = { ok: true; value: number } | { ok: false; code: string; message: string };
const fail = (code: string, message: string): Check => ({ ok: false, code, message });

// raw = exactly what the user typed. Do not hard-truncate in the UI (maxLength 4 at most),
// so that "too many digits" can be reported instead of silently cut.
export function validateTestScore(type: Exclude<TestType, "NONE">, raw: string): Check {
  if (type === "GMAT_EARLIER") return validateEarlierEditionScore(raw);
  const t = raw.trim();
  if (t === "") return fail("EMPTY", "Enter your total score.");
  if (!/^\d+$/.test(t))
    return fail("NOT_DIGITS", "Use digits only: no decimals, letters, spaces or symbols.");
  if (t.startsWith("0")) return fail("LEADING_ZERO", "Remove the leading zero.");
  if (t.length < 3) return fail("TOO_SHORT", "Total scores have 3 digits (for example 645).");
  if (t.length > 3)
    return fail("TOO_LONG", "Too many digits. Total scores have 3 digits (for example 645).");
  const n = Number(t);
  if (type === "GMAT_FOCUS") {
    if (n < 205 || n > 805)
      return fail("OUT_OF_RANGE", "GMAT Focus total scores range from 205 to 805.");
    if (n % 10 !== 5) {
      return n % 10 === 0
        ? fail(
            "LOOKS_EARLIER_EDITION",
            "GMAT Focus scores end in 5 (for example 645). Select GMAT (Earlier Edition) to enter a score ending in 0.",
          )
        : fail(
            "BAD_INCREMENT",
            "GMAT Focus scores move in steps of 10 and end in 5 (for example 645, 655).",
          );
    }
  } else if (type === "GRE") {
    if (n < 260 || n > 340)
      return fail("OUT_OF_RANGE", "GRE total scores (Verbal + Quant) range from 260 to 340.");
  }
  return { ok: true, value: n };
}

// Helper for applicants who still hold a valid pre-2024 score (valid 5 years from test date, i.e. until early 2029).
export function validateEarlierEditionScore(raw: string): Check {
  const t = raw.trim();
  if (t === "") return fail("EMPTY", "Enter your earlier-edition total score.");
  if (!/^\d+$/.test(t))
    return fail("NOT_DIGITS", "Use digits only: no decimals, letters, spaces or symbols.");
  if (t.length !== 3) return fail("BAD_LENGTH", "Total scores have 3 digits (for example 700).");
  const n = Number(t);
  if (n < 200 || n > 800)
    return fail("OUT_OF_RANGE", "Earlier-edition GMAT total scores range from 200 to 800.");
  if (n % 10 !== 0)
    return fail(
      "BAD_INCREMENT",
      "Earlier-edition scores end in 0 (for example 700). A score ending in 5 is a GMAT Focus score.",
    );
  return { ok: true, value: n };
}

function num(raw: string, min: number, max: number, label: string, maxDecimals = 2): Check {
  const t = raw.trim();
  if (t === "") return fail("EMPTY", `Enter your ${label}.`);
  if (!/^\d+(\.\d+)?$/.test(t)) return fail("NOT_NUMBER", `Enter ${label} as a number.`);
  const dec = t.includes(".") ? (t.split(".")[1]?.length ?? 0) : 0;
  if (dec > maxDecimals)
    return fail(
      "TOO_MANY_DECIMALS",
      `Use at most ${maxDecimals} decimal place${maxDecimals === 1 ? "" : "s"}.`,
    );
  const n = Number(t);
  if (n < min || n > max)
    return fail(
      "OUT_OF_RANGE",
      `${label.charAt(0).toUpperCase()}${label.slice(1)} must be between ${min} and ${max}.`,
    );
  return { ok: true, value: n };
}

export function validateGpa(scale: GpaScale, raw: string): Check {
  switch (scale) {
    case "US4":
      return num(raw, 0, 4.0, "GPA (4.0 scale)");
    case "DE":
      return num(raw, 1.0, 4.0, "German grade (1.0 is best; 4.0 is the pass mark)");
    case "FR20":
      return num(raw, 0, 20, "grade out of 20");
    case "IN_CGPA10":
      return num(raw, 0, 10, "CGPA (out of 10)");
    case "PCT":
      return num(raw, 0, 100, "percentage", 1);
    default:
      return fail("NA", "Pick a scale, or give your class standing (top X%).");
  }
}
export const validateClassTopPct = (raw: string): Check =>
  num(raw, 1, 100, "class standing (top X%)", 0);
export const validateWorkYears = (raw: string): Check =>
  num(raw, 0, 40, "years of work experience", 1);
export const validateSchools = (raw: string): Check => num(raw, 1, 10, "number of schools", 0);
export const validateMonths = (raw: string): Check => num(raw, 0, 24, "months to deadline", 1);
