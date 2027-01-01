/**
 * Game-agnostic probability, Markov-chain, seeded Monte Carlo, and shop economy engine.
 */
export interface GameMetadata {
  readonly id: string;
  readonly nameEn: string;
  readonly nameZh: string;
  readonly region: string;
  readonly currency: 'USD';
}

export const CORE_SCHEMA_VERSION = 1 as const;

export * from './pity.js';
export * from './rng.js';
export * from './shop.js';
