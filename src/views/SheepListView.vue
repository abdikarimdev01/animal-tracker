<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import EarTag from '../components/EarTag.vue'
import { useAnimalsStore } from '../stores/animals'

const store = useAnimalsStore()
const router = useRouter()

const query = ref('')

const filtered = computed(() =>
  store.animals
    .filter((a) => a.status === 'active')
    .filter((a) => !query.value || a.number.includes(query.value))
)

function ageFromBirthdate(birthdate) {
  if (!birthdate) return ''
  const years = (Date.now() - new Date(birthdate).getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  return years < 1 ? `${Math.round(years * 12)} months old` : `${Math.floor(years)} years old`
}
</script>

<template>
  <AppShell>
    <div class="px-6 py-8 max-w-3xl mx-auto">
      <router-link :to="{ name: 'home' }" class="text-base inline-block mb-4" style="color: var(--color-ink-soft)">← Home</router-link>

      <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
        <p class="font-display text-3xl" style="color: var(--color-ink)">My sheep</p>
        <router-link
          :to="{ name: 'sheep-new' }"
          class="px-5 py-3 rounded-xl text-lg font-semibold"
          style="background: var(--color-pasture); color: white"
        >
          + Add a sheep
        </router-link>
      </div>

      <input
        v-model="query"
        type="text"
        placeholder="Type a tag number to find a sheep"
        class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none mb-6"
        style="border-color: var(--color-line); background: white"
      />

      <div v-if="filtered.length === 0" class="text-center py-16 border-2 rounded-2xl" style="border-color: var(--color-line); background: white">
        <p class="text-lg" style="color: var(--color-ink-soft)">No sheep found.</p>
      </div>

      <div v-else class="flex flex-col gap-3">
        <button
          v-for="animal in filtered"
          :key="animal.id"
          @click="router.push({ name: 'sheep-detail', params: { id: animal.id } })"
          class="flex items-center justify-between text-left border-2 rounded-2xl px-5 py-4 transition-colors"
          style="background: white; border-color: var(--color-line)"
        >
          <div class="flex items-center gap-4">
            <EarTag :number="animal.number" size="md" />
            <div>
              <p class="text-base" style="color: var(--color-ink-soft)">{{ animal.breed }}<span v-if="ageFromBirthdate(animal.birthdate)"> · {{ ageFromBirthdate(animal.birthdate) }}</span></p>
              <p class="text-sm mt-0.5" style="color: var(--color-ink-soft)">
                {{ store.medicationsFor(animal.id).length }} medicine record{{ store.medicationsFor(animal.id).length === 1 ? '' : 's' }}
              </p>
            </div>
          </div>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--color-ink-soft)" stroke-width="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  </AppShell>
</template>
