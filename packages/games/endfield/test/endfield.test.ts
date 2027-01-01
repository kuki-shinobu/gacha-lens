import { describe, expect, it } from 'vitest';
import {
  computeDirectAtConversionCap,
  evaluateEndfieldCosmetic,
  planEndfieldShopPurchases,
  simulateEndfieldCombined,
  simulateEndfieldOperator,
  simulateEndfieldWeapon,
  solveEndfieldAnySixStar,
  solveEndfieldFeaturedOperator,
  solveEndfieldFeaturedWeapon,
  solveEndfieldOperatorStationary,
  solveUrgentRecruitment10Pull,
  valueEndfieldShop,
} from '../src/index.js';

describe('@gacha-lens/endfield exact math benchmarks (docs/endfield/gacha-math.md)', () => {
  it('matches exact 6-star operator single-hit distribution (§2.1)', () => {
    const d = solveEndfieldAnySixStar(0);
    expect(d.mean).toBeCloseTo(53.8993, 3);
    expect(d.consolidatedRate * 100).toBeCloseTo(1.8553, 3);
    expect(d.median).toBe(67);
    expect(d.mode).toBe(69);
    expect((d.pmf[69] ?? 0) * 100).toBeCloseTo(8.7307, 3);
    expect((d.cdf[65] ?? 0) * 100).toBeCloseTo(40.67, 2);
    expect((d.pmf[80] ?? 0) * 100).toBeCloseTo(0.0299, 4);
  });

  it('matches exact 6★-overrides-5★ stationary rates and AT/pull across all 3 variants (§2.2)', () => {
    const truncReset = solveEndfieldOperatorStationary('trunc_reset');
    expect(truncReset.topRate * 100).toBeCloseTo(1.8553, 3);
    expect(truncReset.midRate * 100).toBeCloseTo(13.4113, 3);
    expect(truncReset.lowRate * 100).toBeCloseTo(84.7334, 3);
    expect(truncReset.rawAtPerPull).toBeCloseTo(80.88, 1);
    expect(truncReset.rawWeaponIssuesPerPull).toBeCloseTo(0.0408, 3);

    // Per-pull Bond Quota refund profiles (§5.1)
    expect(truncReset.bondQuotaPullRefundByProfile.floor_5star_only).toBeCloseTo(0.0536, 3);
    expect(truncReset.bondQuotaPullRefundByProfile.year1_non_dupe_up).toBeCloseTo(0.0608, 3);
    expect(truncReset.bondQuotaPullRefundByProfile.veteran_non_dupe_up).toBeCloseTo(0.0722, 3);
    expect(truncReset.bondQuotaPullRefundByProfile.whale_all_dupe).toBeCloseTo(0.0908, 3);

    const propReset = solveEndfieldOperatorStationary('prop_reset');
    expect(propReset.midRate * 100).toBeCloseTo(13.3409, 3);
    expect(propReset.rawAtPerPull).toBeCloseTo(80.75, 1);

    const truncDefer = solveEndfieldOperatorStationary('trunc_defer');
    expect(truncDefer.midRate * 100).toBeCloseTo(14.1271, 3);
    expect(truncDefer.rawAtPerPull).toBeCloseTo(82.16, 1);
  });

  it('matches exact Urgent Recruitment 10-pull expectation (§3)', () => {
    const ur = solveUrgentRecruitment10Pull();
    expect(ur.expectedAt).toBeCloseTo(574.05, 1);
    expect(ur.expectedSixStars).toBeCloseTo(0.08, 6);
    expect(ur.probHitFeatured).toBeCloseTo(1 - Math.pow(0.996, 10), 10);
  });

  it('matches exact Chartered Headhunting featured operator benchmarks (§3)', () => {
    const baseline = solveEndfieldFeaturedOperator({
      includeUrgentRecruitment: false,
      includeDossier: false,
    });
    expect(baseline.meanGrossPulls).toBeCloseTo(81.38, 2);
    expect(baseline.probHitBy80 * 100).toBeCloseTo(55.85, 2);
    expect(baseline.probHitSpark120 * 100).toBeCloseTo(34.1, 2);
    expect(baseline.expectedTotalSixStars).toBeCloseTo(1.659, 2);
    // Exact 2D DP from p5=0 gives ~6,863 AT (vs 6,873 stationary-5★ approx in §3 table: 0.15% boundary diff)
    expect(baseline.expectedArsenalTickets).toBeGreaterThan(6855);
    expect(baseline.expectedArsenalTickets).toBeLessThan(6880);

    const withUr = solveEndfieldFeaturedOperator({
      includeUrgentRecruitment: true,
      includeDossier: true,
    });
    expect(withUr.meanGrossPulls).toBeCloseTo(79.29, 2);
    expect(withUr.meanNetPullsAfterDossier).toBeCloseTo(71.71, 2);
    expect(withUr.probHitBy80 * 100).toBeCloseTo(57.59, 2);
    expect(withUr.probHitSpark120 * 100).toBeCloseTo(32.76, 2);
    expect(withUr.probTriggerUrgentRecruitment * 100).toBeCloseTo(89.03, 2);
    expect(withUr.probTriggerDossier * 100).toBeCloseTo(75.84, 2);
    expect(withUr.expectedTotalSixStars).toBeCloseTo(1.674, 2);
    expect(withUr.expectedArsenalTickets).toBeGreaterThan(7155);
    expect(withUr.expectedArsenalTickets).toBeLessThan(7180);
  });

  it('matches exact Arsenal Issue weapon benchmarks for both Model A and Model B (§4)', () => {
    const modelA = solveEndfieldFeaturedWeapon('slot40_pity');
    expect(modelA.meanIssues).toBeCloseTo(5.547, 2);
    expect(modelA.meanArsenalTickets).toBeCloseTo(10984, -1);
    expect(modelA.probHitSpark8 * 100).toBeCloseTo(43.0, 1);
    expect((modelA.issuePmf[1] ?? 0) * 100).toBeCloseTo(9.56, 2);
    expect((modelA.issuePmf[4] ?? 0) * 100).toBeCloseTo(11.96, 2);
    expect(modelA.overallSixStarRate * 100).toBeCloseTo(4.814, 3);

    const modelB = solveEndfieldFeaturedWeapon('forced_slot_in_4th');
    expect(modelB.meanIssues).toBeCloseTo(5.474, 2);
    expect(modelB.meanArsenalTickets).toBeCloseTo(10838, -1);
    expect(modelB.probHitSpark8 * 100).toBeCloseTo(40.93, 1);
  });
});

describe('@gacha-lens/endfield seeded Monte Carlo consistency', () => {
  it('converges to exact DP means for operator and weapon banners', () => {
    const opSim = simulateEndfieldOperator({
      targetCopies: 1,
      includeUrgentRecruitment: true,
      trials: 30_000,
      seed: 42,
    });
    expect(opSim.paidPulls.mean).toBeGreaterThan(78.5);
    expect(opSim.paidPulls.mean).toBeLessThan(80.1);
    expect(opSim.probHitSpark120).toBeGreaterThan(0.315);
    expect(opSim.probHitSpark120).toBeLessThan(0.34);
    expect(opSim.probWithinPulls(120)).toBe(1);

    const wpSim = simulateEndfieldWeapon({
      targetCopies: 1,
      trials: 30_000,
      seed: 43,
    });
    expect(wpSim.issues.mean).toBeGreaterThan(5.45);
    expect(wpSim.issues.mean).toBeLessThan(5.65);
    expect(wpSim.probWithinIssues(8)).toBe(1);

    // Coupled Op + Sig Weapon: ~79.3 char pulls earn ~7,170 AT (~3.62 Issues), offsetting ~5.55 Issues needed
    const combo = simulateEndfieldCombined({
      targetOperatorCopies: 1,
      targetWeaponCopies: 1,
      trials: 20_000,
      seed: 44,
    });
    expect(combo.paidCharPulls.mean).toBeGreaterThan(78.5);
    expect(combo.paidCharPulls.mean).toBeLessThan(80.1);
    expect(combo.atFromOperatorPulls.mean).toBeGreaterThan(7000);
    expect(combo.atFromOperatorPulls.mean).toBeLessThan(7350);
    // Net extra Issues needed is strictly less than raw weapon Issues because char-pull AT offsets it
    expect(combo.netExtraIssuesNeeded.mean).toBeGreaterThan(1.8);
    expect(combo.netExtraIssuesNeeded.mean).toBeLessThan(3.0);
    expect(combo.probBothWithinBudget(120, 15840)).toBe(1);

    const outcome = combo.summarizeBudgetOutcome(120, 2 * 1980);
    expect(outcome.charSuccessProb).toBe(1);
    expect(outcome.jointSuccessProb).toBeGreaterThan(0.4);
    expect(outcome.jointSuccessProb).toBeLessThan(0.75);
    expect(outcome.meanLeftoverCharPulls).toBeGreaterThan(25);
    expect(outcome.meanLeftoverIssues).toBeGreaterThan(0);
  });
});

describe('@gacha-lens/endfield US USD shop valuation (docs/endfield/usd-value.md)', () => {
  it('reproduces Table 1 $/pull values and ranking at w = 1.0, 0.5, and 0', () => {
    const ranked1 = valueEndfieldShop({ weaponToCharRatio: 1.0 });
    const byId = (id: string) => {
      const p = ranked1.find((x) => x.id === id);
      if (!p) throw new Error(`Missing pack ${id}`);
      return p;
    };

    expect(ranked1[0]?.id).toBe('monthly_pass');
    expect(byId('monthly_pass').usdPerPull).toBeCloseTo(0.21, 2);
    expect(byId('protocol_customized').usdPerPull).toBeCloseTo(0.4, 2);
    expect(byId('version_collection_099').usdPerPull).toBeCloseTo(0.58, 2);
    expect(byId('grand_vision_arsenal').usdPerPull).toBeCloseTo(0.64, 2);
    expect(byId('topup_first_199').usdPerPull).toBeCloseTo(0.65, 2);
    expect(byId('all_rounder_bundle').usdPerPull).toBeCloseTo(0.66, 2);
    expect(byId('topup_first_6999').usdPerPull).toBeCloseTo(0.7, 2);
    expect(byId('topup_first_899').usdPerPull).toBeCloseTo(0.84, 2);
    expect(byId('banner_pu_hh_1499').usdPerPull).toBeCloseTo(0.88, 2);
    expect(byId('protocol_flow_2999').usdPerPull).toBeCloseTo(1.0, 2);
    expect(byId('value_at_1399').usdPerPull).toBeCloseTo(1.07, 2);
    expect(byId('topup_repeat_6999').usdPerPull).toBeCloseTo(1.13, 2);
    expect(byId('discount_at_1699').usdPerPull).toBeCloseTo(1.3, 2);
    expect(byId('topup_repeat_899').usdPerPull).toBeCloseTo(1.35, 2);
    expect(byId('loaded_at_4999').usdPerPull).toBeCloseTo(1.45, 2);
    expect(byId('standard_at_1999').usdPerPull).toBeCloseTo(1.53, 2);
    expect(byId('hr_support_trap').effectivePulls).toBe(0);

    // Check break-even w vs $13.99 AT (§1)
    expect(byId('topup_first_899').meta.breakEvenWVsValueAt).toBeCloseTo(1.54, 1);
    expect(byId('topup_repeat_6999').meta.breakEvenWVsValueAt).toBeCloseTo(0.92, 1);

    // Check w = 0 (char-only) values
    const charOnly = valueEndfieldShop({ weaponToCharRatio: 0 });
    const repeat69CharOnly = charOnly.find((x) => x.id === 'topup_repeat_6999');
    expect(repeat69CharOnly?.usdPerPull).toBeCloseTo(1.8, 2);
    const valueAtCharOnly = charOnly.find((x) => x.id === 'value_at_1399');
    expect(valueAtCharOnly?.effectivePulls).toBe(0);
  });

  it('reproduces direct 1:25 AT conversion cap w_cap = 2.37x (§5.2) and outfit breakpoints (§3)', () => {
    const cap = computeDirectAtConversionCap({ dossierMode: 'consecutive' });
    expect(cap.pullsPerNetIssue).toBeCloseTo(30.7, 0);
    expect(cap.wCap).toBeCloseTo(2.37, 1);

    // Launch discount outfit: 98 Orig vs $23.99 -> $0.96/pull at w=1.0
    const light = evaluateEndfieldCosmetic(98, 23.99, 0.84, { weaponToCharRatio: 1.0 });
    expect(light.impliedUsdPerPull).toBeCloseTo(0.96, 2);
    expect(light.recommendation).toBe('origeometry');

    const whale = evaluateEndfieldCosmetic(98, 23.99, 1.13, { weaponToCharRatio: 1.0 });
    expect(whale.recommendation).toBe('direct_usd');
  });

  it('respects the tiered AT unlock ladder in budget planning', () => {
    const plan = planEndfieldShopPurchases(
      {
        budgetUsd: 50,
        // Exclude everything except the AT ladder packs
        excludedIds: new Set(
          valueEndfieldShop()
            .filter((p) => p.meta.pack.category !== 'bundle_at')
            .map((p) => p.id),
        ),
      },
      { weaponToCharRatio: 1.0 },
    );
    // $13.99 Value AT unlocks $16.99 Discount AT (fits 2x: 13.99 + 33.98 = $47.97)
    expect(plan.items.map((i) => [i.pack.id, i.quantity])).toEqual([
      ['value_at_1399', 1],
      ['discount_at_1699', 2],
    ]);
    expect(plan.totalUsd).toBeCloseTo(47.97, 2);
  });
});
