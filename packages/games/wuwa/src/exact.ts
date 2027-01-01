import {
  convolvePmf,
  convolvePower,
  solveSingleHitDistribution,
  solveTwoTierStationary,
  summarizeDiscretePmf,
  type DistributionSummary,
  type SingleHitDistribution,
  type TwoTierStationaryResult,
} from '@gacha-lens/core';
import {
  WUWA_CONVENE_RULES,
  WUWA_CORAL_RULES,
  wuwaFiveStarHazard,
  type WuwaAccountTier,
} from './banners.js';

/** Exact single-hit 5-star distribution on any post-1.0 WuWa Convene banner. */
export function solveWuwaAnyFiveStar(startPity = 0): SingleHitDistribution {
  return solveSingleHitDistribution(
    WUWA_CONVENE_RULES.effectiveHardPity,
    wuwaFiveStarHazard,
    startPity,
  );
}

/**
 * Exact 790-state 2D Markov stationary rates for post-1.0 WuWa Convene
 * (5-star strictly overrides 4-star and resets 4-star pity).
 */
export function solveWuwaStationary(): TwoTierStationaryResult {
  return solveTwoTierStationary({
    topHardPity: WUWA_CONVENE_RULES.effectiveHardPity,
    topHazardFn: wuwaFiveStarHazard,
    midHardPity: WUWA_CONVENE_RULES.pity4,
    midBaseRate: WUWA_CONVENE_RULES.base4Rate,
    variant: 'trunc_reset',
  });
}

export interface WuwaMultiCopyResult extends DistributionSummary {
  readonly copies: number;
  readonly pmf: readonly number[];
  readonly cdf: readonly number[];
}

function buildCdf(pmf: readonly number[]): number[] {
  const cdf = new Array<number>(pmf.length).fill(0);
  let cum = 0;
  for (let i = 0; i < pmf.length; i++) {
    cum = Math.min(1, cum + (pmf[i] ?? 0));
    cdf[i] = cum;
  }
  return cdf;
}

/**
 * Exact pull distribution for obtaining `copies` (1..7) Featured 5-star Resonators
 * under 50/50 + carryover guarantee, given optional starting pity (0..78) and guarantee state.
 */
export function solveWuwaFeaturedResonator(
  copies = 1,
  startPity = 0,
  startGuaranteed = false,
): WuwaMultiCopyResult {
  if (!Number.isInteger(copies) || copies < 1 || copies > WUWA_CONVENE_RULES.maxResonatorCopies) {
    throw new RangeError(`copies must be integer in [1, 7], got ${copies}`);
  }

  const fresh5 = solveWuwaAnyFiveStar(0).pmf;
  const firstHit = solveWuwaAnyFiveStar(startPity).pmf;
  const freshTwoHit = convolvePmf(fresh5, fresh5);

  // One full featured copy from pity=0, 50/50: 0.5 * fresh5 + 0.5 * (fresh5 * fresh5)
  const freshFeatured = new Array<number>(freshTwoHit.length).fill(0);
  for (let i = 0; i < fresh5.length; i++) {
    freshFeatured[i] = (freshFeatured[i] ?? 0) + 0.5 * (fresh5[i] ?? 0);
  }
  for (let i = 0; i < freshTwoHit.length; i++) {
    freshFeatured[i] = (freshFeatured[i] ?? 0) + 0.5 * (freshTwoHit[i] ?? 0);
  }

  // First copy from (startPity, startGuaranteed)
  let firstFeatured: number[];
  if (startGuaranteed) {
    firstFeatured = [...firstHit];
  } else {
    const firstThenFresh = convolvePmf(firstHit, fresh5);
    firstFeatured = new Array<number>(firstThenFresh.length).fill(0);
    for (let i = 0; i < firstHit.length; i++) {
      firstFeatured[i] = (firstFeatured[i] ?? 0) + 0.5 * (firstHit[i] ?? 0);
    }
    for (let i = 0; i < firstThenFresh.length; i++) {
      firstFeatured[i] = (firstFeatured[i] ?? 0) + 0.5 * (firstThenFresh[i] ?? 0);
    }
  }

  const pmf =
    copies === 1
      ? firstFeatured
      : convolvePmf(firstFeatured, convolvePower(freshFeatured, copies - 1));

  return {
    ...summarizeDiscretePmf(pmf),
    copies,
    pmf,
    cdf: buildCdf(pmf),
  };
}

/**
 * Exact pull distribution for obtaining `copies` (1..5) Featured 5-star Weapons
 * (100% guaranteed featured, no 50/50 loss).
 */
export function solveWuwaFeaturedWeapon(copies = 1, startPity = 0): WuwaMultiCopyResult {
  if (!Number.isInteger(copies) || copies < 1 || copies > WUWA_CONVENE_RULES.maxWeaponCopies) {
    throw new RangeError(`copies must be integer in [1, 5], got ${copies}`);
  }

  const fresh5 = solveWuwaAnyFiveStar(0).pmf;
  const firstHit = solveWuwaAnyFiveStar(startPity).pmf;
  const pmf =
    copies === 1 ? [...firstHit] : convolvePmf(firstHit, convolvePower(fresh5, copies - 1));

  return {
    ...summarizeDiscretePmf(pmf),
    copies,
    pmf,
    cdf: buildCdf(pmf),
  };
}

/**
 * Analytical expected Afterglow Coral (余波珊瑚) earned per pull on Featured Resonator
 * or Featured Weapon Convene across account maturity tiers (matches docs/wuwa/gacha-math.md §4.1).
 */
export function solveWuwaExpectedCoralPerPull(
  tier: WuwaAccountTier,
  banner: 'resonator' | 'weapon' = 'resonator',
): {
  readonly meanCoralPerPull: number;
  readonly directTideRebate: number;
  readonly geometricTideMultiplier: number;
} {
  const stationary = solveWuwaStationary();
  const {
    star5Base,
    star5Overflow,
    star5LossBonus,
    star4Base,
    star4Overflow,
    offRate4ResonatorShare,
    tideCost,
  } = WUWA_CORAL_RULES;

  let meanCoralPer5: number;
  let meanCoralPer4: number;

  if (banner === 'weapon') {
    // 5★ weapon always gives 15 coral (no 50/50 loss bonus).
    // 4★ on weapon banner: 2/3 featured 4★ weapons (3 coral), 1/3 off-rate 4★
    // (offRate4ResonatorShare of which are 4★ Resonators -> 8 coral if veteran/whale, else 3).
    meanCoralPer5 = star5Base;
    const offRateResonatorMaxed = tier === 'veteran' || tier === 'whale';
    const prob4Overflow = (1 / 3) * offRate4ResonatorShare * (offRateResonatorMaxed ? 1 : 0);
    meanCoralPer4 = prob4Overflow * star4Overflow + (1 - prob4Overflow) * star4Base;
  } else {
    // Featured Resonator Convene:
    // 2/3 of 5★ hits are featured (15 coral, assuming pulling <= S6), 1/3 are 50/50 losses
    // (15 + 30 = 45 coral, or 40 + 30 = 70 coral if all std 5★ are S6 for Whale).
    const lossCoral = tier === 'whale' ? star5Overflow + star5LossBonus : star5Base + star5LossBonus;
    meanCoralPer5 = (2 / 3) * star5Base + (1 / 3) * lossCoral;

    // 4★ on Resonator banner: 2/3 are featured 4★ Resonators (50/50 + guarantee),
    // 1/3 are off-rate 4★ (offRate4ResonatorShare Resonators + rest Weapons).
    let prob4Overflow: number;
    if (tier === 'veteran' || tier === 'whale') {
      prob4Overflow = 2 / 3 + (1 / 3) * offRate4ResonatorShare;
    } else if (tier === 'mid') {
      // Only the 3 featured 4★ Resonators are S6
      prob4Overflow = 2 / 3;
    } else {
      prob4Overflow = 0;
    }
    meanCoralPer4 = prob4Overflow * star4Overflow + (1 - prob4Overflow) * star4Base;
  }

  const meanCoralPerPull =
    stationary.topRate * meanCoralPer5 + stationary.midRate * meanCoralPer4;
  const directTideRebate = meanCoralPerPull / tideCost;
  const geometricTideMultiplier = 1 / (1 - directTideRebate);

  return { meanCoralPerPull, directTideRebate, geometricTideMultiplier };
}
