import { validateEarlierEditionScore } from "./profile";
// TODO: Add verified GMAC GRE comparison data. Never treat a raw GRE total as a Focus score.
/**
 * GMAC official GMAT (10th Edition) -> GMAT Focus concordance.
 * Source: GMAC, "GMAT Score Concordance Table", published July 2025.
 * https://www.gmac.com/-/media/mbasite/gmat-focus-edition/assets-or-collateral/score-concordance-tables.pdf
 *
 * GMAC lists percentile-linked ranges for some legacy scores (for example, 720
 * is linked to both 665 and 675). We preserve that range and use its midpoint
 * as the single Focus-equivalent input required by this evaluator. This is an
 * implementation convention, not a separate GMAC-recommended point conversion.
 */
const EARLIER_TO_FOCUS_VALUES: Record<number, number[]> = {
  800: [805],
  790: [805, 795, 785],
  780: [785, 775, 765, 755],
  770: [755, 745, 735],
  760: [735, 725, 715],
  750: [715, 705, 695],
  740: [695, 685],
  730: [685, 675],
  720: [675, 665],
  710: [665, 655],
  700: [655, 645],
  690: [645, 635],
  680: [635, 625, 615],
  670: [615],
  660: [615],
  650: [615, 605, 595],
  640: [595, 585],
  630: [585],
  620: [585, 575],
  610: [575, 565],
  600: [565, 555],
  590: [555],
  580: [555, 545],
  570: [545, 535],
  560: [535, 525],
  550: [525, 515],
  540: [515],
  530: [515, 505, 495],
  520: [495],
  510: [495],
  500: [495, 485],
  490: [485, 475],
  480: [475],
  470: [475, 465],
  460: [465, 455],
  450: [455, 445],
  440: [445, 435],
  430: [435],
  420: [435],
  410: [435, 425],
  400: [425, 415],
  390: [415],
  380: [415, 405],
  370: [405, 395],
  360: [395],
  350: [395, 385, 375],
  340: [375],
  330: [375],
  320: [375, 365],
  310: [365, 355],
  300: [355, 345],
  290: [345],
  280: [345, 335],
  270: [335],
  260: [335],
  250: [335, 325, 315],
  240: [315, 305],
  230: [305, 295],
  220: [295, 285],
  210: [285, 275, 265, 255],
  200: [255, 245, 235, 225, 215, 205],
};

export interface EarlierEditionConversion {
  legacyScore: number;
  focusEquivalent: number;
  focusRange: { min: number; max: number };
  // Preserve the selected edition and original score; scoring uses focusEquiv.
  testInput: {
    type: "GMAT_EARLIER";
    focusEquiv: number;
    legacyScore: number;
    focusRange: { min: number; max: number };
  };
}

/** Returns GMAC's linked range plus its midpoint for the single-score model. */
export function convertEarlierEditionScore(n: number): EarlierEditionConversion | null {
  const values = EARLIER_TO_FOCUS_VALUES[n];
  if (!values?.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  // All Focus scores end in 5; midpoint is rounded to the nearest valid score.
  const focusEquivalent = Math.round(((min + max) / 2 - 5) / 10) * 10 + 5;
  return {
    legacyScore: n,
    focusEquivalent,
    focusRange: { min, max },
    testInput: {
      type: "GMAT_EARLIER",
      focusEquiv: focusEquivalent,
      legacyScore: n,
      focusRange: { min, max },
    },
  };
}

// Backwards-compatible single-value lookup for existing callers.
export const EARLIER_TO_FOCUS: Record<number, number> = Object.fromEntries(
  Object.keys(EARLIER_TO_FOCUS_VALUES).map((key) => {
    const score = Number(key);
    return [score, convertEarlierEditionScore(score)?.focusEquivalent ?? 0];
  }),
);
export const earlierToFocus = (n: number): number | null =>
  convertEarlierEditionScore(n)?.focusEquivalent ?? null;

/** Validate and convert a legacy score in one call. */
export function validateAndConvertEarlierEditionScore(
  raw: string,
): { ok: true; value: EarlierEditionConversion } | { ok: false; code: string; message: string } {
  const checked = validateEarlierEditionScore(raw);
  if (checked.ok === false) return { ok: false, code: checked.code, message: checked.message };
  const converted = convertEarlierEditionScore(checked.value);
  if (!converted)
    return {
      ok: false,
      code: "NO_CONCORDANCE",
      message: "No GMAC concordance entry is available for this score.",
    };
  return { ok: true, value: converted };
}
