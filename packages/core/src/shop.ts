/**
 * Game-agnostic USD shop pack valuation and prerequisite-aware purchase planner.
 * Single universal ranking metric: USD per equivalent limited pull ($/pull, lower = better).
 */

export type PackCadence =
  | 'one_time'
  | 'per_month'
  | 'per_version'
  | 'per_phase'
  | 'per_banner'
  | 'event'
  | 'anniversary'
  | 'weekly'
  | 'unlimited';

export interface ValuedPack<TMeta = unknown> {
  readonly id: string;
  readonly nameEn: string;
  readonly nameZh: string;
  readonly priceUsd: number;
  readonly cadence: PackCadence;
  /** Maximum purchases available in the planning window (Infinity for unlimited top-ups). */
  readonly maxPurchases: number;
  /** Equivalent limited pulls yielded per purchase (0 for stamina/standard-only traps). */
  readonly effectivePulls: number;
  /** Effective USD per equivalent pull (Infinity if effectivePulls <= 0). */
  readonly usdPerPull: number;
  /**
   * Optional prerequisite purchase counts before this pack unlocks
   * (e.g., Endfield's AT ladder: $13.99 (1x) -> $16.99 (3x) -> $49.99 / $19.99).
   */
  readonly requires?: ReadonlyArray<{ readonly packId: string; readonly count: number }>;
  readonly meta: TMeta;
}

export interface PurchaseLineItem<TMeta = unknown> {
  readonly pack: ValuedPack<TMeta>;
  readonly quantity: number;
  readonly subtotalUsd: number;
  readonly subtotalPulls: number;
}

export interface PurchasePlan<TMeta = unknown> {
  readonly items: readonly PurchaseLineItem<TMeta>[];
  readonly totalUsd: number;
  readonly totalPulls: number;
  readonly blendedUsdPerPull: number;
  readonly remainingBudgetUsd: number;
}

export interface PurchasePlanOptions {
  /** Maximum USD spend (provide budgetUsd, targetPulls, or both). */
  readonly budgetUsd?: number;
  /** Stop once at least this many equivalent pulls are reached. */
  readonly targetPulls?: number;
  /** Optional map of packId -> already-purchased counts (e.g., exhausted 2x top-ups or unlocked ladder steps). */
  readonly alreadyBought?: Readonly<Record<string, number>>;
  /** Optional set of excluded pack IDs (e.g., skip weapon-locked packs or time-gated passes). */
  readonly excludedIds?: ReadonlySet<string>;
}

/**
 * Ranks valued packs ascending by $/pull (best value first), placing zero-pull packs last.
 */
export function rankValuedPacks<TMeta>(
  packs: readonly ValuedPack<TMeta>[],
): ValuedPack<TMeta>[] {
  return [...packs].sort((a, b) => {
    const aValid = a.effectivePulls > 0 && Number.isFinite(a.usdPerPull);
    const bValid = b.effectivePulls > 0 && Number.isFinite(b.usdPerPull);
    if (aValid !== bValid) return aValid ? -1 : 1;
    if (a.usdPerPull !== b.usdPerPull) return a.usdPerPull - b.usdPerPull;
    return a.priceUsd - b.priceUsd;
  });
}

/**
 * Prerequisite-aware greedy purchase planner.
 * Selects the best available $/pull pack that fits within remaining budget (if set)
 * until either budget is exhausted or targetPulls is met.
 */
export function planPackPurchases<TMeta>(
  packs: readonly ValuedPack<TMeta>[],
  options: PurchasePlanOptions,
): PurchasePlan<TMeta> {
  const budgetUsd = options.budgetUsd ?? Infinity;
  const targetPulls = options.targetPulls ?? Infinity;
  if (!Number.isFinite(budgetUsd) && !Number.isFinite(targetPulls)) {
    throw new Error('planPackPurchases requires a finite budgetUsd or targetPulls');
  }

  const ranked = rankValuedPacks(packs).filter(
    (p) => p.effectivePulls > 0 && !options.excludedIds?.has(p.id),
  );

  const boughtCount = new Map<string, number>();
  if (options.alreadyBought) {
    for (const [id, count] of Object.entries(options.alreadyBought)) {
      boughtCount.set(id, count);
    }
  }

  const sessionCount = new Map<string, number>();
  const packById = new Map<string, ValuedPack<TMeta>>();
  for (const p of ranked) packById.set(p.id, p);

  let spent = 0;
  let pulls = 0;

  const isUnlocked = (pack: ValuedPack<TMeta>): boolean => {
    if (!pack.requires || pack.requires.length === 0) return true;
    return pack.requires.every((req) => (boughtCount.get(req.packId) ?? 0) >= req.count);
  };

  while (pulls < targetPulls - 1e-9) {
    let chosen: ValuedPack<TMeta> | undefined;
    for (const pack of ranked) {
      const current = boughtCount.get(pack.id) ?? 0;
      if (current >= pack.maxPurchases) continue;
      if (!isUnlocked(pack)) continue;
      if (spent + pack.priceUsd <= budgetUsd + 1e-9) {
        chosen = pack;
        break;
      }
    }
    if (!chosen) break;

    boughtCount.set(chosen.id, (boughtCount.get(chosen.id) ?? 0) + 1);
    sessionCount.set(chosen.id, (sessionCount.get(chosen.id) ?? 0) + 1);
    spent += chosen.priceUsd;
    pulls += chosen.effectivePulls;

    // Guard against pathological infinite loops on zero-price packs
    if (chosen.priceUsd <= 0 && !Number.isFinite(chosen.maxPurchases)) break;
  }

  const items: PurchaseLineItem<TMeta>[] = [];
  for (const pack of ranked) {
    const qty = sessionCount.get(pack.id) ?? 0;
    if (qty <= 0) continue;
    items.push({
      pack,
      quantity: qty,
      subtotalUsd: qty * pack.priceUsd,
      subtotalPulls: qty * pack.effectivePulls,
    });
  }

  return {
    items,
    totalUsd: spent,
    totalPulls: pulls,
    blendedUsdPerPull: pulls > 0 ? spent / pulls : Infinity,
    remainingBudgetUsd: Number.isFinite(budgetUsd) ? Math.max(0, budgetUsd - spent) : 0,
  };
}
