import { describe, expect, it } from "vitest";
import {
  calculateScore,
  estimatePercentile,
  GMAT_TESTS,
  ordinalSuffix,
  selectNextQuestion,
  updateTheta,
  type GmatResponse,
} from "@/lib/gmat";

const correctResponses = (type: "micro" | "mini"): GmatResponse[] =>
  GMAT_TESTS[type].bank.map((question) => ({
    questionId: question.id,
    selectedIndex: question.correctIndex,
  }));
describe("GMAT diagnostic rules", () => {
  it("keeps the Micro test at 10 questions and 15 minutes", () => {
    expect(GMAT_TESTS.micro.bank).toHaveLength(10);
    expect(GMAT_TESTS.micro.minutes).toBe(15);
  });

  it("keeps the Mini test at 24 questions and 40 minutes", () => {
    expect(GMAT_TESTS.mini.bank).toHaveLength(24);
    expect(GMAT_TESTS.mini.minutes).toBe(40);
  });

  it("scores a perfect Micro run at 805 and an empty run at 205", () => {
    expect(calculateScore("micro", correctResponses("micro"))).toBe(805);
    expect(calculateScore("micro", [])).toBe(205);
  });

  it("scores a perfect Mini run at 805 and an empty run at the 245 Mini floor", () => {
    expect(calculateScore("mini", correctResponses("mini"))).toBe(805);
    expect(calculateScore("mini", [])).toBe(245);
  });

  it("maps a perfect score to the 100th percentile", () => {
    expect(estimatePercentile(805)).toBe(100);
  });

  it("formats percentile labels with the correct ordinal suffix", () => {
    expect(ordinalSuffix(1)).toBe("st");
    expect(ordinalSuffix(2)).toBe("nd");
    expect(ordinalSuffix(3)).toBe("rd");
    expect(ordinalSuffix(11)).toBe("th");
    expect(ordinalSuffix(100)).toBe("th");
  });

  it("starts the Micro test with the fixed Quant then Verbal calibration pair", () => {
    const first = selectNextQuestion("micro", [], 0);
    expect(first?.id).toBe(1);
    const second = selectNextQuestion("micro", [{ questionId: 1, selectedIndex: 0 }], -0.8);
    expect(second?.id).toBe(7);
    expect(second?.section).toBe("Verbal");
  });

  it("selects a harder next Quant item after strong calibration answers", () => {
    const bank = GMAT_TESTS.micro.bank;
    const first = bank.find((question) => question.id === 1)!;
    const second = bank.find((question) => question.id === 7)!;
    const strongResponses = [
      { questionId: 1, selectedIndex: first.correctIndex },
      { questionId: 7, selectedIndex: second.correctIndex },
    ];
    const weakResponses = [
      { questionId: 1, selectedIndex: 0 },
      { questionId: 7, selectedIndex: 0 },
    ];
    const strongTheta = updateTheta(updateTheta(0, first, true), second, true);
    const weakTheta = updateTheta(updateTheta(0, first, false), second, false);
    expect(selectNextQuestion("micro", strongResponses, strongTheta)?.id).toBe(2);
    expect(selectNextQuestion("micro", weakResponses, weakTheta)?.id).toBe(3);
  });

  it("counts unanswered questions in the denominator instead of rewarding an early timeout", () => {
    const first = GMAT_TESTS.micro.bank[0]!;
    const score = calculateScore("micro", [
      { questionId: first.id, selectedIndex: first.correctIndex },
    ]);
    expect(score).toBe(275);
    expect(score).toBeLessThan(805);
  });
});
