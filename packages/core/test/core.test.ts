import { describe, expect, it } from 'vitest';
import {
  convolvePmf,
  convolvePower,
  createRng,
  planPackPurchases,
  solveSingleHitDistribution,
  summarizeSamples,
  type ValuedPack,
} from '../src/index.js';

describe('@gacha-lens/core math & economy engine', () => {
  it('computes exact truncated geometric distribution when no soft pity exists', () => {
    const dist = solveSingleHitDistribution(10, () => 0.1, 0);
    // P(N = 1) = 0.1, P(N = 10) = 0.9^9 = 0.387420489
    expect(dist.pmf[1]).toBeCloseTo(0.1, 10);
    expect(dist.pmf[10]).toBeCloseTo(Math.pow(0.9, 9), 10);
    expect(dist.cdf[10]).toBeCloseTo(1.0, 12);
    // Mean of truncated geometric(p=0.1, cap=10) = (1 - 0.9^10) / 0.1 = 6.513215599
    expect(dist.mean).toBeCloseTo((1 - Math.pow(0.9, 10)) / 0.1, 9);
    expect(dist.consolidatedRate).toBeCloseTo(1 / dist.mean, 10);
  });

  it('handles non-zero startPity cleanly', () => {
    const dist = solveSingleHitDistribution(80, () => 0.01, 79);
    expect(dist.pmf.length).toBe(2);
    expect(dist.pmf[1]).toBe(1);
    expect(dist.mean).toBe(1);
  });

  it('convolves discrete PMFs accurately', () => {
    const coin = [0, 0.5, 0.5]; // takes value 1 or 2 with prob 0.5
    const sum2 = convolvePmf(coin, coin);
    expect(sum2).toEqual([0, 0, 0.25, 0.5, 0.25]);
    const sum3 = convolvePower(coin, 3);
    expect(sum3[3]).toBeCloseTo(0.125, 12);
    expect(sum3[4]).toBeCloseTo(0.375, 12);
    expect(sum3[5]).toBeCloseTo(0.375, 12);
    expect(sum3[6]).toBeCloseTo(0.125, 12);
  });

  it('generates deterministic PRNG sequences and accurate sample summaries', () => {
    const a = createRng(12345);
    const b = createRng(12345);
    for (let i = 0; i < 20; i++) {
      expect(a.next()).toBe(b.next());
    }
    const summary = summarizeSamples([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(summary.mean).toBeCloseTo(5.5, 10);
    expect(summary.min).toBe(1);
    expect(summary.max).toBe(10);
    expect(summary.p50).toBe(5);
  });

  it('enforces unlock prerequisites and maxPurchases in planPackPurchases', () => {
    const packs: ValuedPack<null>[] = [
      {
        id: 'step1',
        nameEn: 'Step 1',
        nameZh: '一阶',
        priceUsd: 10,
        cadence: 'per_banner',
        maxPurchases: 1,
        effectivePulls: 10,
        usdPerPull: 1.0,
        meta: null,
      },
      {
        id: 'step2',
        nameEn: 'Step 2 (cheaper but locked behind Step 1)',
        nameZh: '二阶',
        priceUsd: 10,
        cadence: 'per_banner',
        maxPurchases: 2,
        effectivePulls: 20,
        usdPerPull: 0.5,
        requires: [{ packId: 'step1', count: 1 }],
        meta: null,
      },
    ];
    const plan = planPackPurchases(packs, { budgetUsd: 25 });
    expect(plan.items.map((i) => [i.pack.id, i.quantity])).toEqual([
      ['step2', 1],
      ['step1', 1],
    ]);
    expect(plan.totalUsd).toBe(20);
    expect(plan.totalPulls).toBe(30);
    expect(plan.remainingBudgetUsd).toBe(5);
  });
});
