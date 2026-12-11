import { describe, expect, it } from "vitest";
import {
  bandOf,
  displayIndex,
  flags,
  gpaTo4,
  indicatorOf,
  interp,
  levers,
  overall,
  pillars,
  recommend,
  validateTestScore,
  validateEarlierEditionScore,
  validateAndConvertEarlierEditionScore,
  validateGpa,
  validateClassTopPct,
  validateWorkYears,
  validateSchools,
  validateMonths,
  type Inputs,
} from "@/lib/profile";
import { BENCH } from "@/lib/benchmarks";

const base: Inputs = {
  degree: "MBA",
  tier: "T25",
  schoolsCount: 3,
  test: { type: "GMAT_FOCUS", focusEquiv: 645 },
  gpa: { scale: "US4", value: 3.4 },
  workYears: 4,
  progression: 1,
  scope: 1,
  impact: 1,
  leadership: 1,
  international: 0,
  goalClarity: 1,
  narrativeChecklist: 1,
};

describe("v2 profile evaluator", () => {
  it("keeps all ten supplied tier benchmarks", () => {
    expect(Object.values(BENCH.MBA).map((b) => [b.muTest, b.sdTest, b.muGpa, b.sdGpa])).toEqual([
      [690, 35, 3.6, 0.25],
      [675, 40, 3.5, 0.3],
      [645, 45, 3.4, 0.3],
      [605, 50, 3.3, 0.35],
      [565, 55, 3.2, 0.4],
    ]);
    expect(Object.values(BENCH.MiM).map((b) => [b.muTest, b.sdTest, b.muGpa, b.sdGpa])).toEqual([
      [670, 40, 3.6, 0.25],
      [655, 45, 3.5, 0.3],
      [625, 50, 3.4, 0.3],
      [595, 55, 3.3, 0.35],
      [560, 60, 3.2, 0.4],
    ]);
  });
  it("uses the four specified pillars", () => {
    const p = pillars(base).p;
    expect(p.academic).toBeCloseTo(0.5);
    expect(p.professional).toBeCloseTo(0.5);
    expect(p.leadership).toBeCloseTo(0.7 / 3);
    expect(p.narrative).toBeCloseTo(0.5 / 3 + 0.5 / 4);
  });
  it("uses a weighted geometric mean with a .05 floor", () => {
    expect(
      overall({ academic: 0.8, professional: 0.6, leadership: 0.4, narrative: 0.2 }),
    ).toBeCloseTo(0.8 ** 0.35 * 0.6 ** 0.35 * 0.4 ** 0.1 * 0.2 ** 0.2);
    expect(overall({ academic: 0, professional: 0, leadership: 0, narrative: 0 })).toBeCloseTo(
      0.05,
    );
    expect(overall({ academic: 2, professional: 2, leadership: 2, narrative: 2 })).toBe(1);
  });
  it("penalizes MBA experience beyond the plateau", () => {
    expect(pillars({ ...base, workYears: 3 }).p.professional).toBe(
      pillars({ ...base, workYears: 7 }).p.professional,
    );
    expect(pillars({ ...base, workYears: 13 }).p.professional).toBeCloseTo(0.325);
    expect(pillars({ ...base, workYears: 0 }).p.professional).toBeCloseTo(0.2875);
  });
  it("uses the MiM experience curve", () => {
    expect(pillars({ ...base, degree: "MiM", workYears: 0 }).p.professional).toBeCloseTo(0.45);
    expect(pillars({ ...base, degree: "MiM", workYears: 0.5 }).p.professional).toBeCloseTo(0.5);
    expect(pillars({ ...base, degree: "MiM", workYears: 2 }).p.professional).toBeCloseTo(0.5);
    expect(pillars({ ...base, degree: "MiM", workYears: 6 }).p.professional).toBeCloseTo(0.325);
  });
  it.each([
    ["US4", 3.7, 3.7, 0],
    ["UK_CLASS", "first", 4, 0.2],
    ["UK_CLASS", "2:1", 3.5, 0.2],
    ["UK_CLASS", "2:2", 2.8, 0.2],
    ["UK_CLASS", "third", 2, 0.2],
    ["DE", 1.7, 3.3, 0.2],
    ["FR20", 14, 3.5, 0.2],
    ["IN_CGPA10", 8, 3.5, 0.2],
    ["PCT", 76, 3.5, 0.2],
  ] as const)("converts %s grade %s", (scale, value, expected, uncertainty) => {
    expect(gpaTo4({ scale, value })).toEqual({ gpa4: expected, uncertainty });
  });
  it("blends non-US class rank and retains conversion uncertainty", () => {
    expect(gpaTo4({ scale: "IN_CGPA10", value: 7, classTopPct: 10 })).toEqual({
      gpa4: 3.4,
      uncertainty: 0.15,
    });
    expect(gpaTo4({ scale: "OTHER", classTopPct: 25 })).toEqual({ gpa4: 3.5, uncertainty: 0.3 });
    expect(gpaTo4({ scale: "US4", value: 3, classTopPct: 5 }).gpa4).toBe(3);
  });
  it("interpolates between and clamps to anchors", () => {
    expect(
      interp(2, [
        [1, 4],
        [3, 2],
      ]),
    ).toBe(3);
    expect(
      interp(0, [
        [1, 4],
        [3, 2],
      ]),
    ).toBe(4);
    expect(
      interp(5, [
        [1, 4],
        [3, 2],
      ]),
    ).toBe(2);
  });
  it.each([
    [0.6, "Strong match"],
    [0.45, "Within range"],
    [0.3, "Stretch"],
    [0.299, "Significant gap"],
  ] as const)("maps band cutoff %s", (score, band) => expect(bandOf(score)).toBe(band));
  it.each([
    [0.65, "Strong"],
    [0.4, "Moderate"],
    [0.399, "Developing"],
  ] as const)("maps pillar cutoff %s", (score, indicator) =>
    expect(indicatorOf(score)).toBe(indicator),
  );
  it("rounds the index to five and varies the range with confidence", () => {
    expect(displayIndex(0.674, "High")).toEqual({ value: 65, low: 60, high: 70 });
    expect(displayIndex(0.674, "Medium")).toEqual({ value: 65, low: 55, high: 75 });
    expect(displayIndex(0.674, "Low")).toEqual({ value: 65, low: 50, high: 80 });
    expect(displayIndex(1, "High").high).toBe(100);
    const r = recommend(base);
    expect(r.band).toBe(bandOf(r.index.value / 100));
  });
  it("uses GPA alone when no test is available and reduces confidence", () => {
    const missing = { ...base, test: { type: "NONE" as const } };
    expect(pillars(missing).p.academic).toBeCloseTo(0.5);
    expect(recommend(missing)).toMatchObject({
      provisional: true,
      confidence: "Medium",
      flags: ["NO_TEST"],
    });
    expect(recommend({ ...missing, gpa: { scale: "OTHER", classTopPct: 25 } }).confidence).toBe(
      "Low",
    );
    expect(recommend({ ...base, gpa: { scale: "OTHER", classTopPct: 25 } }).confidence).toBe(
      "Medium",
    );
  });
  it.each([
    [1, 1, 199],
    [2, 3, 349],
    [3, 3, 349],
    [4, 5, 549],
    [5, 5, 549],
  ] as const)("sizes %s schools without score-based upselling", (schoolsCount, schools, price) => {
    expect(recommend({ ...base, schoolsCount }).applicationPrep).toEqual({ schools, price });
    expect(
      recommend({ ...base, schoolsCount, goalClarity: 0, narrativeChecklist: 0 }).applicationPrep,
    ).toEqual({ schools, price });
  });
  it("routes more than five schools to Custom", () => {
    expect(recommend({ ...base, schoolsCount: 6 })).toMatchObject({
      applicationPrep: null,
      custom: true,
      primaryCta: "custom",
    });
  });
  it("suggests mocks from tier, narrative and school count", () => {
    expect(recommend({ ...base, tier: "M7" }).interviewPrep).toEqual({ sessions: 4, price: 336 });
    expect(
      recommend({ ...base, schoolsCount: 1, goalClarity: 3, narrativeChecklist: 4 }).interviewPrep,
    ).toEqual({ sessions: 1, price: 99 });
    expect(
      recommend({ ...base, tier: "T15", goalClarity: 3, narrativeChecklist: 4 }).interviewPrep,
    ).toEqual({ sessions: 3, price: 257 });
  });
  it("nudges a stretch shortlist without altering its selected package", () => {
    const r = recommend({ ...base, tier: "M7", schoolsCount: 1 });
    expect(r.schoolsNudge).not.toBeNull();
    expect(r.applicationPrep).toEqual({ schools: 1, price: 199 });
  });
  it("routes significant structural gaps but not story-only gaps to Custom", () => {
    const weak = {
      ...base,
      test: { type: "GMAT_FOCUS" as const, focusEquiv: 205 },
      gpa: { scale: "US4" as const, value: 1 },
      goalClarity: 0 as const,
      narrativeChecklist: 0 as const,
    };
    expect(recommend(weak).customReasons).toContain("profile-building roadmap");
    const storyOnly = {
      ...base,
      test: { type: "GMAT_FOCUS" as const, focusEquiv: 805 },
      gpa: { scale: "US4" as const, value: 4 },
      leadership: 0 as const,
      goalClarity: 0 as const,
      narrativeChecklist: 0 as const,
    };
    expect(recommend(storyOnly).custom).toBe(false);
  });
  it("routes special cases and tight deadlines to Custom", () => {
    expect(recommend({ ...base, special: ["reapplicant", "scholarship"] }).custom).toBe(true);
    expect(recommend({ ...base, monthsToDeadline: 1 }).customReasons).toContain("tight deadline");
    expect(recommend({ ...base, monthsToDeadline: 1.5 }).customReasons).not.toContain(
      "tight deadline",
    );
  });
  it("qualifies the result with degree-specific work and GPA flags", () => {
    expect(flags({ ...base, workYears: 11 }, 3.4, false)).toContain("WX_HIGH_CONSIDER_EMBA");
    expect(flags({ ...base, workYears: 1 }, 3.4, false)).toContain(
      "WX_LOW_CONSIDER_DEFERRED_OR_MIM",
    );
    expect(flags({ ...base, degree: "MiM", workYears: 5 }, 3.4, false)).toContain(
      "WX_HIGH_CONSIDER_MBA",
    );
    expect(flags({ ...base, tier: "T15" }, 2.9, false)).toContain("LOW_GPA_ADDENDUM");
    expect(recommend({ ...base, workYears: 11 }).customReasons).toContain("program-fit review");
  });
  it("ranks at most three eligible what-if levers by weighted gain", () => {
    const result = levers(base);
    expect(result).toHaveLength(3);
    expect(result.every((l, i) => i === 0 || l.rank <= (result[i - 1]?.rank ?? 0))).toBe(true);
    expect(result.every((l) => l.delta >= 0)).toBe(true);
    expect(
      levers({
        ...base,
        narrativeChecklist: 4,
        goalClarity: 3,
        impact: 3,
        leadership: 3,
        test: { type: "GMAT_FOCUS", focusEquiv: 805 },
      }),
    ).toEqual([]);
  });
});

describe("profile input validation", () => {
  it("validates Earlier Edition directly through the selected test type", () => {
    expect(validateTestScore("GMAT_EARLIER", " 720 ")).toEqual({ ok: true, value: 720 });
    expect(validateTestScore("GMAT_EARLIER", "200").ok).toBe(true);
    expect(validateTestScore("GMAT_EARLIER", "800").ok).toBe(true);
    expect(validateTestScore("GMAT_EARLIER", "675")).toMatchObject({
      ok: false,
      code: "BAD_INCREMENT",
    });
    expect(validateTestScore("GMAT_EARLIER", "810")).toMatchObject({
      ok: false,
      code: "OUT_OF_RANGE",
    });
    expect(validateTestScore("GMAT_EARLIER", "7200")).toMatchObject({
      ok: false,
      code: "BAD_LENGTH",
    });
  });
  it("retains the selected edition, original 720 score and linked 665–675 range", () => {
    const conversion = validateAndConvertEarlierEditionScore("720");
    expect(conversion.ok).toBe(true);
    if (!conversion.ok) throw new Error("Expected a valid conversion");
    expect(conversion.value.testInput).toEqual({
      type: "GMAT_EARLIER",
      legacyScore: 720,
      focusEquiv: 675,
      focusRange: { min: 665, max: 675 },
    });
  });
  it("scores a converted earlier-edition input identically to Focus 675", () => {
    const conversion = validateAndConvertEarlierEditionScore("720");
    if (!conversion.ok) throw new Error("Expected a valid conversion");
    const earlier = { ...base, test: conversion.value.testInput };
    const focus = { ...base, test: { type: "GMAT_FOCUS" as const, focusEquiv: 675 } };
    expect(pillars(earlier)).toEqual(pillars(focus));
    expect(recommend(earlier)).toEqual(recommend(focus));
    expect(earlier.test.legacyScore).toBe(720);
  });
  it.each([
    ["", "EMPTY"],
    ["67", "TOO_SHORT"],
    ["6750", "TOO_LONG"],
    ["675.5", "NOT_DIGITS"],
    ["abc", "NOT_DIGITS"],
    ["0675", "LEADING_ZERO"],
    ["815", "OUT_OF_RANGE"],
    ["195", "OUT_OF_RANGE"],
    ["670", "LOOKS_EARLIER_EDITION"],
    ["666", "BAD_INCREMENT"],
  ])("rejects Focus input %s as %s", (raw, code) =>
    expect(validateTestScore("GMAT_FOCUS", raw)).toMatchObject({ ok: false, code }),
  );
  it("accepts only valid Focus increments and trims surrounding spaces", () => {
    expect(validateTestScore("GMAT_FOCUS", " 655 ")).toEqual({ ok: true, value: 655 });
    expect(validateTestScore("GMAT_FOCUS", "205").ok).toBe(true);
    expect(validateTestScore("GMAT_FOCUS", "805").ok).toBe(true);
  });
  it("validates GRE totals independently of Focus equivalents", () => {
    expect(validateTestScore("GRE", "260").ok).toBe(true);
    expect(validateTestScore("GRE", "340").ok).toBe(true);
    expect(validateTestScore("GRE", "259").ok).toBe(false);
    expect(validateTestScore("GRE", "341").ok).toBe(false);
  });
  it("validates and converts legacy scores via the supplied concordance", () => {
    expect(validateEarlierEditionScore("705").ok).toBe(false);
    expect(validateEarlierEditionScore("190").ok).toBe(false);
    expect(validateAndConvertEarlierEditionScore("720")).toMatchObject({
      ok: true,
      value: { focusEquivalent: 675, focusRange: { min: 665, max: 675 } },
    });
    expect(validateAndConvertEarlierEditionScore("760")).toMatchObject({
      ok: true,
      value: { focusEquivalent: 725, focusRange: { min: 715, max: 735 } },
    });
    expect(validateAndConvertEarlierEditionScore("800")).toMatchObject({
      ok: true,
      value: { focusEquivalent: 805 },
    });
  });
  it.each([
    ["US4", "4", "4.01"],
    ["DE", "1", "0.9"],
    ["FR20", "20", "20.1"],
    ["IN_CGPA10", "10", "10.1"],
    ["PCT", "100", "100.1"],
  ] as const)("validates %s grade bounds", (scale, good, bad) => {
    expect(validateGpa(scale, good).ok).toBe(true);
    expect(validateGpa(scale, bad).ok).toBe(false);
  });
  it("limits GPA decimal places", () => {
    expect(validateGpa("US4", "3.456").ok).toBe(false);
    expect(validateGpa("PCT", "76.12").ok).toBe(false);
  });
  it("validates class standing as a whole percentage from 1 to 100", () => {
    expect(validateClassTopPct("1").ok).toBe(true);
    expect(validateClassTopPct("100").ok).toBe(true);
    for (const raw of ["0", "101", "3.5"]) expect(validateClassTopPct(raw).ok).toBe(false);
  });
  it("validates work years from 0 to 40 with one decimal", () => {
    expect(validateWorkYears("0").ok).toBe(true);
    expect(validateWorkYears("40").ok).toBe(true);
    for (const raw of ["41", "1.25", "-1"]) expect(validateWorkYears(raw).ok).toBe(false);
  });
  it("validates whole school counts from 1 to 10", () => {
    expect(validateSchools("1").ok).toBe(true);
    expect(validateSchools("10").ok).toBe(true);
    for (const raw of ["0", "11", "1.5"]) expect(validateSchools(raw).ok).toBe(false);
  });
  it("validates months from 0 to 24 with one decimal", () => {
    expect(validateMonths("0").ok).toBe(true);
    expect(validateMonths("24").ok).toBe(true);
    for (const raw of ["25", "1.25"]) expect(validateMonths(raw).ok).toBe(false);
  });
});
