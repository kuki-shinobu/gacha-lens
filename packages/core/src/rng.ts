/**
 * Deterministic seeded PRNG (Mulberry32) and Monte Carlo sample summary helpers.
 * Pure ESNext — produces identical sequences in Node.js and browsers.
 */

export interface SeededRng {
  /** Uniform float in [0, 1). */
  next(): number;
  /** Uniform integer in [0, maxExclusive). */
  nextInt(maxExclusive: number): number;
}

export function createRng(seed: number): SeededRng {
  let state = seed >>> 0;
  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    nextInt(maxExclusive: number): number {
      return Math.floor(next() * maxExclusive);
    },
  };
}

export interface SampleSummary {
  readonly trials: number;
  readonly mean: number;
  readonly stdDev: number;
  readonly min: number;
  readonly max: number;
  readonly p025: number;
  readonly p05: number;
  readonly p10: number;
  readonly p25: number;
  readonly p50: number;
  readonly p75: number;
  readonly p90: number;
  readonly p95: number;
  readonly p975: number;
}

function sortedQuantile(sorted: Float64Array, q: number): number {
  const n = sorted.length;
  if (n === 0) return 0;
  const idx = Math.min(n - 1, Math.max(0, Math.floor(q * (n - 1))));
  return sorted[idx] ?? 0;
}

export function summarizeSamples(samples: ArrayLike<number>): SampleSummary {
  const n = samples.length;
  if (n === 0) {
    return {
      trials: 0,
      mean: 0,
      stdDev: 0,
      min: 0,
      max: 0,
      p025: 0,
      p05: 0,
      p10: 0,
      p25: 0,
      p50: 0,
      p75: 0,
      p90: 0,
      p95: 0,
      p975: 0,
    };
  }

  const sorted = new Float64Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = samples[i] ?? 0;
    sorted[i] = v;
    sum += v;
  }
  const mean = sum / n;
  let sqDiffSum = 0;
  for (let i = 0; i < n; i++) {
    const d = (sorted[i] ?? 0) - mean;
    sqDiffSum += d * d;
  }
  sorted.sort();

  return {
    trials: n,
    mean,
    stdDev: Math.sqrt(sqDiffSum / n),
    min: sorted[0] ?? 0,
    max: sorted[n - 1] ?? 0,
    p025: sortedQuantile(sorted, 0.025),
    p05: sortedQuantile(sorted, 0.05),
    p10: sortedQuantile(sorted, 0.1),
    p25: sortedQuantile(sorted, 0.25),
    p50: sortedQuantile(sorted, 0.5),
    p75: sortedQuantile(sorted, 0.75),
    p90: sortedQuantile(sorted, 0.9),
    p95: sortedQuantile(sorted, 0.95),
    p975: sortedQuantile(sorted, 0.975),
  };
}
