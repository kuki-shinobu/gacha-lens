/**
 * Game-agnostic probability, Markov-chain, and economy engine entry point.
 * Full exact solvers and seeded Monte Carlo utilities land in PR #3.
 */
export interface GameMetadata {
  readonly id: string;
  readonly nameEn: string;
  readonly nameZh: string;
  readonly region: string;
  readonly currency: 'USD';
}

export const CORE_SCHEMA_VERSION = 1 as const;
