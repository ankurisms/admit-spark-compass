import questionData from "@/data/gmat-questions.json";

export type TestType = "micro" | "mini";
export type Section = "Quant" | "Verbal";

export interface GmatQuestion {
  id: number;
  section: Section;
  difficulty: number;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GmatResponse {
  questionId: number;
  selectedIndex: number | null;
}

const banks = questionData as unknown as Record<"microTest" | "miniTest", GmatQuestion[]>;

export const GMAT_TESTS: Record<
  TestType,
  { title: string; shortTitle: string; minutes: number; bank: GmatQuestion[]; floor: number }
> = {
  micro: {
    title: "GMAT Micro Test",
    shortTitle: "Micro",
    minutes: 15,
    bank: banks.microTest,
    floor: 205,
  },
  mini: {
    title: "GMAT Mini Test",
    shortTitle: "Mini",
    minutes: 40,
    bank: banks.miniTest,
    floor: 245,
  },
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function updateTheta(theta: number, question: GmatQuestion, correct: boolean) {
  const movement = 0.6 * (question.difficulty / 3);
  return clamp(theta + (correct ? movement : -movement), -3, 3);
}

export function selectNextQuestion(
  type: TestType,
  responses: GmatResponse[],
  theta: number,
): GmatQuestion | null {
  const { bank } = GMAT_TESTS[type];
  const used = new Set(responses.map((response) => response.questionId));
  const calibration = type === "micro" ? [1, 7] : [1, 13];

  for (const id of calibration) {
    const question = bank.find((item) => item.id === id);
    if (question && !used.has(id)) return question;
  }

  const remaining = bank.filter((question) => !used.has(question.id));
  if (remaining.length === 0) return null;

  const answered = responses
    .map((response) => bank.find((question) => question.id === response.questionId))
    .filter((question): question is GmatQuestion => Boolean(question));
  const quantCount = answered.filter((question) => question.section === "Quant").length;
  const verbalCount = answered.length - quantCount;
  let pool = remaining;

  if (quantCount < verbalCount) {
    pool = remaining.filter((question) => question.section === "Quant");
  } else if (verbalCount < quantCount) {
    pool = remaining.filter((question) => question.section === "Verbal");
  }

  const target = clamp(3 + theta, 1, 5);
  return (
    [...pool].sort(
      (a, b) =>
        Math.abs(a.difficulty - target) - Math.abs(b.difficulty - target) ||
        b.difficulty - a.difficulty ||
        a.id - b.id,
    )[0] ?? null
  );
}

export function calculateScore(type: TestType, responses: GmatResponse[]) {
  const { bank, floor } = GMAT_TESTS[type];
  const weight = (question: GmatQuestion) =>
    question.difficulty * (question.section === "Verbal" ? 1.75 : 1);
  const maximum = bank.reduce((total, question) => total + weight(question), 0);
  const earned = responses.reduce((total, response) => {
    const question = bank.find((item) => item.id === response.questionId);
    if (!question || response.selectedIndex !== question.correctIndex) return total;
    return total + weight(question);
  }, 0);
  const fraction = maximum > 0 ? earned / maximum : 0;
  const raw = floor + Math.pow(fraction, 0.85) * (805 - floor);
  return clamp(Math.round(raw / 5) * 5, floor, 805);
}

const PERCENTILES: Array<[number, number]> = [
  [205, 0],
  [305, 1],
  [405, 7],
  [455, 17],
  [505, 36],
  [545, 55],
  [585, 70],
  [605, 78],
  [645, 88],
  [665, 92],
  [685, 96],
  [705, 98],
  [725, 99],
  [745, 99.5],
  [805, 100],
];

export function estimatePercentile(score: number) {
  for (let index = 0; index < PERCENTILES.length - 1; index += 1) {
    const current = PERCENTILES[index];
    const next = PERCENTILES[index + 1];
    if (!current || !next) continue;
    const [lowerScore, lowerPercentile] = current;
    const [upperScore, upperPercentile] = next;
    if (score <= upperScore) {
      const progress = (score - lowerScore) / (upperScore - lowerScore);
      return Math.round(lowerPercentile + progress * (upperPercentile - lowerPercentile));
    }
  }
  return 100;
}

export function ordinalSuffix(value: number) {
  const lastTwo = value % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return "th";
  if (value % 10 === 1) return "st";
  if (value % 10 === 2) return "nd";
  if (value % 10 === 3) return "rd";
  return "th";
}

export function sectionStats(bank: GmatQuestion[], responses: GmatResponse[], section: Section) {
  const questions = bank.filter((question) => question.section === section);
  const correct = questions.filter((question) => {
    const response = responses.find((item) => item.questionId === question.id);
    return response?.selectedIndex === question.correctIndex;
  }).length;
  return { correct, total: questions.length };
}
