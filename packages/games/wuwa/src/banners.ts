/**
 * Wuthering Waves (鸣潮) Convene rules, empirical post-1.0 3-stage soft-pity curve,
 * and Afterglow Coral (余波珊瑚) constants. Matches docs/wuwa/gacha-math.md.
 */

export const WUWA_CONVENE_RULES = {
  base5Rate: 0.008,
  softPity1Start: 66,
  softPity1Step: 0.04,
  softPity2Start: 71,
  softPity2Step: 0.08,
  softPity3Start: 76,
  softPity3Step: 0.1,
  /** Post-1.0 effective hard cap: 0.608 + 0.10 * 4 = 1.008 -> 100% on pull 79. */
  effectiveHardPity: 79,
  listedHardPity: 80,
  base4Rate: 0.06,
  pity4: 10,
  featuredResonatorRate: 0.5,
  featuredWeaponRate: 1.0,
  astritePerPull: 160,
  /** S6 (6 Resonance Chains) = 1 base + 6 dupes = 7 total copies. */
  maxResonatorCopies: 7,
  /** R5 (Syntonization Rank 5) = 5 total copies. */
  maxWeaponCopies: 5,
} as const;

export const WUWA_CORAL_RULES = {
  wavebandCost: 360,
  maxWavebandsPerFeatured: 2,
  tideCost: 8,
  star5Base: 15,
  /** 8th+ copy (post-S6) of a 5★ Resonator grants 40 Afterglow Coral. */
  star5Overflow: 40,
  /** Any 50/50 loss adds +30 bonus coral (45 total, or 70 if std 5★ is already S6). */
  star5LossBonus: 30,
  star4Base: 3,
  /** 8th+ copy (post-S6) of a 4★ Resonator grants 8 Afterglow Coral. */
  star4Overflow: 8,
  /**
   * Verified 50/50 off-rate 4★ category split (Resonator vs Weapon) on BOTH Resonator & Weapon banners.
   * Confirmed across 2.80M off-rate 4★ drops on WuWaTracker (50.04% Char / 49.85% Wpn; rejects uniform 35.5% by >400σ).
   */
  offRate4ResonatorShare: 0.5,
  /** Official Weapon Convene guarantees 4★ rate-up (3 featured 4★ weapons = 50% + guarantee -> 2/3 weapons, 1/3 off-rate). */
  weaponBannerFeatured4Share: 2 / 3,
} as const;

export type WuwaAccountTier = 'veteran' | 'whale' | 'mid' | 'new';

/**
 * Exact 1-indexed conditional 5-star probability h_5(k) on pull k since last 5-star.
 * Post-1.0 empirical 3-stage piecewise curve (OneBST 15M-pull reverse-engineering).
 */
export function wuwaFiveStarHazard(pullIndex: number): number {
  if (pullIndex <= 0) return 0;
  if (pullIndex >= WUWA_CONVENE_RULES.effectiveHardPity) return 1;
  if (pullIndex < WUWA_CONVENE_RULES.softPity1Start) {
    return WUWA_CONVENE_RULES.base5Rate;
  }
  if (pullIndex < WUWA_CONVENE_RULES.softPity2Start) {
    return (
      WUWA_CONVENE_RULES.base5Rate +
      WUWA_CONVENE_RULES.softPity1Step * (pullIndex - (WUWA_CONVENE_RULES.softPity1Start - 1))
    );
  }
  if (pullIndex < WUWA_CONVENE_RULES.softPity3Start) {
    const at70 =
      WUWA_CONVENE_RULES.base5Rate + WUWA_CONVENE_RULES.softPity1Step * 5; // 0.208
    return at70 + WUWA_CONVENE_RULES.softPity2Step * (pullIndex - 70);
  }
  const at75 = 0.208 + WUWA_CONVENE_RULES.softPity2Step * 5; // 0.608
  return Math.min(1, at75 + WUWA_CONVENE_RULES.softPity3Step * (pullIndex - 75));
}
