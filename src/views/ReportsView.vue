<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import EarTag from '../components/EarTag.vue'
import { useAnimalsStore } from '../stores/animals'

const store = useAnimalsStore()
const router = useRouter()

const animalQuery = ref('')
const fromDate = ref('')
const toDate = ref('')

const filtered = computed(() =>
  store.allMedicationsWithAnimal.filter((m) => {
    const matchesAnimal = !animalQuery.value || m.animal?.number.includes(animalQuery.value)
    const matchesFrom = !fromDate.value || m.dateGiven >= fromDate.value
    const matchesTo = !toDate.value || m.dateGiven <= toDate.value
    return matchesAnimal && matchesFrom && matchesTo
  })
)

function formatDate(d) {
  return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <AppShell>
    <div class="px-6 py-8 max-w-4xl mx-auto">
      <router-link :to="{ name: 'home' }" class="text-base inline-block mb-4" style="color: var(--color-ink-soft)">← Home</router-link>

      <p class="font-display text-3xl mb-1" style="color: var(--color-ink)">Medicine report</p>
      <p class="text-lg mb-6" style="color: var(--color-ink-soft)">{{ filtered.length }} entries</p>

      <div class="flex flex-wrap gap-3 mb-6">
        <input
          v-model="animalQuery"
          type="text"
          placeholder="Tag number"
          class="px-4 py-3 rounded-xl border-2 text-lg outline-none w-40"
          style="border-color: var(--color-line); background: white"
        />
        <div class="flex items-center gap-2">
          <label class="text-base" style="color: var(--color-ink-soft)">From</label>
          <input v-model="fromDate" type="date" class="px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line); background: white" />
        </div>
        <div class="flex items-center gap-2">
          <label class="text-base" style="color: var(--color-ink-soft)">To</label>
          <input v-model="toDate" type="date" class="px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line); background: white" />
        </div>
      </div>

      <div v-if="filtered.length === 0" class="text-center py-16 border-2 rounded-2xl" style="border-color: var(--color-line); background: white">
        <p class="text-lg" style="color: var(--color-ink-soft)">No medicine entries match.</p>
      </div>

      <div v-else class="border-2 rounded-2xl overflow-hidden" style="border-color: var(--color-line); background: white">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b-2" style="border-color: var(--color-line); background: var(--color-paper-dim)">
              <th class="px-5 py-3 font-semibold text-base" style="color: var(--color-ink-soft)">Sheep</th>
              <th class="px-5 py-3 font-semibold text-base" style="color: var(--color-ink-soft)">Drug</th>
              <th class="px-5 py-3 font-semibold text-base" style="color: var(--color-ink-soft)">Dosage</th>
              <th class="px-5 py-3 font-semibold text-base" style="color: var(--color-ink-soft)">Date</th>
              <th class="px-5 py-3 font-semibold text-base" style="color: var(--color-ink-soft)">Given by</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="m in filtered"
              :key="m.id"
              class="border-b-2 last:border-0 cursor-pointer hover:bg-[var(--color-paper-dim)]"
              style="border-color: var(--color-line)"
              @click="router.push({ name: 'sheep-detail', params: { id: m.animalId } })"
            >
              <td class="px-5 py-3"><EarTag :number="m.animal?.number || '?'" size="sm" /></td>
              <td class="px-5 py-3 text-lg" style="color: var(--color-ink)">{{ m.drugName }}</td>
              <td class="px-5 py-3 font-mono text-base" style="color: var(--color-ink-soft)">{{ m.dosage }}</td>
              <td class="px-5 py-3 font-mono text-base" style="color: var(--color-ink-soft)">{{ formatDate(m.dateGiven) }}</td>
              <td class="px-5 py-3 text-lg" style="color: var(--color-ink-soft)">{{ m.givenBy }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppShell>
</template>
