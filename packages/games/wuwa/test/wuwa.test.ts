import { describe, expect, it } from 'vitest';
import {
  WUWA_METADATA,
  WUWA_PACK_NAME_ERAS,
  evaluateWuwaAccessory,
  planWuwaShopPurchases,
  simulateWuwaTarget,
  solveWuwaAnyFiveStar,
  solveWuwaExpectedCoralPerPull,
  solveWuwaFeaturedResonator,
  solveWuwaFeaturedWeapon,
  solveWuwaStationary,
  valueWuwaShop,
} from '../src/index.js';

describe('@gacha-lens/wuwa exact math benchmarks (docs/wuwa/gacha-math.md)', () => {
  it('exports America Global USD metadata', () => {
    expect(WUWA_METADATA.id).toBe('wuwa');
    expect(WUWA_METADATA.currency).toBe('USD');
  });

  it('matches exact post-1.0 5-star single-hit distribution (§2.1)', () => {
    const d = solveWuwaAnyFiveStar(0);
    expect(d.mean).toBeCloseTo(54.1027, 3);
    expect(d.consolidatedRate * 100).toBeCloseTo(1.8483, 3);
    expect(d.median).toBe(68);
    expect(d.mode).toBe(71);
    expect((d.pmf[71] ?? 0) * 100).toBeCloseTo(8.5241, 3);
    expect((d.cdf[65] ?? 0) * 100).toBeCloseTo(40.67, 2);
    expect((d.pmf[79] ?? 0) * 100).toBeCloseTo(0.007, 4);
  });

  it('matches exact post-1.0 5★-overrides-4★ stationary rates (§2.2)', () => {
    const st = solveWuwaStationary();
    expect(st.topRate * 100).toBeCloseTo(1.8483, 3);
    expect(st.midRate * 100).toBeCloseTo(12.206, 3);
    expect(st.lowRate * 100).toBeCloseTo(85.9457, 3);
    expect(st.meanPullsPerTop).toBeCloseTo(54.1027, 3);
    expect(st.meanPullsPerMid).toBeCloseTo(8.1927, 3);
  });

  it('matches exact featured Resonator and Weapon multi-copy expectations (§3)', () => {
    const s0 = solveWuwaFeaturedResonator(1, 0, false);
    expect(s0.mean).toBeCloseTo(81.154, 2);
    expect(s0.pmf.length - 1).toBe(158);

    const s0Guar = solveWuwaFeaturedResonator(1, 0, true);
    expect(s0Guar.mean).toBeCloseTo(54.1027, 3);

    const r1 = solveWuwaFeaturedWeapon(1, 0);
    expect(r1.mean).toBeCloseTo(54.1027, 3);

    const s4 = solveWuwaFeaturedResonator(5, 0, false);
    expect(s4.mean).toBeCloseTo(405.77, 1);
    expect(s4.mean + r1.mean).toBeCloseTo(459.87, 1);

    const s6Raw = solveWuwaFeaturedResonator(7, 0, false);
    expect(s6Raw.mean + r1.mean).toBeCloseTo(622.18, 1);
  });

  it('matches analytical Afterglow Coral per-pull rates across all account tiers (§4.1)', () => {
    expect(solveWuwaExpectedCoralPerPull('veteran', 'resonator').meanCoralPerPull).toBeCloseTo(
      1.34,
      2,
    );
    expect(solveWuwaExpectedCoralPerPull('whale', 'resonator').meanCoralPerPull).toBeCloseTo(
      1.49,
      2,
    );
    expect(solveWuwaExpectedCoralPerPull('mid', 'resonator').meanCoralPerPull).toBeCloseTo(
      1.24,
      2,
    );
    expect(solveWuwaExpectedCoralPerPull('new', 'resonator').meanCoralPerPull).toBeCloseTo(
      0.83,
      2,
    );
    expect(solveWuwaExpectedCoralPerPull('veteran', 'weapon').meanCoralPerPull).toBeCloseTo(
      0.75,
      2,
    );
  });
});

describe('@gacha-lens/wuwa seeded Monte Carlo (4+1 -> 6+1 Afterglow Coral proof)', () => {
  it('reproduces Veteran 4+1 (S4R1) coral distribution and Optimal 6+1 (S6R1) pulls (§4.2)', () => {
    const s4r1 = simulateWuwaTarget({
      targetResonatorCopies: 5,
      targetWeaponCopies: 1,
      maxWavebandsToBuy: 0,
      accountTier: 'veteran',
      trials: 25_000,
      seed: 101,
    });
    expect(s4r1.totalPulls.mean).toBeGreaterThan(455);
    expect(s4r1.totalPulls.mean).toBeLessThan(465);
    expect(s4r1.coralEarned.mean).toBeGreaterThan(574);
    expect(s4r1.coralEarned.mean).toBeLessThan(592);
    expect(s4r1.probReach720Coral).toBeGreaterThan(0.12);
    expect(s4r1.probReach720Coral).toBeLessThan(0.155);

    const optS6r1 = simulateWuwaTarget({
      targetResonatorCopies: 7,
      targetWeaponCopies: 1,
      maxWavebandsToBuy: 2,
      accountTier: 'veteran',
      trials: 25_000,
      seed: 102,
    });
    // Doc exact: 518.7 pulls average starting from 0 coral (50/50 off-rate 4★ split)
    expect(optS6r1.totalPulls.mean).toBeGreaterThan(513);
    expect(optS6r1.totalPulls.mean).toBeLessThan(525);
  });
});

describe('@gacha-lens/wuwa US USD shop valuation (docs/wuwa/usd-value.md)', () => {
  it('reproduces exact Table 1 & Section 2 $/pull values and non-monotonic 2x order', () => {
    const ranked = valueWuwaShop();
    const byId = (id: string) => {
      const p = ranked.find((x) => x.id === id);
      if (!p) throw new Error(`Missing pack ${id}`);
      return p;
    };

    expect(ranked[0]?.id).toBe('lunite_subscription');
    expect(byId('lunite_subscription').usdPerPull).toBeCloseTo(0.266, 3);
    expect(byId('weekly_subscription').usdPerPull).toBeCloseTo(0.701, 3);
    expect(byId('anniversary_micro_199').usdPerPull).toBeCloseTo(0.995, 3);
    expect(byId('anniversary_collection_1999').usdPerPull).toBeCloseTo(0.9995, 3);
    expect(byId('pioneer_podcast_insider').usdPerPull).toBeCloseTo(1.08, 2);

    // Non-monotonic US USD first-time 2x order: $29.99 < $49.99 < $14.99 < $99.99 < $0.99 < $4.99
    const firstOrder = ranked
      .filter((p) => p.meta.pack.category === 'topup_first')
      .map((p) => p.id);
    expect(firstOrder).toEqual([
      'lunite_first_2999',
      'lunite_first_4999',
      'lunite_first_1499',
      'lunite_first_9999',
      'lunite_first_099',
      'lunite_first_499',
    ]);
    expect(byId('lunite_first_2999').usdPerPull).toBeCloseTo(1.212, 3);
    expect(byId('lunite_first_4999').usdPerPull).toBeCloseTo(1.219, 3);
    expect(byId('lunite_first_1499').usdPerPull).toBeCloseTo(1.224, 3);
    expect(byId('lunite_first_499').usdPerPull).toBeCloseTo(1.331, 3);

    // Rotating per-phase & per-month bundles
    expect(byId('radiant_999').cadence).toBe('per_phase');
    expect(byId('radiant_999').usdPerPull).toBeCloseTo(1.332, 3);
    expect(byId('forging_999').cadence).toBe('per_phase');
    expect(byId('monthly_1999').cadence).toBe('per_month');
    expect(byId('monthly_1999').usdPerPull).toBeCloseTo(1.523, 3);
    expect(byId('radiant_2999').cadence).toBe('per_phase');
    expect(byId('radiant_2999').usdPerPull).toBeCloseTo(1.655, 3);

    // Repeat Lunite top-up floor & traps
    expect(byId('lunite_repeat_9999').usdPerPull).toBeCloseTo(1.98, 2);
    expect(byId('lunite_repeat_099').usdPerPull).toBeCloseTo(2.64, 2);
    expect(byId('pioneer_podcast_connoisseur').usdPerPull).toBeCloseTo(2.16, 2);
    expect(byId('mats_trap_1999').usdPerPull).toBeCloseTo(5.33, 2);
    expect(byId('awakening_bundle_ps5').effectivePulls).toBe(0);
    expect(byId('sages_solvent_aid').effectivePulls).toBe(0);

    // Resonator-only filter drops Forging Tides to 0
    const resOnly = valueWuwaShop({ resonatorOnly: true });
    expect(resOnly.find((p) => p.id === 'monthly_1999')?.usdPerPull).toBeCloseTo(2.46, 2);
  });

  it('tracks v1.x–v4.0 rotating pack eras and evaluates $3.99 debut vs 400 Astrite accessories', () => {
    const v4 = WUWA_PACK_NAME_ERAS[WUWA_PACK_NAME_ERAS.length - 1];
    expect(v4?.radiant999En).toBe("CoLynch's Radiant Pass");
    expect(v4?.radiant999Zh).toBe('柯林奇的浮金订阅');
    expect(v4?.radiant2999Zh).toBe('柯林奇的浮金臻选');

    const midSpender = evaluateWuwaAccessory(1.52);
    expect(midSpender.impliedUsdPerPull).toBeCloseTo(1.596, 3);
    expect(midSpender.recommendation).toBe('wait_astrite');

    const whale = evaluateWuwaAccessory(1.65);
    expect(whale.recommendation).toBe('debut_usd');

    const plan = planWuwaShopPurchases({ budgetUsd: 15 });
    // Should pick Monthly ($4.99) + Weekly ($9.99) = $14.98 for 33.0 pulls
    expect(plan.items.map((i) => i.pack.id)).toEqual([
      'lunite_subscription',
      'weekly_subscription',
    ]);
    expect(plan.totalPulls).toBeCloseTo(33.0, 4);
  });
});
