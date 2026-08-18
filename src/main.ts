import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue from 'primevue/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import 'primeicons/primeicons.css';
import './style.css';
import App from './App.vue';
import { router } from './router';

// Loop's PrimeVue preset. Kept minimal for now; visual customization will
// happen once Loop's UI is designed.
const LoopPreset = definePreset(Aura, {});

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: LoopPreset,
    options: {
      // Matches the `.dark` class toggled by src/composables/useTheme.ts
      // and Tailwind's custom dark variant (see style.css).
      darkModeSelector: '.dark',
    },
  },
});

app.mount('#app');
