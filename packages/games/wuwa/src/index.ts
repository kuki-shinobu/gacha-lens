import type { GameMetadata } from '@gacha-lens/core';

/**
 * Wuthering Waves (鸣潮) standalone probability, simulation, and US USD shop engine.
 */
export const WUWA_METADATA: GameMetadata = {
  id: 'wuwa',
  nameEn: 'Wuthering Waves',
  nameZh: '鸣潮',
  region: 'America Global',
  currency: 'USD',
};

export * from './banners.js';
export * from './exact.js';
export * from './sim.js';
export * from './shop.js';
