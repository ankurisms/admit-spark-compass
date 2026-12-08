export type Degree = "MBA" | "MiM" | "MiF";
export type StoryStrength = 1 | 2 | 3;

export interface ProfileInput {
  degree: Degree;
  gmat: number;
  gpa: number;
  experience: number;
  story: StoryStrength;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function evaluateProfile(input: ProfileInput) {
  const testPoints = clamp(((input.gmat - 505) / 300) * 40, 0, 40);
  const gpaPoints = clamp(((input.gpa - 2.8) / 1.2) * 25, 0, 25);
  const experienceCap = input.degree === "MBA" ? 6 : 2;
  const experiencePoints = clamp((Math.min(input.experience, experienceCap) / experienceCap) * 20, 0, 20);
  const storyPoints = (input.story / 3) * 15;
  const score = Math.round(testPoints + gpaPoints + experiencePoints + storyPoints);

  let tier: string;
  let message: string;
  let suggestedSupport: string;
  if (score >= 78) {
    tier = "Top-tier readiness";
    message = "Your academic and experience indicators support ambitious school choices. Differentiation and execution now matter most.";
    suggestedSupport = "Five-school application prep";
  } else if (score >= 60) {
    tier = "Strong foundation";
    message = "You have a promising base for competitive programs. Sharp positioning can make the difference.";
    suggestedSupport = "Three-school application prep";
  } else if (score >= 42) {
    tier = "Competitive with focus";
    message = "A focused school list and a clearer narrative can strengthen your application considerably.";
    suggestedSupport = "One-school application prep";
  } else {
    tier = "Profile-building stage";
    message = "Start by addressing the biggest gaps before committing to a reach-heavy school list.";
    suggestedSupport = "Free diagnostic and focused application review";
  }

  const nextSteps = [
    input.gmat < 645
      ? "Take a free GMAT diagnostic and consider whether a retake could improve your options."
      : "Your test band is application-ready; shift attention to school fit and narrative.",
    "Map each target school to a specific career reason, not just its brand or ranking.",
    "Book a human strategy review before making final application decisions.",
  ];

  return { score, tier, message, suggestedSupport, nextSteps };
}
