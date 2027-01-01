/**
 * Arknights: Endfield (明日方舟：终末地) banner rules, pity curves, and currency constants.
 * Matches docs/endfield/gacha-math.md (Americas/Europe Global v1.7 / v2.0).
 */

export const ENDFIELD_OPERATOR_RULES = {
  base6Rate: 0.008,
  softPityStart: 66,
  softPityStep: 0.05,
  hardPity: 80,
  featuredRate: 0.5,
  sparkPulls: 120,
  tokenMilestonePulls: 240,
  urgentRecruitmentTrigger: 30,
  urgentRecruitmentFreePulls: 10,
  dossierTrigger: 60,
  dossierFreePulls: 10,
  base5Rate: 0.08,
  pity5: 10,
  /** P5 (5/5 Potential) = 1 base + 5 dupes = 6 total copies. */
  maxPotentialCopies: 6,
} as const;

export const ENDFIELD_WEAPON_RULES = {
  issueSize: 10,
  atPerIssue: 1980,
  base6Rate: 0.04,
  featuredRate: 0.25,
  base5Rate: 0.15,
  pity6Pulls: 40,
  pity6Issues: 4,
  sparkIssues: 8,
  selectorMilestoneFirst: 10,
  featuredMilestoneFirst: 18,
  milestoneStepIssues: 16,
  maxPotentialCopies: 6,
} as const;

export const ENDFIELD_CURRENCY = {
  oroberylPerPull: 500,
  origToOroberyl: 75,
  origToAt: 25,
  atPerIssue: 1980,
  /** Raw Arsenal Ticket (武库配额) byproduct per operator pull rarity. */
  atByproduct: {
    star6: 2000,
    star5: 200,
    star4: 20,
  },
  /** Uncapped Bond Quota (保障配额) from operator dupes (2nd+ copy); weapon pulls give 0. */
  bondQuota: {
    star6Dupe: 50,
    star5Dupe: 10,
    star4: 0,
    costPerCharteredPermit: 25,
  },
} as const;

export type EndfieldDupeProfile =
  | 'floor_5star_only'
  | 'year1_non_dupe_up'
  | 'veteran_non_dupe_up'
  | 'whale_all_dupe';

export interface EndfieldDupeRates {
  /** Probability a 5-star pull is a dupe (2nd+ copy, granting 10 Bond Quota). */
  readonly star5DupeProb: number;
  /** Probability a 6-star pull is a dupe (2nd+ copy, granting 50 Bond Quota). */
  readonly star6DupeProb: number;
}

export const ENDFIELD_DUPE_PROFILES: Readonly<Record<EndfieldDupeProfile, EndfieldDupeRates>> = {
  floor_5star_only: { star5DupeProb: 1.0, star6DupeProb: 0.0 },
  year1_non_dupe_up: { star5DupeProb: 0.96, star6DupeProb: 0.25 }, // ~50% off-rate 6★ dupes × 50% off-rate share
  veteran_non_dupe_up: { star5DupeProb: 1.0, star6DupeProb: 0.5 }, // all off-rate 6★ owned, UP 6★ new
  whale_all_dupe: { star5DupeProb: 1.0, star6DupeProb: 1.0 },
};

/**
 * Exact 1-indexed conditional 6-star hit probability h_6(k) on pull k since last 6-star.
 * Flat 0.8% for k = 1..65, +5.0%/pull for k = 66..79, 100% at k = 80.
 */
export function endfieldOperatorHazard(pullIndex: number): number {
  if (pullIndex <= 0) return 0;
  if (pullIndex >= ENDFIELD_OPERATOR_RULES.hardPity) return 1;
  if (pullIndex < ENDFIELD_OPERATOR_RULES.softPityStart) {
    return ENDFIELD_OPERATOR_RULES.base6Rate;
  }
  const steps = pullIndex - (ENDFIELD_OPERATOR_RULES.softPityStart - 1);
  return Math.min(1, ENDFIELD_OPERATOR_RULES.base6Rate + ENDFIELD_OPERATOR_RULES.softPityStep * steps);
}
