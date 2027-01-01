import {
  planPackPurchases,
  rankValuedPacks,
  type PackCadence,
  type PurchasePlan,
  type PurchasePlanOptions,
  type ValuedPack,
} from '@gacha-lens/core';
import { ENDFIELD_CURRENCY } from './banners.js';

export type EndfieldPackCategory =
  | 'subscription'
  | 'battle_pass'
  | 'topup_first'
  | 'topup_repeat'
  | 'bundle_limited'
  | 'bundle_at'
  | 'trap_standard';

export interface EndfieldShopPack {
  readonly id: string;
  readonly nameEn: string;
  readonly nameZh: string;
  readonly priceUsd: number;
  readonly cadence: PackCadence;
  readonly maxPurchases: number;
  readonly category: EndfieldPackCategory;
  /** Paid Origeometry (衍质源石). */
  readonly origeometry: number;
  /** Direct Oroberyl (嵌晶玉). */
  readonly oroberyl: number;
  /** Direct Chartered / banner-locked limited pulls (特许寻访凭证). */
  readonly charteredPermits: number;
  /** Direct Arsenal Tickets (武库配额). */
  readonly arsenalTickets: number;
  /** Standard-banner-only Basic HH Permits (基础寻访凭证) — excluded from limited pull value. */
  readonly standardPermits: number;
  readonly requires?: ReadonlyArray<{ readonly packId: string; readonly count: number }>;
  readonly notes?: string;
}

/**
 * Complete Americas/Europe US USD shop catalog for Arknights: Endfield (明日方舟：终末地).
 * Verified against docs/endfield/usd-value.md (US PS Store, US App Store, v2.0 catalog).
 */
export const ENDFIELD_SHOP_CATALOG: readonly EndfieldShopPack[] = [
  {
    id: 'monthly_pass',
    nameEn: 'Monthly Pass',
    nameZh: '月卡',
    priceUsd: 4.99,
    cadence: 'per_month',
    maxPurchases: 1,
    category: 'subscription',
    origeometry: 12,
    oroberyl: 6000,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
    notes: '30-day delivery: 12 Orig + 200 Oroberyl/day',
  },
  {
    id: 'protocol_customized',
    nameEn: 'Protocol Customized (Paid BP)',
    nameZh: '协议定制',
    priceUsd: 9.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'battle_pass',
    origeometry: 36, // 20 base + 16 paid track
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 2400,
    standardPermits: 0,
    notes: 'Includes BP 6★ Weapon Supply box & upgrade mats (unpriced bonus)',
  },
  {
    id: 'version_collection_099',
    nameEn: 'Version Collection Pack (Wondrous View)',
    nameZh: '向渊妙趣',
    priceUsd: 0.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 1,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'grand_vision_arsenal',
    nameEn: 'Grand Vision Arsenal',
    nameZh: '宏愿兵装组合包',
    priceUsd: 0.99,
    cadence: 'one_time',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 6,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
    notes: 'Includes 6★ Sword Grand Vision (unpriced bonus)',
  },
  {
    id: 'all_rounder_bundle',
    nameEn: 'All Rounder Bundle',
    nameZh: '全面人才组合包',
    priceUsd: 19.99,
    cadence: 'one_time',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 10,
    arsenalTickets: 2000,
    standardPermits: 0,
  },
  // All 6 First-Time Origeometry Top-Ups ($1.99 is 3x, others are 2x; reset on anniversary)
  {
    id: 'topup_first_199',
    nameEn: '$1.99 First Top-Up (3×, Mine bits)',
    nameZh: '$1.99 首充 3 倍 (12 源石)',
    priceUsd: 1.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 12,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_first_6999',
    nameEn: '$69.99 First Top-Up (2×, Mine a crate)',
    nameZh: '$69.99 首充双倍 (388 源石)',
    priceUsd: 69.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 388,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_first_2099',
    nameEn: '$20.99 First Top-Up (2×, Mine a bag)',
    nameZh: '$20.99 首充双倍 (114 源石)',
    priceUsd: 20.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 114,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_first_3399',
    nameEn: '$33.99 First Top-Up (2×, Mine a box)',
    nameZh: '$33.99 首充双倍 (184 源石)',
    priceUsd: 33.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 184,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_first_1299',
    nameEn: '$12.99 First Top-Up (2×, Mine a pile)',
    nameZh: '$12.99 首充双倍 (68 源石)',
    priceUsd: 12.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 68,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_first_899',
    nameEn: '$8.99 First Top-Up (2×, Mine a set)',
    nameZh: '$8.99 首充双倍 (42 源石)',
    priceUsd: 8.99,
    cadence: 'anniversary',
    maxPurchases: 1,
    category: 'topup_first',
    origeometry: 42,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  // Recurring Limited Bundles
  {
    id: 'banner_pu_hh_1499',
    nameEn: 'Banner / PU HH Bundle (e.g., Qingbo)',
    nameZh: '临渊寻访组合包',
    priceUsd: 14.99,
    cadence: 'per_banner',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 10,
    arsenalTickets: 0,
    standardPermits: 0,
    notes: 'Banner-locked limited 10-pull',
  },
  {
    id: 'companionship_celebration_4499',
    nameEn: 'Companionship Celebration Bundle',
    nameZh: '相伴庆典组合包',
    priceUsd: 44.99,
    cadence: 'event',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 30,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'protocol_flow_2999',
    nameEn: 'Protocol Flow Bundle',
    nameZh: '协议源流组合包',
    priceUsd: 29.99,
    cadence: 'per_version',
    maxPurchases: 1,
    category: 'bundle_limited',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 10,
    arsenalTickets: 2000,
    standardPermits: 0,
  },
  // Tiered Pure Arsenal Ticket Ladder ($13.99 -> 3x $16.99 -> 3x $49.99 & 3x $19.99)
  {
    id: 'value_at_1399',
    nameEn: 'Value Arsenal Ticket Pack',
    nameZh: '特惠武库配额包',
    priceUsd: 13.99,
    cadence: 'per_banner',
    maxPurchases: 1,
    category: 'bundle_at',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 2000,
    standardPermits: 0,
  },
  {
    id: 'discount_at_1699',
    nameEn: 'Discount Arsenal Bundle',
    nameZh: '优惠武库组合包',
    priceUsd: 16.99,
    cadence: 'per_banner',
    maxPurchases: 3,
    category: 'bundle_at',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 2000,
    standardPermits: 0,
    requires: [{ packId: 'value_at_1399', count: 1 }],
  },
  {
    id: 'loaded_at_4999',
    nameEn: 'Loaded Arsenal Bundle',
    nameZh: '满载武库组合包',
    priceUsd: 49.99,
    cadence: 'per_banner',
    maxPurchases: 3,
    category: 'bundle_at',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 5280,
    standardPermits: 0,
    requires: [{ packId: 'discount_at_1699', count: 3 }],
  },
  {
    id: 'standard_at_1999',
    nameEn: 'Standard Arsenal Bundle',
    nameZh: '标准武库组合包',
    priceUsd: 19.99,
    cadence: 'per_banner',
    maxPurchases: 3,
    category: 'bundle_at',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 2000,
    standardPermits: 0,
    requires: [{ packId: 'discount_at_1699', count: 3 }],
  },
  // All 6 Permanent Repeat Origeometry Top-Ups
  {
    id: 'topup_repeat_6999',
    nameEn: '$69.99 Repeat Top-Up (+48)',
    nameZh: '$69.99 常规充值 (242 源石)',
    priceUsd: 69.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 242,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_repeat_3399',
    nameEn: '$33.99 Repeat Top-Up (+20)',
    nameZh: '$33.99 常规充值 (112 源石)',
    priceUsd: 33.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 112,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_repeat_2099',
    nameEn: '$20.99 Repeat Top-Up (+11)',
    nameZh: '$20.99 常规充值 (68 源石)',
    priceUsd: 20.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 68,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_repeat_1299',
    nameEn: '$12.99 Repeat Top-Up (+6)',
    nameZh: '$12.99 常规充值 (40 源石)',
    priceUsd: 12.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 40,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_repeat_199',
    nameEn: '$1.99 Repeat Top-Up (+2)',
    nameZh: '$1.99 常规充值 (6 源石)',
    priceUsd: 1.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 6,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  {
    id: 'topup_repeat_899',
    nameEn: '$8.99 Repeat Top-Up (+5)',
    nameZh: '$8.99 常规充值 (26 源石)',
    priceUsd: 8.99,
    cadence: 'unlimited',
    maxPurchases: Infinity,
    category: 'topup_repeat',
    origeometry: 26,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 0,
  },
  // Standard-Only Trap
  {
    id: 'hr_support_trap',
    nameEn: 'HR Support Bundle (STANDARD ONLY)',
    nameZh: '人事支援组合包 (仅常驻)',
    priceUsd: 14.99,
    cadence: 'weekly',
    maxPurchases: 1,
    category: 'trap_standard',
    origeometry: 0,
    oroberyl: 0,
    charteredPermits: 0,
    arsenalTickets: 0,
    standardPermits: 10,
    notes: '10 Basic HH Permits (standard banner only) — 0 limited pulls',
  },
];

export type EndfieldDossierMode = 'consecutive' | 'saver_120';

export interface EndfieldValuationOptions {
  /**
   * Preference ratio w = (value of 1 sig weapon) / (value of 1 wanted UP char).
   * Default 1.0 (1:1). Use 0 for char-only, 0.5 for char-first, Infinity for pure AT/weapon-only.
   */
  readonly weaponToCharRatio?: number;
  /** 'consecutive' uses 71.71/5.547 = 12.93 (Dossier active); 'saver_120' uses 79.29/5.547 = 14.29. */
  readonly dossierMode?: EndfieldDossierMode;
  /** Effective Bond Quota pull rebate per paid pull (default 0.066 for realistic Year-1 non-dupe UP). */
  readonly bondQuotaRebateRate?: number;
  /** Arsenal Issues (10x) generated per reinvested character pull (default 0.046 incl. 30-pull UR + spark). */
  readonly atIssuesPerCharPull?: number;
}

export interface EndfieldPackMetrics {
  readonly pack: EndfieldShopPack;
  /** Direct character pulls (before Bond Quota reinvestment). */
  readonly directCharPulls: number;
  /** Reinvested character pulls (C). */
  readonly reinvestedCharPulls: number;
  /** Direct 10x Weapon Issues from AT in pack. */
  readonly directWeaponIssues: number;
  /** Total 10x Weapon Issues (W = direct + char-pull AT byproduct). */
  readonly totalWeaponIssues: number;
  /** USD per 10x Issue if converting Origeometry 1:25 directly to AT (w -> Infinity limit). */
  readonly usdPerIssueDirectAt: number;
  /** Break-even w above which $13.99 Value AT Pack beats this pack (Infinity = always dominates). */
  readonly breakEvenWVsValueAt: number;
}

export const ENDFIELD_ISSUE_TO_CHAR_FACTOR: Readonly<Record<EndfieldDossierMode, number>> = {
  consecutive: 71.71 / 5.547, // 12.9277 (~12.93)
  saver_120: 79.29 / 5.547, // 14.2942 (~14.29)
};

/**
 * Computes effective $/pull and secondary metrics for every pack in the Endfield US USD catalog.
 */
export function valueEndfieldShop(
  options: EndfieldValuationOptions = {},
): ValuedPack<EndfieldPackMetrics>[] {
  const w = options.weaponToCharRatio ?? 1.0;
  const dossierMode = options.dossierMode ?? 'consecutive';
  const r = options.bondQuotaRebateRate ?? 0.066;
  const atPerCharPull = options.atIssuesPerCharPull ?? 0.046;

  const k = ENDFIELD_ISSUE_TO_CHAR_FACTOR[dossierMode];
  const reinvestMult = 1 / (1 - r);
  const { oroberylPerPull, origToOroberyl, origToAt, atPerIssue } = ENDFIELD_CURRENCY;

  // Baseline $13.99 Value AT Pack: W_base = (2000 / 1980) / 13.99 Issues per $1
  const valueAtIssuesPerDollar = 2000 / atPerIssue / 13.99;

  const valued = ENDFIELD_SHOP_CATALOG.map((pack): ValuedPack<EndfieldPackMetrics> => {
    const directCharPulls =
      pack.charteredPermits + (pack.oroberyl + pack.origeometry * origToOroberyl) / oroberylPerPull;
    const reinvestedCharPulls = directCharPulls * reinvestMult;
    const directWeaponIssues = pack.arsenalTickets / atPerIssue;
    const totalWeaponIssues = directWeaponIssues + reinvestedCharPulls * atPerCharPull;

    // Pure AT / Weapon-only limit (convert Origeometry 1:25 directly to AT; Oroberyl/permits still yield AT byproduct)
    const nonOrigCharPulls =
      (pack.charteredPermits + pack.oroberyl / oroberylPerPull) * reinvestMult;
    const directAtConversionIssues =
      (pack.arsenalTickets + pack.origeometry * origToAt) / atPerIssue +
      nonOrigCharPulls * atPerCharPull;
    const usdPerIssueDirectAt =
      directAtConversionIssues > 0 ? pack.priceUsd / directAtConversionIssues : Infinity;

    // Effective equivalent character pulls (when w is finite) or direct 10x Issues (when w = Infinity)
    const effectivePulls = Number.isFinite(w)
      ? reinvestedCharPulls + k * w * totalWeaponIssues
      : directAtConversionIssues;
    const usdPerPull = effectivePulls > 0 ? pack.priceUsd / effectivePulls : Infinity;

    // Break-even w vs $13.99 Value AT:
    // (C / price) + k * w * (W / price) = k * w * W_base  =>  w* = (C / price) / (k * (W_base - W / price))
    const cPerDollar = reinvestedCharPulls / pack.priceUsd;
    const wPerDollar = totalWeaponIssues / pack.priceUsd;
    let breakEvenWVsValueAt: number;
    if (cPerDollar <= 0) {
      breakEvenWVsValueAt = 0;
    } else if (wPerDollar >= valueAtIssuesPerDollar) {
      breakEvenWVsValueAt = Infinity; // Dominates $13.99 AT at every w >= 0
    } else {
      breakEvenWVsValueAt = cPerDollar / (k * (valueAtIssuesPerDollar - wPerDollar));
    }

    return {
      id: pack.id,
      nameEn: pack.nameEn,
      nameZh: pack.nameZh,
      priceUsd: pack.priceUsd,
      cadence: pack.cadence,
      maxPurchases: pack.maxPurchases,
      effectivePulls,
      usdPerPull,
      requires: pack.requires,
      meta: {
        pack,
        directCharPulls,
        reinvestedCharPulls,
        directWeaponIssues,
        totalWeaponIssues,
        usdPerIssueDirectAt,
        breakEvenWVsValueAt,
      },
    };
  });

  return rankValuedPacks(valued);
}

/**
 * Direct-conversion threshold w_cap above which converting 79.2 Origeometry 1:25 directly to AT
 * beats converting 1:75 to Oroberyl and earning AT via character pulls (~2.37x default).
 */
export function computeDirectAtConversionCap(
  options: Omit<EndfieldValuationOptions, 'weaponToCharRatio'> = {},
): { readonly pullsPerNetIssue: number; readonly wCap: number } {
  const dossierMode = options.dossierMode ?? 'consecutive';
  const r = options.bondQuotaRebateRate ?? 0.066;
  const atPerCharPull = options.atIssuesPerCharPull ?? 0.046;
  const k = ENDFIELD_ISSUE_TO_CHAR_FACTOR[dossierMode];

  // 79.2 Origeometry -> 1.000 Issue directly OR 11.88 direct char pulls
  const directCharPulls = (ENDFIELD_CURRENCY.atPerIssue / ENDFIELD_CURRENCY.origToAt) *
    (ENDFIELD_CURRENCY.origToOroberyl / ENDFIELD_CURRENCY.oroberylPerPull);
  const reinvestedPulls = directCharPulls / (1 - r);
  const byproductIssues = reinvestedPulls * atPerCharPull;
  const netExtraIssues = 1 - byproductIssues;
  const pullsPerNetIssue = reinvestedPulls / netExtraIssues;
  return { pullsPerNetIssue, wCap: pullsPerNetIssue / k };
}

export interface EndfieldCosmeticComparison {
  readonly origCost: number;
  readonly directUsd: number;
  readonly equivPullsSaved: number;
  readonly impliedUsdPerPull: number;
  readonly recommendation: 'direct_usd' | 'origeometry';
}

/**
 * Evaluates whether to buy an Endfield Outfit/Accessory with Direct USD or Origeometry
 * given your next marginal pack's $/pull at preference ratio w.
 */
export function evaluateEndfieldCosmetic(
  origCost: number,
  directUsd: number,
  nextMarginalUsdPerPull: number,
  options: EndfieldValuationOptions = {},
): EndfieldCosmeticComparison {
  const w = options.weaponToCharRatio ?? 1.0;
  const dossierMode = options.dossierMode ?? 'consecutive';
  const r = options.bondQuotaRebateRate ?? 0.066;
  const atPerCharPull = options.atIssuesPerCharPull ?? 0.046;
  const k = ENDFIELD_ISSUE_TO_CHAR_FACTOR[dossierMode];

  const directPulls =
    (origCost * ENDFIELD_CURRENCY.origToOroberyl) / ENDFIELD_CURRENCY.oroberylPerPull;
  const reinvested = directPulls / (1 - r);
  const equivPullsSaved = reinvested * (1 + k * w * atPerCharPull);
  const impliedUsdPerPull = directUsd / equivPullsSaved;

  return {
    origCost,
    directUsd,
    equivPullsSaved,
    impliedUsdPerPull,
    recommendation: impliedUsdPerPull < nextMarginalUsdPerPull ? 'direct_usd' : 'origeometry',
  };
}

/** Prerequisite-aware USD budget / pull-target planner for Endfield US shop. */
export function planEndfieldShopPurchases(
  planOptions: PurchasePlanOptions,
  valuationOptions: EndfieldValuationOptions = {},
): PurchasePlan<EndfieldPackMetrics> {
  return planPackPurchases(valueEndfieldShop(valuationOptions), planOptions);
}
