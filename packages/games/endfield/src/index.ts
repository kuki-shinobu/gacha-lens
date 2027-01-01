import type { GameMetadata } from '@gacha-lens/core';

/**
 * Arknights: Endfield (明日方舟：终末地) probability, simulation, and US USD shop engine.
 */
export const ENDFIELD_METADATA: GameMetadata = {
  id: 'endfield',
  nameEn: 'Arknights: Endfield',
  nameZh: '明日方舟：终末地',
  region: 'Americas/Europe',
  currency: 'USD',
};

export * from './banners.js';
export * from './exact.js';
export * from './sim.js';
export * from './shop.js';
