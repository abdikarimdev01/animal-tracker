<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import EarTag from '../components/EarTag.vue'
import { useAnimalsStore } from '../stores/animals'

const props = defineProps({ id: String })
const store = useAnimalsStore()
const router = useRouter()

const animal = computed(() => store.getAnimal(props.id))
const medications = computed(() => store.medicationsFor(props.id))

function formatDate(d) {
  return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <AppShell>
    <div v-if="!animal" class="px-6 py-8 max-w-3xl mx-auto">
      <p class="text-lg" style="color: var(--color-ink-soft)">Sheep not found.</p>
      <router-link :to="{ name: 'sheep-list' }" class="text-lg underline mt-2 inline-block" style="color: var(--color-pasture)">Back to my sheep</router-link>
    </div>

    <div v-else class="px-6 py-8 max-w-3xl mx-auto">
      <router-link :to="{ name: 'sheep-list' }" class="text-base inline-block mb-5" style="color: var(--color-ink-soft)">← My sheep</router-link>

      <div class="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <EarTag :number="animal.number" size="xl" />
          <p class="text-lg mt-3" style="color: var(--color-ink-soft)">
            {{ animal.breed }}<span v-if="animal.birthdate"> · born {{ formatDate(animal.birthdate) }}</span>
          </p>
        </div>
        <router-link
          :to="{ name: 'sheep-edit', params: { id: animal.id } }"
          class="px-5 py-3 rounded-xl text-lg font-semibold border-2"
          style="border-color: var(--color-line); color: var(--color-ink); background: white"
        >
          Edit details
        </router-link>
      </div>

      <div v-if="animal.notes" class="mb-8 p-5 rounded-2xl" style="background: var(--color-paper-dim)">
        <p class="text-base font-semibold mb-1" style="color: var(--color-ink-soft)">Notes</p>
        <p class="text-lg" style="color: var(--color-ink)">{{ animal.notes }}</p>
      </div>

      <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
        <p class="font-display text-2xl" style="color: var(--color-ink)">Medicine history</p>
        <router-link
          :to="{ name: 'medication-new', params: { id: animal.id } }"
          class="px-5 py-3 rounded-xl text-lg font-semibold"
          style="background: var(--color-pasture); color: white"
        >
          + Log medicine
        </router-link>
      </div>

      <div v-if="medications.length === 0" class="text-center py-12 border-2 rounded-2xl" style="border-color: var(--color-line); background: white">
        <p class="text-lg" style="color: var(--color-ink-soft)">No medicine logged yet.</p>
      </div>

      <div v-else class="flex flex-col gap-3">
        <div v-for="med in medications" :key="med.id" class="border-2 rounded-2xl px-5 py-4" style="border-color: var(--color-line); background: white">
          <div class="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p class="text-lg font-semibold" style="color: var(--color-ink)">{{ med.drugName }} · {{ med.dosage }}</p>
              <p class="text-base mt-0.5" style="color: var(--color-ink-soft)">Given by {{ med.givenBy }}</p>
              <p v-if="med.notes" class="text-base mt-1" style="color: var(--color-ink-soft)">{{ med.notes }}</p>
            </div>
            <p class="text-base font-mono font-semibold" style="color: var(--color-ink-soft)">{{ formatDate(med.dateGiven) }}</p>
          </div>
        </div>
      </div>
    </div>
  </AppShell>
</template>
