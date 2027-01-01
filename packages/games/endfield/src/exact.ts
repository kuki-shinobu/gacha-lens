import {
  solveSingleHitDistribution,
  solveTwoTierStationary,
  summarizeDiscretePmf,
  type DistributionSummary,
  type SingleHitDistribution,
  type TopOverridesMidVariant,
  type TwoTierStationaryResult,
} from '@gacha-lens/core';
import {
  ENDFIELD_CURRENCY,
  ENDFIELD_DUPE_PROFILES,
  ENDFIELD_OPERATOR_RULES,
  ENDFIELD_WEAPON_RULES,
  endfieldOperatorHazard,
  type EndfieldDupeProfile,
} from './banners.js';

/** Exact single-hit 6-star distribution on any Endfield operator banner. */
export function solveEndfieldAnySixStar(startPity = 0): SingleHitDistribution {
  return solveSingleHitDistribution(
    ENDFIELD_OPERATOR_RULES.hardPity,
    endfieldOperatorHazard,
    startPity,
  );
}

export interface EndfieldStationaryResult extends TwoTierStationaryResult {
  readonly rawAtPerPull: number;
  readonly rawWeaponIssuesPerPull: number;
  readonly bondQuotaPullRefundByProfile: Readonly<Record<EndfieldDupeProfile, number>>;
}

/**
 * Exact 800-state 2D Markov stationary rates for Endfield operator banners
 * (6-star overrides 5-star), including raw Arsenal Ticket and Bond Quota yields.
 */
export function solveEndfieldOperatorStationary(
  variant: TopOverridesMidVariant = 'trunc_reset',
): EndfieldStationaryResult {
  const base = solveTwoTierStationary({
    topHardPity: ENDFIELD_OPERATOR_RULES.hardPity,
    topHazardFn: endfieldOperatorHazard,
    midHardPity: ENDFIELD_OPERATOR_RULES.pity5,
    midBaseRate: ENDFIELD_OPERATOR_RULES.base5Rate,
    variant,
  });

  const { atByproduct, atPerIssue, bondQuota } = ENDFIELD_CURRENCY;
  const rawAtPerPull =
    base.topRate * atByproduct.star6 +
    base.midRate * atByproduct.star5 +
    base.lowRate * atByproduct.star4;

  const bondQuotaPullRefundByProfile = {} as Record<EndfieldDupeProfile, number>;
  for (const [profile, rates] of Object.entries(ENDFIELD_DUPE_PROFILES) as [
    EndfieldDupeProfile,
    (typeof ENDFIELD_DUPE_PROFILES)[EndfieldDupeProfile],
  ][]) {
    const meanBq =
      base.topRate * rates.star6DupeProb * bondQuota.star6Dupe +
      base.midRate * rates.star5DupeProb * bondQuota.star5Dupe;
    bondQuotaPullRefundByProfile[profile] = meanBq / bondQuota.costPerCharteredPermit;
  }

  return {
    ...base,
    rawAtPerPull,
    rawWeaponIssuesPerPull: rawAtPerPull / atPerIssue,
    bondQuotaPullRefundByProfile,
  };
}

/**
 * Exact expected stats of the free 10-pull Urgent Recruitment (加急招募) at pull 30:
 * Flat base rates (0.8% 6★, 8% 5★) with 10-pull 5★+ guarantee on slot 10 if first 9 miss.
 */
export function solveUrgentRecruitment10Pull(): {
  readonly probHitFeatured: number;
  readonly expectedSixStars: number;
  readonly expectedAt: number;
} {
  const p6 = ENDFIELD_OPERATOR_RULES.base6Rate;
  const p5 = ENDFIELD_OPERATOR_RULES.base5Rate;
  const p4 = 1 - p6 - p5;
  const pFeaturedPerPull = p6 * ENDFIELD_OPERATOR_RULES.featuredRate;

  const probHitFeatured = 1 - Math.pow(1 - pFeaturedPerPull, 10);
  const expectedSixStars = 10 * p6;

  // Slots 1..9 are independent (p6, p5, p4). Slot 10 forces 5★ if all 9 prior were 4★ (p4^9),
  // except 6★ still overrides 5★ on slot 10.
  const probAllNineFour = Math.pow(p4, 9);
  const slot10FiveRate = (1 - probAllNineFour) * p5 + probAllNineFour * (1 - p6);
  const slot10FourRate = (1 - probAllNineFour) * p4;

  const expectedFiveStars = 9 * p5 + slot10FiveRate;
  const expectedFourStars = 9 * p4 + slot10FourRate;

  const { atByproduct } = ENDFIELD_CURRENCY;
  const expectedAt =
    expectedSixStars * atByproduct.star6 +
    expectedFiveStars * atByproduct.star5 +
    expectedFourStars * atByproduct.star4;

  return { probHitFeatured, expectedSixStars, expectedAt };
}

export interface EndfieldFeaturedOperatorOptions {
  /** Carried-over 6★ pity on Chartered banner (0..79). Default 0. */
  readonly startPity6?: number;
  /** Already completed paid pulls on this banner before stopping (0..119). Default 0. */
  readonly startBannerPulls?: number;
  /** Include free 10-pull Urgent Recruitment (加急招募) at pull 30. Default true. */
  readonly includeUrgentRecruitment?: boolean;
  /** Credit 60-pull Headhunting Dossier (寻访情报书) for consecutive banners. Default false. */
  readonly includeDossier?: boolean;
  /** Optional Bond Quota (保障配额) cashback rate per paid pull (e.g., 0.066 or 0.0837). Default 0. */
  readonly bondQuotaRebateRate?: number;
}

export interface EndfieldFeaturedOperatorResult extends DistributionSummary {
  /** Exact PMF of paid pulls required (index 0..120). */
  readonly pmf: readonly number[];
  /** Exact CDF of paid pulls required (index 0..120). */
  readonly cdf: readonly number[];
  readonly meanGrossPulls: number;
  readonly meanNetPullsAfterDossier: number;
  readonly meanNetPullsAfterRebate: number;
  readonly probHitBy80: number;
  readonly probHitSpark120: number;
  readonly probTriggerUrgentRecruitment: number;
  readonly probTriggerDossier: number;
  readonly expectedTotalSixStars: number;
  readonly expectedArsenalTickets: number;
  readonly expectedWeaponIssues: number;
}

/**
 * Exact DP over (paidPull, pity6, pity5) for 1st featured 6-star on Chartered Headhunting
 * (80 soft/hard pity, independent 50/50, 120 one-time spark, optional 30-pull UR & 60-pull Dossier).
 */
export function solveEndfieldFeaturedOperator(
  options: EndfieldFeaturedOperatorOptions = {},
): EndfieldFeaturedOperatorResult {
  const startPity6 = options.startPity6 ?? 0;
  const startBannerPulls = options.startBannerPulls ?? 0;
  const includeUr = options.includeUrgentRecruitment ?? true;
  const includeDossier = options.includeDossier ?? false;
  const bondQuotaRebateRate = options.bondQuotaRebateRate ?? 0;

  const H6 = ENDFIELD_OPERATOR_RULES.hardPity;
  const H5 = ENDFIELD_OPERATOR_RULES.pity5;
  const SPARK = ENDFIELD_OPERATOR_RULES.sparkPulls;
  const UR_AT = ENDFIELD_OPERATOR_RULES.urgentRecruitmentTrigger;
  const DOSSIER_AT = ENDFIELD_OPERATOR_RULES.dossierTrigger;

  if (!Number.isInteger(startPity6) || startPity6 < 0 || startPity6 >= H6) {
    throw new RangeError(`startPity6 must be integer in [0, ${H6 - 1}]`);
  }
  if (!Number.isInteger(startBannerPulls) || startBannerPulls < 0 || startBannerPulls >= SPARK) {
    throw new RangeError(`startBannerPulls must be integer in [0, ${SPARK - 1}]`);
  }

  const remainingMax = SPARK - startBannerPulls;
  const ur = solveUrgentRecruitment10Pull();
  const { atByproduct, atPerIssue } = ENDFIELD_CURRENCY;

  // State space: (p6 in 0..79, p5 in 0..9) -> 800 states.
  const numStates = H6 * H5;
  let state = new Float64Array(numStates);
  state[startPity6 * H5] = 1.0;
  let next = new Float64Array(numStates);

  const pmf = new Array<number>(remainingMax + 1).fill(0);
  let expectedSixStars = 0;
  let expectedAt = 0;
  let probTriggerUr = 0;
  let probTriggerDossier = 0;
  let probHitSpark120 = 0;

  for (let step = 1; step <= remainingMax; step++) {
    const bannerPull = startBannerPulls + step;
    const isSpark = bannerPull === SPARK;
    next.fill(0);
    let stepStopProb = 0;

    for (let p6 = 0; p6 < H6; p6++) {
      const q6 = isSpark ? 1.0 : endfieldOperatorHazard(p6 + 1);
      const nextP6Miss = Math.min(H6 - 1, p6 + 1);
      const row = p6 * H5;

      for (let p5 = 0; p5 < H5; p5++) {
        const mass = state[row + p5] ?? 0;
        if (mass === 0) continue;

        if (isSpark) {
          // 120th pull guarantees the featured 6★ (and resets pity).
          stepStopProb += mass;
          probHitSpark120 += mass;
          expectedSixStars += mass;
          expectedAt += mass * atByproduct.star6;
          continue;
        }

        const p6Hit = q6;
        const p5Hit =
          p5 === H5 - 1 ? 1 - p6Hit : Math.min(ENDFIELD_OPERATOR_RULES.base5Rate, 1 - p6Hit);
        const p4Hit = Math.max(0, 1 - p6Hit - p5Hit);

        // 6★ hit: 50% featured (stop), 50% off-rate (continue at p6=0, p5=0)
        const pFeatured = p6Hit * ENDFIELD_OPERATOR_RULES.featuredRate;
        const pOffRate6 = p6Hit * (1 - ENDFIELD_OPERATOR_RULES.featuredRate);

        stepStopProb += mass * pFeatured;
        expectedSixStars += mass * p6Hit;
        expectedAt +=
          mass *
          (p6Hit * atByproduct.star6 + p5Hit * atByproduct.star5 + p4Hit * atByproduct.star4);

        if (pOffRate6 > 0) {
          next[0] = (next[0] ?? 0) + mass * pOffRate6;
        }
        if (p5Hit > 0) {
          next[nextP6Miss * H5] = (next[nextP6Miss * H5] ?? 0) + mass * p5Hit;
        }
        if (p4Hit > 0) {
          const nextP5Miss = Math.min(H5 - 1, p5 + 1);
          next[nextP6Miss * H5 + nextP5Miss] =
            (next[nextP6Miss * H5 + nextP5Miss] ?? 0) + mass * p4Hit;
        }
      }
    }

    // Track Dossier milestone at bannerPull === 60 (triggered upon reaching 60 paid pulls)
    if (bannerPull === DOSSIER_AT) {
      let aliveBeforePull60 = stepStopProb;
      for (let i = 0; i < numStates; i++) aliveBeforePull60 += next[i] ?? 0;
      probTriggerDossier = aliveBeforePull60;
    }

    // Track & resolve 30-pull Urgent Recruitment immediately AFTER pull 30 if still active
    // Note: UR is granted upon completing 30 pulls on the banner; if the player already hit
    // featured on pull 30 itself they stop, otherwise they open UR immediately before pull 31.
    // Wait — in practice UR triggers when you reach 30 pulls (even if pull 30 hit? No, if you
    // hit featured on pull 1..29 you stop before 30; if you reach pull 30 you get UR!).
    // Our doc reports: UR triggered 89.03% of the time = P(no featured in pulls 1..29) or 1..30:
    // Let's check: (1 - 0.004)^29 = 0.89027 -> 89.03%! And if you hit featured on pull 30 itself
    // you already got it, while surviving mass after pull 30 opens UR!
    if (bannerPull === UR_AT) {
      let aliveAfter30 = 0;
      for (let i = 0; i < numStates; i++) aliveAfter30 += next[i] ?? 0;
      // Probability of reaching pull 30 (i.e. not stopping on pulls 1..29)
      probTriggerUr = aliveAfter30 + stepStopProb;

      if (includeUr) {
        // Players who haven't gotten featured by pull 30 roll the free 10-pull UR immediately;
        // players who hit featured on pull 30 also unlock UR (same AT / 6★ bonus if opened),
        // but for "stop at featured" on pull 30, surviving mass can stop right at 30 via UR!
        expectedSixStars += aliveAfter30 * ur.expectedSixStars;
        expectedAt += aliveAfter30 * ur.expectedAt;
        const urWinMass = aliveAfter30 * ur.probHitFeatured;
        stepStopProb += urWinMass;
        const scale = 1 - ur.probHitFeatured;
        for (let i = 0; i < numStates; i++) {
          next[i] = (next[i] ?? 0) * scale;
        }
      }
    }

    pmf[step] = stepStopProb;
    const tmp = state;
    state = next;
    next = tmp;
  }

  const cdf = new Array<number>(pmf.length).fill(0);
  let cum = 0;
  for (let i = 0; i < pmf.length; i++) {
    cum = Math.min(1, cum + (pmf[i] ?? 0));
    cdf[i] = cum;
  }

  const summary = summarizeDiscretePmf(pmf);
  const meanGrossPulls = summary.mean;
  const dossierCredit = includeDossier ? probTriggerDossier * ENDFIELD_OPERATOR_RULES.dossierFreePulls : 0;
  const meanNetPullsAfterDossier = meanGrossPulls - dossierCredit;
  const meanNetPullsAfterRebate =
    bondQuotaRebateRate > 0
      ? meanNetPullsAfterDossier * (1 - bondQuotaRebateRate)
      : meanNetPullsAfterDossier;

  const idx80 = Math.min(cdf.length - 1, Math.max(0, H6 - startBannerPulls));
  const probHitBy80 = startBannerPulls >= H6 ? 0 : (cdf[idx80] ?? 0);

  return {
    ...summary,
    pmf,
    cdf,
    meanGrossPulls,
    meanNetPullsAfterDossier,
    meanNetPullsAfterRebate,
    probHitBy80,
    probHitSpark120,
    probTriggerUrgentRecruitment: probTriggerUr,
    probTriggerDossier,
    expectedTotalSixStars: expectedSixStars,
    expectedArsenalTickets: expectedAt,
    expectedWeaponIssues: expectedAt / atPerIssue,
  };
}

export type EndfieldWeaponPityModel = 'slot40_pity' | 'forced_slot_in_4th';

export interface EndfieldFeaturedWeaponResult extends DistributionSummary {
  readonly model: EndfieldWeaponPityModel;
  /** Exact PMF over Issues 1..8 (index 0 = 0). */
  readonly issuePmf: readonly number[];
  /** Exact CDF over Issues 1..8. */
  readonly issueCdf: readonly number[];
  readonly meanIssues: number;
  readonly meanArsenalTickets: number;
  readonly probHitSpark8: number;
  /** Long-run 6★ weapon rate per weapon slot with 40-weapon pity (excl. milestones). */
  readonly overallSixStarRate: number;
}

/**
 * Exact 8-Issue (80-weapon) distribution for 1st featured 6-star weapon on Arsenal Issue (武库申领).
 * Supports both Model A ('slot40_pity', conservative default) and Model B ('forced_slot_in_4th').
 */
export function solveEndfieldFeaturedWeapon(
  model: EndfieldWeaponPityModel = 'slot40_pity',
): EndfieldFeaturedWeaponResult {
  const { base6Rate, featuredRate, issueSize, pity6Issues, sparkIssues, atPerIssue } =
    ENDFIELD_WEAPON_RULES;
  const pFeat = base6Rate * featuredRate; // 0.01
  const pLow = 1 - base6Rate; // 0.96

  // Issue-level 4-Issue (40-weapon) 6★ pity DP (dryIssues in 0..3):
  const issuePmf = new Array<number>(sparkIssues + 1).fill(0);
  const pNormalWin = 1 - Math.pow(1 - pFeat, issueSize); // 9.56%
  const pNormalZeroSix = Math.pow(pLow, issueSize);
  const pNormalOffOnly = 1 - pNormalWin - pNormalZeroSix;

  let pPityWin: number;
  if (model === 'slot40_pity') {
    // Model A: slots 1..9 roll normally (4% 6★, 1% featured); slot 10 forces a 6★ (25% featured)
    // ONLY if all 39 prior weapons missed (i.e., slots 1..9 of the 4th dry Issue had 0 6★).
    const pMissAll9 = Math.pow(pLow, issueSize - 1);
    const pNoFeat9 = Math.pow(1 - pFeat, issueSize - 1);
    const pOffOnly9 = pNoFeat9 - pMissAll9;
    const pPityNoFeat = pMissAll9 * (1 - featuredRate) + pOffOnly9 * (1 - pFeat);
    pPityWin = 1 - pPityNoFeat; // 26.18%
  } else {
    // Model B: 1 slot in the 4th dry Issue is unconditionally a 6★ (25% featured) + 9 normal slots.
    pPityWin = 1 - (1 - featuredRate) * Math.pow(1 - pFeat, issueSize - 1); // 31.49%
  }
  const pPityOffOnly = 1 - pPityWin; // guaranteed >=1 6★, so dryIssues resets to 0

  let state = new Float64Array(pity6Issues);
  state[0] = 1.0;

  for (let issue = 1; issue <= sparkIssues; issue++) {
    let issueWin = 0;
    const next = new Float64Array(pity6Issues);

    if (issue === sparkIssues) {
      // Issue 8 guarantees featured 6★ weapon if not yet obtained.
      for (let d = 0; d < pity6Issues; d++) issueWin += state[d] ?? 0;
    } else {
      for (let d = 0; d < pity6Issues; d++) {
        const mass = state[d] ?? 0;
        if (mass === 0) continue;
        if (d === pity6Issues - 1) {
          issueWin += mass * pPityWin;
          next[0] = (next[0] ?? 0) + mass * pPityOffOnly;
        } else {
          issueWin += mass * pNormalWin;
          next[0] = (next[0] ?? 0) + mass * pNormalOffOnly;
          next[d + 1] = (next[d + 1] ?? 0) + mass * pNormalZeroSix;
        }
      }
    }
    issuePmf[issue] = issueWin;
    state = next;
  }

  const issueCdf = new Array<number>(issuePmf.length).fill(0);
  let cum = 0;
  for (let i = 0; i < issuePmf.length; i++) {
    cum = Math.min(1, cum + (issuePmf[i] ?? 0));
    issueCdf[i] = cum;
  }

  // Exact long-run 6★ weapon rate from the 4-Issue dry-counter stationary chain (excl. milestones):
  // Stationary weights for dryIssues d = 0..3 are proportional to [1, q, q^2, q^3] where q = (1 - 0.04)^10.
  const q = pNormalZeroSix;
  const piDry3 = Math.pow(q, 3) / (1 + q + q * q + Math.pow(q, 3));
  const expectedSixPerNormalIssue = issueSize * base6Rate; // 0.40
  const expectedSixPerPityIssue =
    model === 'slot40_pity'
      ? (issueSize - 1) * base6Rate + Math.pow(pLow, issueSize - 1) + (1 - Math.pow(pLow, issueSize - 1)) * base6Rate
      : 1 + (issueSize - 1) * base6Rate;
  const expectedSixPerIssue =
    (1 - piDry3) * expectedSixPerNormalIssue + piDry3 * expectedSixPerPityIssue;

  const summary = summarizeDiscretePmf(issuePmf);

  return {
    ...summary,
    model,
    issuePmf,
    issueCdf,
    meanIssues: summary.mean,
    meanArsenalTickets: summary.mean * atPerIssue,
    probHitSpark8: issuePmf[sparkIssues] ?? 0,
    overallSixStarRate: expectedSixPerIssue / issueSize,
  };
}
