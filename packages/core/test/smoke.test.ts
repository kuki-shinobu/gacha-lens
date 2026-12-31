import { describe, expect, it } from 'vitest';
import { CORE_SCHEMA_VERSION } from '../src/index.js';

describe('@gacha-lens/core workspace smoke', () => {
  it('exports schema version 1', () => {
    expect(CORE_SCHEMA_VERSION).toBe(1);
  });
});
