import { computed, readonly, ref, watchEffect } from 'vue';
import {
  DARK_CLASS,
  DEFAULT_THEME_PREFERENCE,
  type ThemePreference,
} from '@/config/theme';

const MEDIA_QUERY = '(prefers-color-scheme: dark)';

// Module-level (singleton) state so every component shares the same theme.
const preference = ref<ThemePreference>(DEFAULT_THEME_PREFERENCE);
const systemPrefersDark = ref(
  typeof window !== 'undefined'
    ? window.matchMedia(MEDIA_QUERY).matches
    : false,
);

if (typeof window !== 'undefined') {
  window.matchMedia(MEDIA_QUERY).addEventListener('change', (event) => {
    systemPrefersDark.value = event.matches;
  });
}

const isDark = computed(
  () =>
    preference.value === 'dark' ||
    (preference.value === 'system' && systemPrefersDark.value),
);

watchEffect(() => {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle(DARK_CLASS, isDark.value);
});

function setThemePreference(next: ThemePreference) {
  preference.value = next;
  // Persisting the chosen preference (e.g. via the persistence layer) will
  // be wired up when Loop's settings are implemented.
}

/**
 * Exposes the app-wide theme preference (system / light / dark) and the
 * resolved dark/light state. State is shared across every call site.
 */
export function useTheme() {
  return {
    preference: readonly(preference),
    isDark: readonly(isDark),
    setThemePreference,
  };
}
