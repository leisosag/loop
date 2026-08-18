import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/vue';
import PrimeVue from 'primevue/config';
import HomeView from '@/views/HomeView.vue';

describe('HomeView', () => {
  it('renders the PrimeVue button and theme switch', async () => {
    render(HomeView, {
      global: {
        plugins: [PrimeVue],
      },
    });

    expect(screen.getByTestId('primevue-button')).toBeInTheDocument();
    expect(screen.getByTestId('theme-switch')).toBeInTheDocument();
  });
});
