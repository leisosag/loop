import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME_PREFERENCE, THEME_PREFERENCES } from '@/config/theme';

describe('theme config', () => {
  it('defaults to "system"', () => {
    expect(DEFAULT_THEME_PREFERENCE).toBe('system');
  });

  it('only exposes system, light and dark as valid preferences', () => {
    expect(THEME_PREFERENCES).toEqual(['system', 'light', 'dark']);
  });
});
