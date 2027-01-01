/**
 * Exact 1D pity distribution, discrete convolution, and 2D top-overrides-mid
 * stationary Markov solvers shared across games.
 */

export type PityHazardFn = (pullIndex: number) => number;

export interface QuantileSummary {
  readonly p05: number;
  readonly p10: number;
  readonly p25: number;
  readonly p50: number;
  readonly p75: number;
  readonly p90: number;
  readonly p95: number;
}

export interface DistributionSummary extends QuantileSummary {
  readonly mean: number;
  readonly variance: number;
  readonly stdDev: number;
  readonly median: number;
  readonly mode: number;
  readonly modeProb: number;
}

export interface SingleHitDistribution extends DistributionSummary {
  readonly hardPity: number;
  readonly startPity: number;
  /** 1-indexed conditional hit hazard h(k) for additional pull k = 1..maxPulls. */
  readonly hazard: readonly number[];
  /** 1-indexed exact PMF P(N = k) for k = 0..maxPulls (pmf[0] = 0). */
  readonly pmf: readonly number[];
  /** 1-indexed cumulative distribution P(N <= k) for k = 0..maxPulls. */
  readonly cdf: readonly number[];
  /** 1-indexed survival probability P(N > k) for k = 0..maxPulls. */
  readonly survival: readonly number[];
  /** Consolidated long-run rate 1 / E[N] (meaningful when startPity = 0). */
  readonly consolidatedRate: number;
}

export function quantileFromCdf(cdf: readonly number[], q: number): number {
  for (let k = 0; k < cdf.length; k++) {
    const c = cdf[k] ?? 0;
    if (c >= q - 1e-12) {
      return k;
    }
  }
  return Math.max(0, cdf.length - 1);
}

export function summarizeDiscretePmf(pmf: readonly number[]): DistributionSummary {
  let mean = 0;
  let secondMoment = 0;
  let mode = 0;
  let modeProb = -1;
  const cdf: number[] = new Array(pmf.length).fill(0);
  let running = 0;

  for (let k = 0; k < pmf.length; k++) {
    const p = pmf[k] ?? 0;
    mean += k * p;
    secondMoment += k * k * p;
    running += p;
    cdf[k] = Math.min(1, running);
    if (p > modeProb) {
      modeProb = p;
      mode = k;
    }
  }

  const variance = Math.max(0, secondMoment - mean * mean);
  const p50 = quantileFromCdf(cdf, 0.5);

  return {
    mean,
    variance,
    stdDev: Math.sqrt(variance),
    median: p50,
    mode,
    modeProb,
    p05: quantileFromCdf(cdf, 0.05),
    p10: quantileFromCdf(cdf, 0.1),
    p25: quantileFromCdf(cdf, 0.25),
    p50,
    p75: quantileFromCdf(cdf, 0.75),
    p90: quantileFromCdf(cdf, 0.9),
    p95: quantileFromCdf(cdf, 0.95),
  };
}

/**
 * Computes exact distribution of pulls needed for the next top-rarity hit
 * given a 1-indexed hazard function h(k) and optional existing pity (0..hardPity-1).
 */
export function solveSingleHitDistribution(
  hardPity: number,
  hazardFn: PityHazardFn,
  startPity = 0,
): SingleHitDistribution {
  if (!Number.isInteger(hardPity) || hardPity < 1) {
    throw new RangeError(`hardPity must be an integer >= 1, got ${hardPity}`);
  }
  if (!Number.isInteger(startPity) || startPity < 0 || startPity >= hardPity) {
    throw new RangeError(`startPity must be an integer in [0, ${hardPity - 1}], got ${startPity}`);
  }

  const maxPulls = hardPity - startPity;
  const hazard: number[] = new Array(maxPulls + 1).fill(0);
  const pmf: number[] = new Array(maxPulls + 1).fill(0);
  const cdf: number[] = new Array(maxPulls + 1).fill(0);
  const survival: number[] = new Array(maxPulls + 1).fill(0);

  survival[0] = 1;
  let alive = 1;
  let cumulative = 0;

  for (let step = 1; step <= maxPulls; step++) {
    const pityIndex = startPity + step;
    const h = pityIndex >= hardPity ? 1 : Math.min(1, Math.max(0, hazardFn(pityIndex)));
    const pHit = alive * h;
    hazard[step] = h;
    pmf[step] = pHit;
    cumulative = Math.min(1, cumulative + pHit);
    cdf[step] = cumulative;
    alive = Math.max(0, alive * (1 - h));
    survival[step] = alive;
  }

  const summary = summarizeDiscretePmf(pmf);
  return {
    ...summary,
    hardPity,
    startPity,
    hazard,
    pmf,
    cdf,
    survival,
    consolidatedRate: summary.mean > 0 ? 1 / summary.mean : 0,
  };
}

/** Discrete convolution of two non-negative integer PMF arrays. */
export function convolvePmf(a: readonly number[], b: readonly number[]): number[] {
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    const ai = a[i] ?? 0;
    if (ai === 0) continue;
    for (let j = 0; j < b.length; j++) {
      const bj = b[j] ?? 0;
      if (bj === 0) continue;
      out[i + j] = (out[i + j] ?? 0) + ai * bj;
    }
  }
  return out;
}

/** Exact PMF of the sum of `count` i.i.d. draws from `pmf`. */
export function convolvePower(pmf: readonly number[], count: number): number[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError(`count must be a non-negative integer, got ${count}`);
  }
  if (count === 0) return [1];
  let acc: number[] = [...pmf];
  for (let i = 1; i < count; i++) {
    acc = convolvePmf(acc, pmf);
  }
  return acc;
}

export type TopOverridesMidVariant = 'trunc_reset' | 'prop_reset' | 'trunc_defer';

export interface TwoTierMarkovSpec {
  readonly topHardPity: number;
  readonly topHazardFn: PityHazardFn;
  readonly midHardPity: number;
  readonly midBaseRate: number;
  readonly variant?: TopOverridesMidVariant;
}

export interface TwoTierStationaryResult {
  readonly topRate: number;
  readonly midRate: number;
  readonly lowRate: number;
  readonly meanPullsPerTop: number;
  readonly meanPullsPerMid: number;
  /** Flattened stationary state probabilities pi[pTop * midHardPity + pMid]. */
  readonly stationary: Float64Array;
  readonly iterations: number;
}

/**
 * Computes exact stationary rarity rates of a 2D (pTop, pMid) Markov chain
 * where top rarity overrides mid rarity on simultaneous pity.
 */
export function solveTwoTierStationary(spec: TwoTierMarkovSpec): TwoTierStationaryResult {
  const { topHardPity, topHazardFn, midHardPity, midBaseRate } = spec;
  const variant = spec.variant ?? 'trunc_reset';
  const numStates = topHardPity * midHardPity;

  let pi = new Float64Array(numStates);
  pi[0] = 1;
  let next = new Float64Array(numStates);

  // Precompute top hazard for pTop = 0..topHardPity-1 (next pull is pTop + 1)
  const qTopArr = new Float64Array(topHardPity);
  for (let pTop = 0; pTop < topHardPity; pTop++) {
    const pullIdx = pTop + 1;
    qTopArr[pTop] = pullIdx >= topHardPity ? 1 : Math.min(1, Math.max(0, topHazardFn(pullIdx)));
  }

  const baseTop = qTopArr[0] ?? 0;
  const propFactor = baseTop < 1 ? midBaseRate / (1 - baseTop) : 0;

  // Power iteration on an aperiodic (or nearly periodic) chain: use damped step (0.5 I + 0.5 P)
  // so convergence is guaranteed even if the chain has periodicities, with identical stationary pi!
  let iterations = 0;
  const maxIter = 20_000;
  for (let iter = 1; iter <= maxIter; iter++) {
    iterations = iter;
    next.fill(0);

    for (let pTop = 0; pTop < topHardPity; pTop++) {
      const qTop = qTopArr[pTop] ?? 1;
      const nextTopMiss = Math.min(topHardPity - 1, pTop + 1);
      const rowOffset = pTop * midHardPity;

      for (let pMid = 0; pMid < midHardPity; pMid++) {
        const mass = pi[rowOffset + pMid] ?? 0;
        if (mass === 0) continue;

        // Top rarity resolves first
        const pTopHit = qTop;
        let pMidHit: number;
        if (pMid === midHardPity - 1) {
          pMidHit = 1 - pTopHit;
        } else if (variant === 'prop_reset') {
          pMidHit = Math.min(1 - pTopHit, (1 - pTopHit) * propFactor);
        } else {
          pMidHit = Math.min(midBaseRate, 1 - pTopHit);
        }
        const pLowHit = Math.max(0, 1 - pTopHit - pMidHit);

        // Lazy transition (0.5 stay + 0.5 transition) preserves pi = pi P
        const halfMass = 0.5 * mass;
        next[rowOffset + pMid] = (next[rowOffset + pMid] ?? 0) + halfMass;

        if (pTopHit > 0) {
          const nextMidAfterTop =
            variant === 'trunc_defer' ? Math.min(midHardPity - 1, pMid + 1) : 0;
          next[nextMidAfterTop] = (next[nextMidAfterTop] ?? 0) + halfMass * pTopHit;
        }
        if (pMidHit > 0) {
          next[nextTopMiss * midHardPity] =
            (next[nextTopMiss * midHardPity] ?? 0) + halfMass * pMidHit;
        }
        if (pLowHit > 0) {
          const nextMidMiss = Math.min(midHardPity - 1, pMid + 1);
          next[nextTopMiss * midHardPity + nextMidMiss] =
            (next[nextTopMiss * midHardPity + nextMidMiss] ?? 0) + halfMass * pLowHit;
        }
      }
    }

    let maxDiff = 0;
    for (let i = 0; i < numStates; i++) {
      const diff = Math.abs((next[i] ?? 0) - (pi[i] ?? 0));
      if (diff > maxDiff) maxDiff = diff;
    }

    const tmp = pi;
    pi = next;
    next = tmp;

    if (maxDiff < 1e-13) break;
  }

  let topRate = 0;
  let midRate = 0;
  let lowRate = 0;
  for (let pTop = 0; pTop < topHardPity; pTop++) {
    const qTop = qTopArr[pTop] ?? 1;
    const rowOffset = pTop * midHardPity;
    for (let pMid = 0; pMid < midHardPity; pMid++) {
      const mass = pi[rowOffset + pMid] ?? 0;
      if (mass === 0) continue;
      const pTopHit = qTop;
      let pMidHit: number;
      if (pMid === midHardPity - 1) {
        pMidHit = 1 - pTopHit;
      } else if (variant === 'prop_reset') {
        pMidHit = Math.min(1 - pTopHit, (1 - pTopHit) * propFactor);
      } else {
        pMidHit = Math.min(midBaseRate, 1 - pTopHit);
      }
      const pLowHit = Math.max(0, 1 - pTopHit - pMidHit);
      topRate += mass * pTopHit;
      midRate += mass * pMidHit;
      lowRate += mass * pLowHit;
    }
  }

  return {
    topRate,
    midRate,
    lowRate,
    meanPullsPerTop: 1 / topRate,
    meanPullsPerMid: 1 / midRate,
    stationary: pi,
    iterations,
  };
}
