import { createRng, summarizeSamples, type SampleSummary } from '@gacha-lens/core';
import {
  ENDFIELD_CURRENCY,
  ENDFIELD_DUPE_PROFILES,
  ENDFIELD_OPERATOR_RULES,
  ENDFIELD_WEAPON_RULES,
  endfieldOperatorHazard,
  type EndfieldDupeProfile,
} from './banners.js';

export interface EndfieldOperatorSimOptions {
  /** Desired number of featured 6★ copies (1 = P0, 6 = P5 max). Default 1. */
  readonly targetCopies?: number;
  /** Starting 6★ pity counter (0..79). Default 0. */
  readonly startPity6?: number;
  /** Starting 5★ pity counter (0..9). Default 0. */
  readonly startPity5?: number;
  /** Paid pulls already spent on the current Chartered banner (0..119). Default 0. */
  readonly startBannerPulls?: number;
  /** Whether the 120-pull spark is still available on this banner. Default true. */
  readonly sparkAvailable?: boolean;
  /** Include 30-pull free Urgent Recruitment (加急招募). Default true. */
  readonly includeUrgentRecruitment?: boolean;
  /** Account dupe profile for Bond Quota (保障配额) cashback. Default 'year1_non_dupe_up'. */
  readonly dupeProfile?: EndfieldDupeProfile;
  /** Number of Monte Carlo trials. Default 20_000. */
  readonly trials?: number;
  /** Deterministic RNG seed. Default 20260101. */
  readonly seed?: number;
}

export interface EndfieldOperatorSimResult {
  readonly trials: number;
  readonly targetCopies: number;
  readonly paidPulls: SampleSummary;
  readonly totalSixStars: SampleSummary;
  readonly arsenalTickets: SampleSummary;
  readonly weaponIssuesEarned: SampleSummary;
  readonly bondQuota: SampleSummary;
  readonly bondQuotaPulls: SampleSummary;
  readonly probTriggerDossier: number;
  readonly probHitSpark120: number;
  /** Probability of reaching targetCopies within `maxPulls` paid pulls. */
  readonly probWithinPulls: (maxPulls: number) => number;
}

/**
 * Seeded Monte Carlo simulator for Arknights: Endfield Chartered Headhunting (特许寻访).
 * Models 6★-overrides-5★, 80 pity, 120 spark, 240 Potency Token, 30-pull Urgent Recruitment,
 * 60-pull Dossier trigger, Arsenal Tickets, and Bond Quota.
 */
export function simulateEndfieldOperator(
  options: EndfieldOperatorSimOptions = {},
): EndfieldOperatorSimResult {
  const targetCopies = options.targetCopies ?? 1;
  const startPity6 = options.startPity6 ?? 0;
  const startPity5 = options.startPity5 ?? 0;
  const startBannerPulls = options.startBannerPulls ?? 0;
  const sparkAvailableInit = options.sparkAvailable ?? true;
  const includeUr = options.includeUrgentRecruitment ?? true;
  const dupeProfile = options.dupeProfile ?? 'year1_non_dupe_up';
  const trials = options.trials ?? 20_000;
  const seed = options.seed ?? 20260101;

  if (!Number.isInteger(targetCopies) || targetCopies < 1 || targetCopies > 6) {
    throw new RangeError(`targetCopies must be integer in [1, 6], got ${targetCopies}`);
  }

  const rng = createRng(seed);
  const { atByproduct, atPerIssue, bondQuota } = ENDFIELD_CURRENCY;
  const dupeRates = ENDFIELD_DUPE_PROFILES[dupeProfile];
  const {
    hardPity,
    pity5,
    base5Rate,
    base6Rate,
    featuredRate,
    sparkPulls,
    tokenMilestonePulls,
    urgentRecruitmentTrigger,
    dossierTrigger,
  } = ENDFIELD_OPERATOR_RULES;

  const paidPullsArr = new Float64Array(trials);
  const sixStarsArr = new Float64Array(trials);
  const atArr = new Float64Array(trials);
  const issuesArr = new Float64Array(trials);
  const bqArr = new Float64Array(trials);
  const bqPullsArr = new Float64Array(trials);

  let dossierCount = 0;
  let sparkCount = 0;

  for (let t = 0; t < trials; t++) {
    let p6 = startPity6;
    let p5 = startPity5;
    let bannerPulls = startBannerPulls;
    let paidPulls = 0;
    let copies = 0;
    let sixStars = 0;
    let at = 0;
    let bq = 0;
    let sparkAvailable = sparkAvailableInit && startBannerPulls < sparkPulls;
    let urDone = startBannerPulls >= urgentRecruitmentTrigger;
    let dossierDone = startBannerPulls >= dossierTrigger;

    while (copies < targetCopies) {
      paidPulls++;
      bannerPulls++;

      if (!dossierDone && bannerPulls >= dossierTrigger) {
        dossierDone = true;
        dossierCount++;
      }

      if (sparkAvailable && bannerPulls === sparkPulls) {
        // 120-pull one-time featured guarantee
        sparkAvailable = false;
        sparkCount++;
        copies++;
        sixStars++;
        at += atByproduct.star6;
        // First copy from spark is new (unless whale_all_dupe), subsequent copies are dupes
        if (copies > 1 || dupeProfile === 'whale_all_dupe') {
          bq += bondQuota.star6Dupe;
        }
        p6 = 0;
        p5 = 0;
      } else {
        const q6 = endfieldOperatorHazard(p6 + 1);
        const r = rng.next();
        const p5Hit = p5 === pity5 - 1 ? 1 - q6 : Math.min(base5Rate, 1 - q6);

        if (r < q6) {
          sixStars++;
          at += atByproduct.star6;
          p6 = 0;
          p5 = 0;
          if (rng.next() < featuredRate) {
            copies++;
            sparkAvailable = false;
            if (copies > 1 || dupeProfile === 'whale_all_dupe') {
              bq += bondQuota.star6Dupe;
            }
          } else {
            // Off-rate 6★: dupe probability depends on account maturity
            const offRateDupeProb =
              dupeProfile === 'floor_5star_only'
                ? 0
                : dupeProfile === 'year1_non_dupe_up'
                  ? 0.5
                  : 1.0;
            if (rng.next() < offRateDupeProb) {
              bq += bondQuota.star6Dupe;
            }
          }
        } else if (r < q6 + p5Hit) {
          at += atByproduct.star5;
          p6++;
          p5 = 0;
          if (rng.next() < dupeRates.star5DupeProb) {
            bq += bondQuota.star5Dupe;
          }
        } else {
          at += atByproduct.star4;
          p6++;
          p5++;
        }
      }

      // Every 240 paid pulls on the same Chartered banner grants a bonus Potency Token (+1 copy)
      if (bannerPulls % tokenMilestonePulls === 0) {
        copies++;
      }

      // 30-pull Urgent Recruitment (加急招募): free 10-pull at flat base rates, does NOT touch pity or spark
      if (includeUr && !urDone && bannerPulls === urgentRecruitmentTrigger && copies < targetCopies) {
        urDone = true;
        let urHitFivePlus = false;
        for (let slot = 1; slot <= 10; slot++) {
          const u = rng.next();
          const slotP5 = slot === 10 && !urHitFivePlus ? 1 - base6Rate : base5Rate;
          if (u < base6Rate) {
            urHitFivePlus = true;
            sixStars++;
            at += atByproduct.star6;
            if (rng.next() < featuredRate) {
              copies++;
              if (copies > 1 || dupeProfile === 'whale_all_dupe') {
                bq += bondQuota.star6Dupe;
              }
            } else {
              const offRateDupeProb =
                dupeProfile === 'floor_5star_only'
                  ? 0
                  : dupeProfile === 'year1_non_dupe_up'
                    ? 0.5
                    : 1.0;
              if (rng.next() < offRateDupeProb) {
                bq += bondQuota.star6Dupe;
              }
            }
          } else if (u < base6Rate + slotP5) {
            urHitFivePlus = true;
            at += atByproduct.star5;
            if (rng.next() < dupeRates.star5DupeProb) {
              bq += bondQuota.star5Dupe;
            }
          } else {
            at += atByproduct.star4;
          }
        }
      }

      // Safety cap to prevent pathological runs
      if (paidPulls > hardPity * 20) break;
    }

    paidPullsArr[t] = paidPulls;
    sixStarsArr[t] = sixStars;
    atArr[t] = at;
    issuesArr[t] = at / atPerIssue;
    bqArr[t] = bq;
    bqPullsArr[t] = bq / bondQuota.costPerCharteredPermit;
  }

  const sortedPulls = new Float64Array(paidPullsArr).sort();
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
    targetCopies,
    paidPulls: summarizeSamples(paidPullsArr),
    totalSixStars: summarizeSamples(sixStarsArr),
    arsenalTickets: summarizeSamples(atArr),
    weaponIssuesEarned: summarizeSamples(issuesArr),
    bondQuota: summarizeSamples(bqArr),
    bondQuotaPulls: summarizeSamples(bqPullsArr),
    probTriggerDossier: dossierCount / trials,
    probHitSpark120: sparkCount / trials,
    probWithinPulls,
  };
}

export interface EndfieldWeaponSimOptions {
  /** Desired featured 6★ weapon copies (1..6, P5 = 6). Default 1. */
  readonly targetCopies?: number;
  /** Starting 6★ weapon-slot pity (0..39). Default 0. */
  readonly startPity6?: number;
  /** Issues already pulled on this Arsenal banner (0..). Default 0. */
  readonly startIssues?: number;
  /** Whether the 8-Issue spark is still available. Default true. */
  readonly sparkAvailable?: boolean;
  /** Number of Monte Carlo trials. Default 20_000. */
  readonly trials?: number;
  /** Deterministic RNG seed. Default 20260102. */
  readonly seed?: number;
}

export interface EndfieldWeaponSimResult {
  readonly trials: number;
  readonly targetCopies: number;
  readonly issues: SampleSummary;
  readonly arsenalTickets: SampleSummary;
  readonly totalSixStarWeapons: SampleSummary;
  readonly probWithinIssues: (maxIssues: number) => number;
}

/**
 * Seeded Monte Carlo simulator for Endfield Arsenal Issue (武库申领) 10x weapon pulls.
 * Models 40-weapon 6★ pity (25/75), 8-Issue one-time featured spark, and 18/34/50... featured milestones.
 */
export function simulateEndfieldWeapon(
  options: EndfieldWeaponSimOptions = {},
): EndfieldWeaponSimResult {
  const targetCopies = options.targetCopies ?? 1;
  const startPity6 = options.startPity6 ?? 0;
  const startIssues = options.startIssues ?? 0;
  const sparkAvailableInit = options.sparkAvailable ?? true;
  const trials = options.trials ?? 20_000;
  const seed = options.seed ?? 20260102;

  if (!Number.isInteger(targetCopies) || targetCopies < 1 || targetCopies > 6) {
    throw new RangeError(`targetCopies must be integer in [1, 6], got ${targetCopies}`);
  }

  const rng = createRng(seed);
  const {
    issueSize,
    atPerIssue,
    base6Rate,
    featuredRate,
    pity6Issues,
    sparkIssues,
    featuredMilestoneFirst,
    milestoneStepIssues,
  } = ENDFIELD_WEAPON_RULES;

  const issuesArr = new Float64Array(trials);
  const atArr = new Float64Array(trials);
  const sixArr = new Float64Array(trials);
  const initDryIssues = Math.min(pity6Issues - 1, Math.max(0, Math.floor(startPity6 / issueSize)));

  for (let t = 0; t < trials; t++) {
    let dryIssues = initDryIssues;
    let totalIssues = startIssues;
    let spentIssues = 0;
    let copies = 0;
    let sixWeapons = 0;
    let sparkAvailable = sparkAvailableInit && startIssues < sparkIssues;

    while (copies < targetCopies) {
      spentIssues++;
      totalIssues++;

      if (sparkAvailable && totalIssues === sparkIssues) {
        sparkAvailable = false;
        copies++;
        sixWeapons++;
        dryIssues = 0;
      } else {
        // Confirmed Issue-level Model A: slots 1..9 roll at 4%; slot 10 forces a 6★
        // only if dryIssues === 3 (3 prior dry Issues) AND slots 1..9 all missed.
        let hitSixInIssue = false;
        for (let slot = 1; slot <= issueSize; slot++) {
          const forceSix = slot === issueSize && dryIssues === pity6Issues - 1 && !hitSixInIssue;
          const hitSix = forceSix ? true : rng.next() < base6Rate;
          if (hitSix) {
            hitSixInIssue = true;
            sixWeapons++;
            if (rng.next() < featuredRate) {
              copies++;
              sparkAvailable = false;
            }
          }
        }
        dryIssues = hitSixInIssue ? 0 : dryIssues + 1;
      }

      // Bonus featured weapon milestone at Issue 18, 34, 50, ... (every 16 Issues after 18)
      if (
        totalIssues >= featuredMilestoneFirst &&
        (totalIssues - featuredMilestoneFirst) % milestoneStepIssues === 0
      ) {
        copies++;
        sixWeapons++;
      }

      if (spentIssues > 200) break;
    }

    issuesArr[t] = spentIssues;
    atArr[t] = spentIssues * atPerIssue;
    sixArr[t] = sixWeapons;
  }

  const sortedIssues = new Float64Array(issuesArr).sort();
  const probWithinIssues = (maxIssues: number): number => {
    let lo = 0;
    let hi = sortedIssues.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if ((sortedIssues[mid] ?? Infinity) <= maxIssues) lo = mid + 1;
      else hi = mid;
    }
    return lo / sortedIssues.length;
  };

  return {
    trials,
    targetCopies,
    issues: summarizeSamples(issuesArr),
    arsenalTickets: summarizeSamples(atArr),
    totalSixStarWeapons: summarizeSamples(sixArr),
    probWithinIssues,
  };
}

export interface EndfieldCombinedSimOptions {
  /** Desired featured 6★ operator copies (1..6, P0 = 1). Default 1. */
  readonly targetOperatorCopies?: number;
  /** Desired featured 6★ weapon copies (1..6, P0 = 1). Default 1. */
  readonly targetWeaponCopies?: number;
  /** Starting operator 6★ pity (0..79). Default 0. */
  readonly startOperatorPity6?: number;
  /** Operator pulls already spent on current Chartered banner (0..119). Default 0. */
  readonly startBannerPulls?: number;
  /** Include 30-pull free Urgent Recruitment (加急招募). Default true. */
  readonly includeUrgentRecruitment?: boolean;
  /** Account dupe profile for Bond Quota (保障配额). Default 'year1_non_dupe_up'. */
  readonly dupeProfile?: EndfieldDupeProfile;
  /** Number of Monte Carlo trials. Default 20_000. */
  readonly trials?: number;
  /** Deterministic RNG seed. Default 20260103. */
  readonly seed?: number;
}

export interface EndfieldCombinedBudgetOutcome {
  readonly jointSuccessProb: number;
  readonly charSuccessProb: number;
  /** Mean unused char pulls among runs that achieved BOTH targets. */
  readonly meanLeftoverCharPulls: number;
  /** Mean unused Arsenal Tickets among runs that achieved BOTH targets. */
  readonly meanLeftoverAt: number;
  /** Mean unused 10x Weapon Issues among runs that achieved BOTH targets. */
  readonly meanLeftoverIssues: number;
  /** Mean missing 10x Issues among runs where Operator succeeded but Weapon fell short. */
  readonly meanWeaponShortfallIssues: number;
}

export interface EndfieldCombinedSimResult {
  readonly trials: number;
  readonly targetOperatorCopies: number;
  readonly targetWeaponCopies: number;
  readonly paidCharPulls: SampleSummary;
  readonly weaponIssuesNeeded: SampleSummary;
  /** Arsenal Tickets generated as byproduct from operator pulls. */
  readonly atFromOperatorPulls: SampleSummary;
  /** Net extra Arsenal Tickets required beyond operator-pull byproduct: max(0, neededAT - earnedAT). */
  readonly netExtraAtNeeded: SampleSummary;
  /** Net extra 10x Issues required beyond operator-pull byproduct (in exact Issues = AT / 1980). */
  readonly netExtraIssuesNeeded: SampleSummary;
  readonly bondQuotaPulls: SampleSummary;
  /** Joint probability of obtaining BOTH operator and sig weapon within (charPullBudget, startingAt). */
  readonly probBothWithinBudget: (charPullBudget: number, startingAt: number) => number;
  /** Marginal CDF of net extra 10x Issues needed (beyond char-pull AT byproduct). */
  readonly probExtraIssuesWithin: (extraIssues: number) => number;
  /** Detailed leftover & shortfall breakdown under strict-stop strategy for a given budget. */
  readonly summarizeBudgetOutcome: (
    charPullBudget: number,
    startingAt: number,
  ) => EndfieldCombinedBudgetOutcome;
}

/**
 * Coupled Monte Carlo simulator for pulling BOTH a Featured Operator and their Signature Weapon
 * in Arknights: Endfield, automatically crediting Arsenal Tickets earned from operator pulls
 * directly toward Arsenal Issue (武库申领) weapon pulls.
 */
export function simulateEndfieldCombined(
  options: EndfieldCombinedSimOptions = {},
): EndfieldCombinedSimResult {
  const targetOp = options.targetOperatorCopies ?? 1;
  const targetWpn = options.targetWeaponCopies ?? 1;
  const startPity6 = options.startOperatorPity6 ?? 0;
  const startBannerPulls = options.startBannerPulls ?? 0;
  const includeUr = options.includeUrgentRecruitment ?? true;
  const dupeProfile = options.dupeProfile ?? 'year1_non_dupe_up';
  const trials = options.trials ?? 20_000;
  const seed = options.seed ?? 20260103;

  if (!Number.isInteger(targetOp) || targetOp < 1 || targetOp > 6) {
    throw new RangeError(`targetOperatorCopies must be integer in [1, 6], got ${targetOp}`);
  }
  if (!Number.isInteger(targetWpn) || targetWpn < 1 || targetWpn > 6) {
    throw new RangeError(`targetWeaponCopies must be integer in [1, 6], got ${targetWpn}`);
  }

  const rng = createRng(seed);
  const { atByproduct, atPerIssue, bondQuota } = ENDFIELD_CURRENCY;
  const dupeRates = ENDFIELD_DUPE_PROFILES[dupeProfile];
  const opR = ENDFIELD_OPERATOR_RULES;
  const wpR = ENDFIELD_WEAPON_RULES;

  const charPullsArr = new Float64Array(trials);
  const wpnIssuesArr = new Float64Array(trials);
  const atEarnedArr = new Float64Array(trials);
  const extraAtArr = new Float64Array(trials);
  const extraIssuesArr = new Float64Array(trials);
  const bqPullsArr = new Float64Array(trials);

  const offRateDupeProb =
    dupeProfile === 'floor_5star_only' ? 0 : dupeProfile === 'year1_non_dupe_up' ? 0.5 : 1.0;

  for (let t = 0; t < trials; t++) {
    // 1. Simulate Operator banner
    let p6 = startPity6;
    let p5 = 0;
    let bannerPulls = startBannerPulls;
    let paidPulls = 0;
    let opCopies = 0;
    let earnedAt = 0;
    let bq = 0;
    let sparkAvailable = startBannerPulls < opR.sparkPulls;
    let urDone = startBannerPulls >= opR.urgentRecruitmentTrigger;

    while (opCopies < targetOp) {
      paidPulls++;
      bannerPulls++;

      if (sparkAvailable && bannerPulls === opR.sparkPulls) {
        sparkAvailable = false;
        opCopies++;
        earnedAt += atByproduct.star6;
        if (opCopies > 1 || dupeProfile === 'whale_all_dupe') bq += bondQuota.star6Dupe;
        p6 = 0;
        p5 = 0;
      } else {
        const q6 = endfieldOperatorHazard(p6 + 1);
        const r = rng.next();
        const p5Hit = p5 === opR.pity5 - 1 ? 1 - q6 : Math.min(opR.base5Rate, 1 - q6);
        if (r < q6) {
          earnedAt += atByproduct.star6;
          p6 = 0;
          p5 = 0;
          if (rng.next() < opR.featuredRate) {
            opCopies++;
            sparkAvailable = false;
            if (opCopies > 1 || dupeProfile === 'whale_all_dupe') bq += bondQuota.star6Dupe;
          } else if (rng.next() < offRateDupeProb) {
            bq += bondQuota.star6Dupe;
          }
        } else if (r < q6 + p5Hit) {
          earnedAt += atByproduct.star5;
          p6++;
          p5 = 0;
          if (rng.next() < dupeRates.star5DupeProb) bq += bondQuota.star5Dupe;
        } else {
          earnedAt += atByproduct.star4;
          p6++;
          p5++;
        }
      }

      if (bannerPulls % opR.tokenMilestonePulls === 0) opCopies++;

      if (includeUr && !urDone && bannerPulls === opR.urgentRecruitmentTrigger && opCopies < targetOp) {
        urDone = true;
        let urHitFivePlus = false;
        for (let slot = 1; slot <= 10; slot++) {
          const u = rng.next();
          const slotP5 = slot === 10 && !urHitFivePlus ? 1 - opR.base6Rate : opR.base5Rate;
          if (u < opR.base6Rate) {
            urHitFivePlus = true;
            earnedAt += atByproduct.star6;
            if (rng.next() < opR.featuredRate) {
              opCopies++;
              if (opCopies > 1 || dupeProfile === 'whale_all_dupe') bq += bondQuota.star6Dupe;
            } else if (rng.next() < offRateDupeProb) {
              bq += bondQuota.star6Dupe;
            }
          } else if (u < opR.base6Rate + slotP5) {
            urHitFivePlus = true;
            earnedAt += atByproduct.star5;
            if (rng.next() < dupeRates.star5DupeProb) bq += bondQuota.star5Dupe;
          } else {
            earnedAt += atByproduct.star4;
          }
        }
      }

      if (paidPulls > opR.hardPity * 20) break;
    }

    // 2. Simulate Arsenal Issue Weapon banner (confirmed Issue-level Model A)
    let wpDryIssues = 0;
    let totalIssues = 0;
    let wpCopies = 0;
    let wpSparkAvailable = true;

    while (wpCopies < targetWpn) {
      totalIssues++;
      if (wpSparkAvailable && totalIssues === wpR.sparkIssues) {
        wpSparkAvailable = false;
        wpCopies++;
        wpDryIssues = 0;
      } else {
        let hitSixInIssue = false;
        for (let slot = 1; slot <= wpR.issueSize; slot++) {
          const forceSix =
            slot === wpR.issueSize && wpDryIssues === wpR.pity6Issues - 1 && !hitSixInIssue;
          const hitSix = forceSix ? true : rng.next() < wpR.base6Rate;
          if (hitSix) {
            hitSixInIssue = true;
            if (rng.next() < wpR.featuredRate) {
              wpCopies++;
              wpSparkAvailable = false;
            }
          }
        }
        wpDryIssues = hitSixInIssue ? 0 : wpDryIssues + 1;
      }
      if (
        totalIssues >= wpR.featuredMilestoneFirst &&
        (totalIssues - wpR.featuredMilestoneFirst) % wpR.milestoneStepIssues === 0
      ) {
        wpCopies++;
      }
      if (totalIssues > 200) break;
    }

    const neededAt = totalIssues * atPerIssue;
    const netExtraAt = Math.max(0, neededAt - earnedAt);

    charPullsArr[t] = paidPulls;
    wpnIssuesArr[t] = totalIssues;
    atEarnedArr[t] = earnedAt;
    extraAtArr[t] = netExtraAt;
    extraIssuesArr[t] = netExtraAt / atPerIssue;
    bqPullsArr[t] = bq / bondQuota.costPerCharteredPermit;
  }

  const sortedExtraIssues = new Float64Array(extraIssuesArr).sort();

  const probBothWithinBudget = (charPullBudget: number, startingAt: number): number => {
    let ok = 0;
    for (let i = 0; i < trials; i++) {
      if ((charPullsArr[i] ?? Infinity) <= charPullBudget && (extraAtArr[i] ?? Infinity) <= startingAt) {
        ok++;
      }
    }
    return ok / trials;
  };

  const probExtraIssuesWithin = (extraIssues: number): number => {
    let lo = 0;
    let hi = sortedExtraIssues.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if ((sortedExtraIssues[mid] ?? Infinity) <= extraIssues + 1e-9) lo = mid + 1;
      else hi = mid;
    }
    return lo / sortedExtraIssues.length;
  };

  const summarizeBudgetOutcome = (
    charPullBudget: number,
    startingAt: number,
  ): EndfieldCombinedBudgetOutcome => {
    let charOk = 0;
    let bothOk = 0;
    let sumLeftoverChar = 0;
    let sumLeftoverAt = 0;
    let wpnFailCount = 0;
    let sumWpnShortfallAt = 0;

    for (let i = 0; i < trials; i++) {
      const cp = charPullsArr[i] ?? Infinity;
      if (cp <= charPullBudget) {
        charOk++;
        const neededAt = (wpnIssuesArr[i] ?? 0) * atPerIssue;
        const totalAt = startingAt + (atEarnedArr[i] ?? 0);
        if (totalAt >= neededAt) {
          bothOk++;
          sumLeftoverChar += charPullBudget - cp;
          sumLeftoverAt += totalAt - neededAt;
        } else {
          wpnFailCount++;
          sumWpnShortfallAt += neededAt - totalAt;
        }
      }
    }

    const meanLeftoverAt = bothOk > 0 ? sumLeftoverAt / bothOk : 0;
    return {
      jointSuccessProb: bothOk / trials,
      charSuccessProb: charOk / trials,
      meanLeftoverCharPulls: bothOk > 0 ? sumLeftoverChar / bothOk : 0,
      meanLeftoverAt,
      meanLeftoverIssues: meanLeftoverAt / atPerIssue,
      meanWeaponShortfallIssues:
        wpnFailCount > 0 ? sumWpnShortfallAt / wpnFailCount / atPerIssue : 0,
    };
  };

  return {
    trials,
    targetOperatorCopies: targetOp,
    targetWeaponCopies: targetWpn,
    paidCharPulls: summarizeSamples(charPullsArr),
    weaponIssuesNeeded: summarizeSamples(wpnIssuesArr),
    atFromOperatorPulls: summarizeSamples(atEarnedArr),
    netExtraAtNeeded: summarizeSamples(extraAtArr),
    netExtraIssuesNeeded: summarizeSamples(extraIssuesArr),
    bondQuotaPulls: summarizeSamples(bqPullsArr),
    probBothWithinBudget,
    probExtraIssuesWithin,
    summarizeBudgetOutcome,
  };
}

