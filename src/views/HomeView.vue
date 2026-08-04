<script setup>
import AppShell from '../components/AppShell.vue'
import { useAnimalsStore } from '../stores/animals'

const store = useAnimalsStore()

const activeCount = store.animals.filter((a) => a.status === 'active').length

const tiles = [
  {
    to: { name: 'sheep-list' },
    title: 'My sheep',
    subtitle: `${activeCount} in the flock`,
    icon: 'M4 10l8-6 8 6v9a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-9z',
  },
  {
    to: { name: 'sheep-new' },
    title: 'Add a sheep',
    subtitle: 'New tag number',
    icon: 'M12 5v14M5 12h14',
  },
  {
    to: { name: 'report' },
    title: 'Report',
    subtitle: 'All medicine given',
    icon: 'M4 4h16v16H4V4zm3 12h2v-6H7v6zm4 0h2v-9h-2v9zm4 0h2v-3h-2v3z',
  },
]
</script>

<template>
  <AppShell>
    <div class="px-6 py-10 max-w-4xl mx-auto">
      <p class="font-display text-4xl mb-2" style="color: var(--color-ink)">Welcome back.</p>
      <p class="text-lg mb-8" style="color: var(--color-ink-soft)">What would you like to do?</p>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <router-link
          v-for="tile in tiles"
          :key="tile.title"
          :to="tile.to"
          class="flex flex-col items-start gap-4 p-7 rounded-2xl border-2 transition-colors"
          style="background: white; border-color: var(--color-line)"
        >
          <span
            class="flex items-center justify-center rounded-xl"
            style="width: 56px; height: 56px; background: var(--color-tag-bg); color: var(--color-pasture-dark)"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path :d="tile.icon" /></svg>
          </span>
          <span>
            <span class="block font-display text-2xl" style="color: var(--color-ink)">{{ tile.title }}</span>
            <span class="block text-base mt-1" style="color: var(--color-ink-soft)">{{ tile.subtitle }}</span>
          </span>
        </router-link>
      </div>
    </div>
  </AppShell>
</template>
