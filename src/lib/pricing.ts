export const APPLICATION_PACKAGES = [
  {
    schools: 1,
    price: 199,
    name: "The Focus",
    description: "One school. One sharp, cohesive application.",
  },
  {
    schools: 3,
    price: 349,
    name: "The Shortlist",
    description: "A balanced three-school strategy with a consistent story.",
  },
  {
    schools: 5,
    price: 549,
    name: "The Ambition",
    description: "Five tailored applications built around one clear narrative.",
  },
] as const;

export const INTERVIEW_PRICING = { first: 99, additional: 79 } as const;
export const INTERVIEW_SESSION_OPTIONS = [1, 2, 3, 4, 5] as const;
export const DEFAULT_APPLICATION_SCHOOLS: SchoolCount = 3;
export const DEFAULT_INTERVIEW_SESSIONS = 1;

export type SchoolCount = (typeof APPLICATION_PACKAGES)[number]["schools"];

export function calculateInterviewTotal(sessions: number) {
  if (!Number.isInteger(sessions) || sessions < 0)
    throw new Error("Sessions must be a non-negative integer");
  if (sessions === 0) return 0;
  return INTERVIEW_PRICING.first + (sessions - 1) * INTERVIEW_PRICING.additional;
}

export function calculatePackageTotal(schools: SchoolCount, interviewSessions: number) {
  const selected = APPLICATION_PACKAGES.find((item) => item.schools === schools);
  if (!selected) throw new Error("Choose a 1, 3, or 5 school package");
  return selected.price + calculateInterviewTotal(interviewSessions);
}
