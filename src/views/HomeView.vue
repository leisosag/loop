<script setup lang="ts">
import Button from 'primevue/button';
import { PhSun, PhMoon, PhDesktop } from '@phosphor-icons/vue';
import { useTheme } from '@/composables/useTheme';
import type { ThemePreference } from '@/config/theme';

const { preference, setThemePreference } = useTheme();

const options: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];
</script>

<template>
  <main
    class="flex min-h-screen flex-col items-center justify-center gap-6 bg-white p-8 text-slate-900 dark:bg-slate-900 dark:text-slate-100"
  >
    <h1 class="text-2xl font-semibold">Loop — project setup</h1>
    <p class="text-sm text-slate-500 dark:text-slate-400">
      Vue 3 + Tailwind + PrimeVue + Phosphor Icons wired up correctly.
    </p>

    <Button
      label="PrimeVue button"
      icon="pi pi-check"
      data-testid="primevue-button"
    />

    <div class="flex items-center gap-4 text-3xl">
      <PhSun weight="duotone" />
      <PhMoon weight="duotone" />
      <PhDesktop weight="duotone" />
    </div>

    <div class="flex gap-2" data-testid="theme-switch">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        class="rounded-md border px-3 py-1 text-sm"
        :class="
          preference === option.value
            ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
            : 'border-slate-300 dark:border-slate-600'
        "
        @click="setThemePreference(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  </main>
</template>
