import { describe, expect, it } from "vitest";
import { APPLICATION_PACKAGES, calculateInterviewTotal, calculatePackageTotal } from "@/lib/pricing";

describe("NailAdmits pricing", () => {
  it("charges exactly $149, $349, and $549 for 1, 3, and 5 schools", () => {
    expect(APPLICATION_PACKAGES.map((item) => [item.schools, item.price])).toEqual([[1, 149], [3, 349], [5, 549]]);
  });

  it("charges $99 for the first mock and $79 for every additional session", () => {
    expect(calculateInterviewTotal(1)).toBe(99);
    expect(calculateInterviewTotal(2)).toBe(178);
    expect(calculateInterviewTotal(4)).toBe(336);
  });

  it("combines three schools and three interview sessions into a $606 total", () => {
    expect(calculatePackageTotal(3, 3)).toBe(606);
  });

  it("does not charge for interview sessions when application prep only is selected", () => {
    expect(calculatePackageTotal(1, 0)).toBe(149);
  });
});
