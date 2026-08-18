export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;

export type ThemePreference = (typeof THEME_PREFERENCES)[number];

export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'system';

/**
 * CSS class toggled on <html> when the resolved theme is dark.
 * Kept in sync with Tailwind's `dark:` variant (see style.css) and
 * PrimeVue's `darkModeSelector` (see main.ts).
 */
export const DARK_CLASS = 'dark';
