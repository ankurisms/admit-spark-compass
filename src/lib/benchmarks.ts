import type { Degree, Tier } from "./profile";
// ---------- Benchmarks: PLACEHOLDERS, NOT SOURCED. Replace from each tier's latest class profiles ----------
// sigma = IQR / 1.35 ; keep source + date next to every row.
export const BENCH: Record<
  Degree,
  Record<Tier, { muTest: number; sdTest: number; muGpa: number; sdGpa: number }>
> = {
  MBA: {
    M7: { muTest: 690, sdTest: 35, muGpa: 3.6, sdGpa: 0.25 },
    T15: { muTest: 675, sdTest: 40, muGpa: 3.5, sdGpa: 0.3 },
    T25: { muTest: 645, sdTest: 45, muGpa: 3.4, sdGpa: 0.3 },
    T50: { muTest: 605, sdTest: 50, muGpa: 3.3, sdGpa: 0.35 },
    Regional: { muTest: 565, sdTest: 55, muGpa: 3.2, sdGpa: 0.4 },
  },
  MiM: {
    M7: { muTest: 670, sdTest: 40, muGpa: 3.6, sdGpa: 0.25 },
    T15: { muTest: 655, sdTest: 45, muGpa: 3.5, sdGpa: 0.3 },
    T25: { muTest: 625, sdTest: 50, muGpa: 3.4, sdGpa: 0.3 },
    T50: { muTest: 595, sdTest: 55, muGpa: 3.3, sdGpa: 0.35 },
    Regional: { muTest: 560, sdTest: 60, muGpa: 3.2, sdGpa: 0.4 },
  },
};
