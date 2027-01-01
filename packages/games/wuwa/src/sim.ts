import { createRng, summarizeSamples, type SampleSummary } from '@gacha-lens/core';
import {
  WUWA_CONVENE_RULES,
  WUWA_CORAL_RULES,
  wuwaFiveStarHazard,
  type WuwaAccountTier,
} from './banners.js';

export interface WuwaSimOptions {
  /** Target Featured Resonator total copies (0 = none, 1 = S0, 5 = S4, 7 = S6). Default 1. */
  readonly targetResonatorCopies?: number;
  /** Target Featured Weapon total copies (0 = none, 1 = R1, 5 = R5). Default 0. */
  readonly targetWeaponCopies?: number;
  /** Max Resonance Chain Wavebands to buy with Afterglow Coral (0..2, 360 coral each). Default 0. */
  readonly maxWavebandsToBuy?: number;
  /** Starting Afterglow Coral (余波珊瑚) before pulling. Default 0. */
  readonly startCoral?: number;
  /** Starting 5★ pity on Featured Resonator Convene (0..78). Default 0. */
  readonly startCharPity5?: number;
  /** Whether next 5★ on Resonator banner is guaranteed featured. Default false. */
  readonly startCharGuaranteed?: boolean;
  /** Starting 5★ pity on Featured Weapon Convene (0..78). Default 0. */
  readonly startWeaponPity5?: number;
  /** Account maturity tier governing Afterglow Coral dupe rates. Default 'veteran'. */
  readonly accountTier?: WuwaAccountTier;
  /** Number of Monte Carlo trials. Default 20_000. */
  readonly trials?: number;
  /** Deterministic RNG seed. Default 20260201. */
  readonly seed?: number;
}

export interface WuwaSimResult {
  readonly trials: number;
  readonly targetResonatorCopies: number;
  readonly targetWeaponCopies: number;
  readonly totalPulls: SampleSummary;
  readonly charPulls: SampleSummary;
  readonly weaponPulls: SampleSummary;
  readonly coralEarned: SampleSummary;
  readonly finalCoral: SampleSummary;
  readonly wavebandsBought: SampleSummary;
  readonly fiftyFiftyLosses: SampleSummary;
  /** Fraction of trials ending with >= 360 total coral (before Waveband purchase). */
  readonly probReach360Coral: number;
  /** Fraction of trials ending with >= 720 total coral (before Waveband purchase). */
  readonly probReach720Coral: number;
  /** Probability of completing the target within `maxPulls` total pulls. */
  readonly probWithinPulls: (maxPulls: number) => number;
}

/**
 * Seeded Monte Carlo simulator for Wuthering Waves (鸣潮) Featured Resonator + Weapon Convene.
 * Tracks post-1.0 5★-overrides-4★ 2D pity, 50/50 + guarantee carryover, 4★ rate-up guarantee,
 * exact Afterglow Coral drops, and optimal Waveband purchases (360 coral each, max 2).
 */
export function simulateWuwaTarget(options: WuwaSimOptions = {}): WuwaSimResult {
  const targetChar = options.targetResonatorCopies ?? 1;
  const targetWeapon = options.targetWeaponCopies ?? 0;
  const maxWavebands = Math.min(
    WUWA_CORAL_RULES.maxWavebandsPerFeatured,
    Math.max(0, options.maxWavebandsToBuy ?? 0),
  );
  const startCoral = options.startCoral ?? 0;
  const startCharPity5 = options.startCharPity5 ?? 0;
  const startCharGuaranteed = options.startCharGuaranteed ?? false;
  const startWeaponPity5 = options.startWeaponPity5 ?? 0;
  const tier = options.accountTier ?? 'veteran';
  const trials = options.trials ?? 20_000;
  const seed = options.seed ?? 20260201;

  if (!Number.isInteger(targetChar) || targetChar < 0 || targetChar > 7) {
    throw new RangeError(`targetResonatorCopies must be integer in [0, 7], got ${targetChar}`);
  }
  if (!Number.isInteger(targetWeapon) || targetWeapon < 0 || targetWeapon > 5) {
    throw new RangeError(`targetWeaponCopies must be integer in [0, 5], got ${targetWeapon}`);
  }

  const rng = createRng(seed);
  const { base4Rate, pity4, featuredResonatorRate } = WUWA_CONVENE_RULES;
  const {
    wavebandCost,
    star5Base,
    star5Overflow,
    star5LossBonus,
    star4Base,
    star4Overflow,
    offRate4ResonatorShare,
  } = WUWA_CORAL_RULES;

  const totalPullsArr = new Float64Array(trials);
  const charPullsArr = new Float64Array(trials);
  const weaponPullsArr = new Float64Array(trials);
  const coralEarnedArr = new Float64Array(trials);
  const finalCoralArr = new Float64Array(trials);
  const wavebandsArr = new Float64Array(trials);
  const lossesArr = new Float64Array(trials);

  let reach360Count = 0;
  let reach720Count = 0;

  const star5LossCoral = tier === 'whale' ? star5Overflow + star5LossBonus : star5Base + star5LossBonus;
  const featured4Overflow = tier !== 'new';
  const offRate4ResonatorOverflow = tier === 'veteran' || tier === 'whale';

  for (let t = 0; t < trials; t++) {
    let coral = startCoral;
    let charPulls = 0;
    let weaponPulls = 0;
    let losses = 0;

    // 1. Pull Featured Weapon Convene first (if requested) so its coral is available
    //    when deciding whether to stop Resonator pulls early and buy Wavebands.
    if (targetWeapon > 0) {
      let p5 = startWeaponPity5;
      let p4 = 0;
      let guar4 = false;
      let wCopies = 0;

      while (wCopies < targetWeapon) {
        weaponPulls++;
        const q5 = wuwaFiveStarHazard(p5 + 1);
        const p4Hit = p4 === pity4 - 1 ? 1 - q5 : Math.min(base4Rate, 1 - q5);
        const r = rng.next();

        if (r < q5) {
          p5 = 0;
          p4 = 0;
          wCopies++;
          coral += star5Base;
        } else if (r < q5 + p4Hit) {
          p5++;
          p4 = 0;
          const isFeatured4Weapon = guar4 || rng.next() < 0.5;
          if (isFeatured4Weapon) {
            guar4 = false;
            coral += star4Base; // 4★ weapon always gives 3 coral
          } else {
            guar4 = true;
            // Off-rate 4★ on weapon banner: verified 50/50 split (50% 4★ Resonator, 50% 4★ Weapon)
            const is4Resonator = rng.next() < offRate4ResonatorShare;
            coral += is4Resonator && offRate4ResonatorOverflow ? star4Overflow : star4Base;
          }
        } else {
          p5++;
          p4++;
        }
      }
    }

    // 2. Pull Featured Resonator Convene until pulledCopies + affordableWavebands >= targetChar.
    //    (Note: You must own at least 1 base copy before buying Wavebands; maxWavebands <= targetChar - 1.)
    let wavebandsBought = 0;
    if (targetChar > 0) {
      const effectiveMaxWb = Math.min(maxWavebands, Math.max(0, targetChar - 1));
      let p5 = startCharPity5;
      let p4 = 0;
      let guar5 = startCharGuaranteed;
      let guar4 = false;
      let cCopies = 0;

      const canFinishWithWavebands = (): boolean => {
        if (cCopies < 1) return false;
        const needed = targetChar - cCopies;
        if (needed <= 0) return true;
        if (needed > effectiveMaxWb) return false;
        return coral >= needed * wavebandCost;
      };

      while (!canFinishWithWavebands()) {
        charPulls++;
        const q5 = wuwaFiveStarHazard(p5 + 1);
        const p4Hit = p4 === pity4 - 1 ? 1 - q5 : Math.min(base4Rate, 1 - q5);
        const r = rng.next();

        if (r < q5) {
          p5 = 0;
          p4 = 0;
          const isFeatured5 = guar5 || rng.next() < featuredResonatorRate;
          if (isFeatured5) {
            guar5 = false;
            cCopies++;
            coral += star5Base; // Copies 1..7 give 15 coral
          } else {
            guar5 = true;
            losses++;
            coral += star5LossCoral;
          }
        } else if (r < q5 + p4Hit) {
          p5++;
          p4 = 0;
          const isFeatured4Char = guar4 || rng.next() < 0.5;
          if (isFeatured4Char) {
            guar4 = false;
            coral += featured4Overflow ? star4Overflow : star4Base;
          } else {
            guar4 = true;
            const is4Resonator = rng.next() < offRate4ResonatorShare;
            coral += is4Resonator && offRate4ResonatorOverflow ? star4Overflow : star4Base;
          }
        } else {
          p5++;
          p4++;
        }
      }

      wavebandsBought = Math.max(0, targetChar - cCopies);
    }

    const totalCoralBeforeSpend = coral;
    if (totalCoralBeforeSpend >= wavebandCost) reach360Count++;
    if (totalCoralBeforeSpend >= 2 * wavebandCost) reach720Count++;

    totalPullsArr[t] = charPulls + weaponPulls;
    charPullsArr[t] = charPulls;
    weaponPullsArr[t] = weaponPulls;
    coralEarnedArr[t] = totalCoralBeforeSpend - startCoral;
    finalCoralArr[t] = totalCoralBeforeSpend - wavebandsBought * wavebandCost;
    wavebandsArr[t] = wavebandsBought;
    lossesArr[t] = losses;
  }

  const sortedPulls = new Float64Array(totalPullsArr).sort();
  const probWithinPulls = (maxPulls: number): number => {
    let lo = 0;
    let hi = sortedPulls.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if ((sortedPulls[mid] ?? Infinity) <= maxPulls) lo = mid + 1;
      else hi = mid;
    }
    return lo / sortedPulls.length;
  };

  return {
    trials,
    targetResonatorCopies: targetChar,
    targetWeaponCopies: targetWeapon,
    totalPulls: summarizeSamples(totalPullsArr),
    charPulls: summarizeSamples(charPullsArr),
    weaponPulls: summarizeSamples(weaponPullsArr),
    coralEarned: summarizeSamples(coralEarnedArr),
    finalCoral: summarizeSamples(finalCoralArr),
    wavebandsBought: summarizeSamples(wavebandsArr),
    fiftyFiftyLosses: summarizeSamples(lossesArr),
    probReach360Coral: reach360Count / trials,
    probReach720Coral: reach720Count / trials,
    probWithinPulls,
  };
}
