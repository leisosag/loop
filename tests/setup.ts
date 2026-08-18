import '@testing-library/jest-dom/vitest'

// jsdom no implementa matchMedia; se mockea acá para que composables como
// useTheme (que lo llaman a nivel de módulo) no rompan al importarse en tests.
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
