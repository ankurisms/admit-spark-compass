import { describe, expect, it } from "vitest";
import { evaluateProfile } from "@/lib/profile";

describe("profile evaluator", () => {
  it("caps a maximum-strength MBA profile at 100 and marks it top-tier", () => {
    const result = evaluateProfile({ degree: "MBA", gmat: 805, gpa: 4, experience: 6, story: 3 });
    expect(result.score).toBe(100);
    expect(result.tier).toBe("Top-tier readiness");
  });

  it("uses the two-year experience cap for MiM and MiF profiles", () => {
    const base = { gmat: 655, gpa: 3.4, experience: 2, story: 2 as const };
    expect(evaluateProfile({ ...base, degree: "MiM" }).score).toBe(evaluateProfile({ ...base, degree: "MiM", experience: 10 }).score);
    expect(evaluateProfile({ ...base, degree: "MiF", experience: 10 }).score).toBe(evaluateProfile({ ...base, degree: "MiF" }).score);
  });

  it("recommends a diagnostic when the test score is below 645", () => {
    const result = evaluateProfile({ degree: "MBA", gmat: 605, gpa: 3.4, experience: 4, story: 2 });
    expect(result.nextSteps[0]).toContain("free GMAT diagnostic");
  });

  it("treats 645 and above as application-ready", () => {
    const result = evaluateProfile({ degree: "MBA", gmat: 645, gpa: 3.4, experience: 4, story: 2 });
    expect(result.nextSteps[0]).toContain("application-ready");
  });
});
