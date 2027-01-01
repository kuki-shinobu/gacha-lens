import { describe, expect, it } from 'vitest';
import { ENDFIELD_METADATA } from '../src/index.js';

describe('@gacha-lens/endfield workspace smoke', () => {
  it('targets Americas/Europe USD', () => {
    expect(ENDFIELD_METADATA.region).toBe('Americas/Europe');
    expect(ENDFIELD_METADATA.currency).toBe('USD');
  });
});
