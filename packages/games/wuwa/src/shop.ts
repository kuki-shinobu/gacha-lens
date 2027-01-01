import {
  planPackPurchases,
  rankValuedPacks,
  type PackCadence,
  type PurchasePlan,
  type PurchasePlanOptions,
  type ValuedPack,
} from '@gacha-lens/core';
import { WUWA_CONVENE_RULES } from './banners.js';

export type WuwaPackCategory =
  | 'subscription'
  | 'battle_pass'
  | 'anniversary'
  | 'topup_first'
  | 'topup_repeat'
  | 'bundle_limited'
  | 'bundle_special'
  | 'trap_mats'
  | 'trap_standard'
  | 'stamina';

export interface WuwaShopPack {
  readonly id: string;
  readonly nameEn: string;
  readonly nameZh: string;
  readonly priceUsd: number;
  readonly cadence: PackCadence;
  readonly maxPurchases: number;
  readonly category: WuwaPackCategory;
  /** Whether the in-game display name rotates across regions/versions (same price & pulls). */
  readonly rotatesNameByVersion: boolean;
  /** Paid Lunite (月相, 1:1 with Astrite). */
  readonly lunite: number;
  /** Direct Astrite (星声). */
  readonly astrite: number;
  /** Direct Radiant Tides (浮金波纹, Featured Resonator). */
  readonly radiantTides: number;
  /** Direct Forging Tides (铸潮波纹, Featured Weapon). */
  readonly forgingTides: number;
  /** Standard-banner Lustrous Tides (唤声涡纹) — excluded from limited pull math. */
  readonly lustrousTides: number;
  readonly countsForSpendingEvents: boolean;
  readonly notes?: string;
}

export interface WuwaPackNameEra {
  readonly versions: string;
  readonly region: string;
  readonly radiant999En: string;
  readonly radiant999Zh: string;
  readonly forging999En: string;
  readonly forging999Zh: string;
  readonly monthly1999En: string;
  readonly monthly1999Zh: string;
  readonly radiant2999En: string;
  readonly radiant2999Zh: string;
  readonly mats1999En: string;
  readonly mats1999Zh: string;
}

/**
 * Verified regional / version naming map for WuWa rotating shop bundles (v1.x – v4.0).
 * Matches docs/wuwa/usd-value.md Section 1 naming guide.
 */
export const WUWA_PACK_NAME_ERAS: readonly WuwaPackNameEra[] = [
  {
    versions: 'v1.x',
    region: 'Huanglong / Black Shores',
    radiant999En: "Black Shores' / Bloombearer's Radiant Aid",
    radiant999Zh: '黑花的浮金驰援',
    forging999En: "Black Shores' Forging Aid",
    forging999Zh: '黑花的铸潮驰援',
    monthly1999En: '—',
    monthly1999Zh: '—',
    radiant2999En: "Black Shores' Radiant Collection",
    radiant2999Zh: '黑花的浮金珍藏',
    mats1999En: '—',
    mats1999Zh: '—',
  },
  {
    versions: 'v2.0 – v2.3',
    region: 'Rinascita',
    radiant999En: "Vault's Radiant Collection I",
    radiant999Zh: '金库的浮金珍藏Ⅰ',
    forging999En: "Vault's Forging Collection",
    forging999Zh: '金库的铸潮珍藏',
    monthly1999En: "Vault's Monthly Aid",
    monthly1999Zh: '金库的月度驰援',
    radiant2999En: "Vault's Radiant Collection II",
    radiant2999Zh: '金库的浮金珍藏Ⅱ',
    mats1999En: "Vault's Battlesong Collection",
    mats1999Zh: '金库的战歌珍藏',
  },
  {
    versions: 'v2.4 – v2.8',
    region: 'Septimont',
    radiant999En: "Champion's Radiant Collection I",
    radiant999Zh: '冠军的浮金珍藏Ⅰ',
    forging999En: "Champion's Forging Collection",
    forging999Zh: '冠军的铸潮珍藏',
    monthly1999En: "Champion's Monthly Aid",
    monthly1999Zh: '冠军的月度驰援',
    radiant2999En: "Champion's Radiant Collection II",
    radiant2999Zh: '冠军的浮金珍藏Ⅱ',
    mats1999En: "Champion's Battlesong Collection",
    mats1999Zh: '冠军的战歌珍藏',
  },
  {
    versions: 'v3.0 – v3.4',
    region: 'Lahai-Roi',
    radiant999En: "Truthseeker's Radiant Collection I",
    radiant999Zh: '求索的浮金珍藏Ⅰ',
    forging999En: "Truthseeker's Forging Collection",
    forging999Zh: '求索的铸潮珍藏',
    monthly1999En: "TARD-E's Monthly Aid",
    monthly1999Zh: '求索的月度驰援',
    radiant2999En: "Truthseeker's Radiant Collection II",
    radiant2999Zh: '求索的浮金珍藏Ⅱ',
    mats1999En: "Truthseeker's Tuning / Prep",
    mats1999Zh: '求索的调谐珍藏 / 深空整备协议',
  },
  {
    versions: 'v3.5 – v3.8',
    region: 'Mengzhou',
    radiant999En: "Jade Steed's Radiant Chest",
    radiant999Zh: '玉驹的浮金货匣',
    forging999En: "Jade Steed's Forging Chest",
    forging999Zh: '玉驹的铸潮货匣',
    monthly1999En: "Shaftpost Yard's Monthly Aid",
    monthly1999Zh: '井栈的月度驰援',
    radiant2999En: "Shaftpost Yard's Radiant Chest",
    radiant2999Zh: '井栈的浮金货匣',
    mats1999En: "Shaftpost Yard's Battlesong / Tuning",
    mats1999Zh: '井栈的战歌 / 调谐珍藏',
  },
  {
    versions: 'v4.0+',
    region: 'New Federation',
    radiant999En: "CoLynch's Radiant Pass",
    radiant999Zh: '柯林奇的浮金订阅',
    forging999En: "CoLynch's Forging Pass",
    forging999Zh: '柯林奇的铸潮订阅',
    monthly1999En: "CoLynch's Monthly Collection",
    monthly1999Zh: '柯林奇的月度精选',
    radiant2999En: "CoLynch's Radiant Collection",
    radiant2999Zh: '柯林奇的浮金臻选',
    mats1999En: "CoLynch's Battlesong / Gleaner / Tuning",
    mats1999Zh: '柯林奇的战歌 / 拾遗 / 调谐精选',
  },
];

/**
 * Complete America Global US USD shop catalog for Wuthering Waves (鸣潮).
 * Verified against docs/wuwa/usd-value.md (US PS Store, Kuro Top-Up Centers through v4.0).
 */
export const WUWA_SHOP_CATALOG: readonly WuwaShopPack[] = [
  {
    id: 'lunite_subscription',
    nameEn: 'Lunite Subscription',
    nameZh: '月相观测卡',
    priceUsd: 4.99,
    cadence: 'per_month',
    maxPurchases: 1,
    category: 'subscription',
    rotatesNameByVersion: false,
    lunite: 300,
    astrite: 2700,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: '30-day delivery: 300 Lunite + 90 Astrite/day',
  },
  {
    id: 'weekly_subscription',
    nameEn: 'Weekly Subscription',
    nameZh: '周卡',
    priceUsd: 9.99,
    cadence: 'event',
    maxPurchases: 1,
    category: 'subscription',
    rotatesNameByVersion: false,
    lunite: 680,
    astrite: 1600,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: 'Event-run 7-day pass (v3.1+); includes 1 Transducer',
  },
  {
    id: 'anniversary_micro_199',
    nameEn: "Anniversary Micro Pack (e.g., Reunion's Tidal Aid)",
    nameZh: '周年微礼包 (如：团圆的唤取驰援)',
    priceUsd: 1.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'anniversary',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 0,
    radiantTides: 1,
    forgingTides: 1,
    lustrousTides: 1,
    countsForSpendingEvents: true,
  },
  {
    id: 'anniversary_collection_1999',
    nameEn: "Anniversary Collection (e.g., Reunion's Tidal Collection)",
    nameZh: '周年波纹珍藏 (如：团圆的波纹珍藏)',
    priceUsd: 19.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'anniversary',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 0,
    radiantTides: 10,
    forgingTides: 10,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'pioneer_podcast_insider',
    nameEn: 'Pioneer Podcast: Insider Channel',
    nameZh: '先约电台 · 寰宇频道',
    priceUsd: 9.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'battle_pass',
    rotatesNameByVersion: false,
    lunite: 0,
    astrite: 680,
    radiantTides: 5,
    forgingTides: 0,
    lustrousTides: 2,
    countsForSpendingEvents: false,
    notes: 'Does NOT count toward cumulative spending events (e.g., Moonlit Path)',
  },
  // All 6 First-Time 2x Lunite Top-Ups (reset annually on Anniversary)
  {
    id: 'lunite_first_2999',
    nameEn: '$29.99 First-Time 2× Lunite (3,960)',
    nameZh: '$29.99 首充双倍月相 (3,960)',
    priceUsd: 29.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 3960,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_first_4999',
    nameEn: '$49.99 First-Time 2× Lunite (6,560)',
    nameZh: '$49.99 首充双倍月相 (6,560)',
    priceUsd: 49.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 6560,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_first_1499',
    nameEn: '$14.99 First-Time 2× Lunite (1,960)',
    nameZh: '$14.99 首充双倍月相 (1,960)',
    priceUsd: 14.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 1960,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_first_9999',
    nameEn: '$99.99 First-Time 2× Lunite (12,960)',
    nameZh: '$99.99 首充双倍月相 (12,960)',
    priceUsd: 99.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 12960,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_first_099',
    nameEn: '$0.99 First-Time 2× Lunite (120)',
    nameZh: '$0.99 首充双倍月相 (120)',
    priceUsd: 0.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 120,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_first_499',
    nameEn: '$4.99 First-Time 2× Lunite (600)',
    nameZh: '$4.99 首充双倍月相 (600)',
    priceUsd: 4.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    rotatesNameByVersion: false,
    lunite: 600,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  // Rotating Per-Phase & Per-Month Limited Bundles
  {
    id: 'radiant_999',
    nameEn: '[Theme] Radiant Pass / Coll. I',
    nameZh: '[主题]浮金订阅 / 浮金珍藏Ⅰ',
    priceUsd: 9.99,
    cadence: 'per_phase',
    maxPurchases: 1,
    category: 'bundle_limited',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 400,
    radiantTides: 5,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: 'Resets each Convene phase (2× per version); v4.0 name: CoLynch’s Radiant Pass',
  },
  {
    id: 'forging_999',
    nameEn: '[Theme] Forging Pass / Coll.',
    nameZh: '[主题]铸潮订阅 / 铸潮珍藏',
    priceUsd: 9.99,
    cadence: 'per_phase',
    maxPurchases: 1,
    category: 'bundle_limited',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 400,
    radiantTides: 0,
    forgingTides: 5,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: 'Resets each Convene phase (2× per version); weapon-locked tides',
  },
  {
    id: 'monthly_1999',
    nameEn: '[Theme] Monthly Collection / Aid',
    nameZh: '[主题]月度精选 / 月度驰援',
    priceUsd: 19.99,
    cadence: 'per_month',
    maxPurchases: 1,
    category: 'bundle_limited',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 500,
    radiantTides: 5,
    forgingTides: 5,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: 'Resets monthly; v4.0 name: CoLynch’s Monthly Collection',
  },
  {
    id: 'special_mega_3999',
    nameEn: 'Special Version Mega Pack (e.g., Astro-Calibration Protocol)',
    nameZh: '特别版本大礼包 (如：星寰校准协议)',
    priceUsd: 39.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'bundle_special',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 4200,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'radiant_2999',
    nameEn: '[Theme] Radiant Collection [II]',
    nameZh: '[主题]浮金臻选 / 浮金珍藏Ⅱ',
    priceUsd: 29.99,
    cadence: 'per_phase',
    maxPurchases: 1,
    category: 'bundle_limited',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 500,
    radiantTides: 15,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: 'Resets each Convene phase; v4.0 dropped II -> CoLynch’s Radiant Collection',
  },
  // All 6 Permanent Repeat Lunite Top-Ups
  {
    id: 'lunite_repeat_9999',
    nameEn: '$99.99 Repeat Lunite (8,080)',
    nameZh: '$99.99 常规月相 (8,080)',
    priceUsd: 99.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 8080,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_repeat_4999',
    nameEn: '$49.99 Repeat Lunite (3,880)',
    nameZh: '$49.99 常规月相 (3,880)',
    priceUsd: 49.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 3880,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_repeat_2999',
    nameEn: '$29.99 Repeat Lunite (2,240)',
    nameZh: '$29.99 常规月相 (2,240)',
    priceUsd: 29.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 2240,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_repeat_1499',
    nameEn: '$14.99 Repeat Lunite (1,090)',
    nameZh: '$14.99 常规月相 (1,090)',
    priceUsd: 14.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 1090,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_repeat_499',
    nameEn: '$4.99 Repeat Lunite (330)',
    nameZh: '$4.99 常规月相 (330)',
    priceUsd: 4.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 330,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'lunite_repeat_099',
    nameEn: '$0.99 Repeat Lunite (60)',
    nameZh: '$0.99 常规月相 (60)',
    priceUsd: 0.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    rotatesNameByVersion: false,
    lunite: 60,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  // Traps & Non-Pull Packs
  {
    id: 'pioneer_podcast_connoisseur',
    nameEn: 'Pioneer Podcast: Connoisseur Channel (TRAP)',
    nameZh: '先约电台 · 寰宇特约',
    priceUsd: 19.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'battle_pass',
    rotatesNameByVersion: false,
    lunite: 0,
    astrite: 680,
    radiantTides: 5,
    forgingTides: 0,
    lustrousTides: 5,
    countsForSpendingEvents: false,
    notes: '+$10 over Insider for 0 extra limited pulls',
  },
  {
    id: 'mats_trap_1999',
    nameEn: '[Theme] Battlesong / Gleaner / Tuning (MATS TRAP)',
    nameZh: '[主题]战歌 / 拾遗 / 调谐精选',
    priceUsd: 19.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'trap_mats',
    rotatesNameByVersion: true,
    lunite: 0,
    astrite: 600,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
  },
  {
    id: 'awakening_bundle_ps5',
    nameEn: 'Awakening Bundle (PS5, STANDARD ONLY)',
    nameZh: '初醒礼包 (仅常驻)',
    priceUsd: 9.99,
    cadence: 'one_time',
    maxPurchases: 1,
    category: 'trap_standard',
    rotatesNameByVersion: false,
    lunite: 0,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 5,
    countsForSpendingEvents: true,
  },
  {
    id: 'sages_solvent_aid',
    nameEn: "Sage's Solvent Aid",
    nameZh: '遍历者的溶剂援护',
    priceUsd: 4.99,
    cadence: 'per_month',
    maxPurchases: 1,
    category: 'stamina',
    rotatesNameByVersion: false,
    lunite: 0,
    astrite: 0,
    radiantTides: 0,
    forgingTides: 0,
    lustrousTides: 0,
    countsForSpendingEvents: true,
    notes: '7 Crystal Solvents + 60k Shell Credits (0 pulls)',
  },
];

export interface WuwaValuationOptions {
  /** If true, values Forging Tides (weapon-locked) at 0 for Resonator-only players. Default false. */
  readonly resonatorOnly?: boolean;
  /** Optional Afterglow Coral-to-Tide geometric reinvestment multiplier M (default 1.0 = save for Wavebands). */
  readonly coralToTidesMultiplier?: number;
}

export interface WuwaPackMetrics {
  readonly pack: WuwaShopPack;
  readonly flexiblePulls: number;
  readonly usableLimitedPulls: number;
  /** Relative savings vs. unlimited Repeat $99.99 baseline ($1.98/pull). */
  readonly vsRepeat9999DeltaPct: number;
}

/**
 * Computes exact $/pull for every pack in the WuWa US USD shop catalog.
 */
export function valueWuwaShop(
  options: WuwaValuationOptions = {},
): ValuedPack<WuwaPackMetrics>[] {
  const resonatorOnly = options.resonatorOnly ?? false;
  const coralMult = options.coralToTidesMultiplier ?? 1.0;
  const astritePerPull = WUWA_CONVENE_RULES.astritePerPull;
  const repeat9999UsdPerPull = 99.99 / ((8080 / astritePerPull) * coralMult);

  const valued = WUWA_SHOP_CATALOG.map((pack): ValuedPack<WuwaPackMetrics> => {
    const flexiblePulls = (pack.lunite + pack.astrite) / astritePerPull;
    const weaponPulls = resonatorOnly ? 0 : pack.forgingTides;
    const usableLimitedPulls = flexiblePulls + pack.radiantTides + weaponPulls;
    const effectivePulls = usableLimitedPulls * coralMult;
    const usdPerPull = effectivePulls > 0 ? pack.priceUsd / effectivePulls : Infinity;
    const vsRepeat9999DeltaPct =
      Number.isFinite(usdPerPull) ? (1 - usdPerPull / repeat9999UsdPerPull) * 100 : -Infinity;

    return {
      id: pack.id,
      nameEn: pack.nameEn,
      nameZh: pack.nameZh,
      priceUsd: pack.priceUsd,
      cadence: pack.cadence,
      maxPurchases: pack.maxPurchases,
      effectivePulls,
      usdPerPull,
      meta: {
        pack,
        flexiblePulls,
        usableLimitedPulls,
        vsRepeat9999DeltaPct,
      },
    };
  });

  return rankValuedPacks(valued);
}

export interface WuwaAccessoryComparison {
  readonly debutUsd: number;
  readonly laterAstrite: number;
  readonly pullsSaved: number;
  readonly impliedUsdPerPull: number;
  readonly recommendation: 'debut_usd' | 'wait_astrite';
}

/**
 * Evaluates debut USD ($3.99) vs. next-patch Astrite (400 = 2.50 pulls -> $1.60/pull)
 * for v3.4+ Resonator Accessories (配饰).
 */
export function evaluateWuwaAccessory(
  nextMarginalUsdPerPull: number,
  debutUsd = 3.99,
  laterAstrite = 400,
): WuwaAccessoryComparison {
  const pullsSaved = laterAstrite / WUWA_CONVENE_RULES.astritePerPull;
  const impliedUsdPerPull = debutUsd / pullsSaved;
  return {
    debutUsd,
    laterAstrite,
    pullsSaved,
    impliedUsdPerPull,
    recommendation: impliedUsdPerPull < nextMarginalUsdPerPull ? 'debut_usd' : 'wait_astrite',
  };
}

/** Prerequisite-aware USD budget / pull-target planner for WuWa US shop. */
export function planWuwaShopPurchases(
  planOptions: PurchasePlanOptions,
  valuationOptions: WuwaValuationOptions = {},
): PurchasePlan<WuwaPackMetrics> {
  return planPackPurchases(valueWuwaShop(valuationOptions), planOptions);
}
