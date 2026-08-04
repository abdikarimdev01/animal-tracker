<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import EarTag from '../components/EarTag.vue'
import { useAnimalsStore } from '../stores/animals'
import { useAuthStore } from '../stores/auth'

const props = defineProps({ id: String })
const store = useAnimalsStore()
const auth = useAuthStore()
const router = useRouter()

const animal = computed(() => store.getAnimal(props.id))

const today = new Date().toISOString().slice(0, 10)

const form = reactive({
  drugName: '',
  dosage: '',
  dateGiven: today,
  givenBy: auth.currentUser?.name || '',
  notes: '',
})

const errors = reactive({})

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.drugName.trim()) errors.drugName = 'Drug name is needed.'
  if (!form.dosage.trim()) errors.dosage = 'Dosage is needed.'
  if (!form.dateGiven) errors.dateGiven = 'Date is needed.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return
  store.createMedication({ animalId: props.id, ...form })
  router.push({ name: 'sheep-detail', params: { id: props.id } })
}
</script>

<template>
  <AppShell>
    <div class="px-6 py-8 max-w-xl mx-auto">
      <button @click="router.back()" class="text-base mb-5" style="color: var(--color-ink-soft)">← Back</button>

      <div v-if="animal" class="flex items-center gap-4 mb-6 flex-wrap">
        <EarTag :number="animal.number" size="md" />
        <p class="font-display text-2xl" style="color: var(--color-ink)">Log medication</p>
      </div>

      <form @submit.prevent="submit" class="border-2 rounded-2xl p-6 space-y-5" style="background: white; border-color: var(--color-line)">
        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">What drug was given?</label>
          <input v-model="form.drugName" type="text" placeholder="Ivermectin" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
          <p v-if="errors.drugName" class="text-base mt-1" style="color: var(--color-danger)">{{ errors.drugName }}</p>
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">How much?</label>
          <input v-model="form.dosage" type="text" placeholder="10ml" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
          <p v-if="errors.dosage" class="text-base mt-1" style="color: var(--color-danger)">{{ errors.dosage }}</p>
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Date given</label>
          <input v-model="form.dateGiven" type="date" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
          <p v-if="errors.dateGiven" class="text-base mt-1" style="color: var(--color-danger)">{{ errors.dateGiven }}</p>
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Given by</label>
          <input v-model="form.givenBy" type="text" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Notes</label>
          <textarea v-model="form.notes" rows="3" placeholder="Reason for treatment, reaction, follow-up needed." class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none resize-none" style="border-color: var(--color-line)" />
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" class="px-6 py-3 rounded-xl text-lg font-semibold" style="background: var(--color-pasture); color: white">
            Save entry
          </button>
          <button type="button" @click="router.back()" class="px-6 py-3 rounded-xl text-lg font-semibold border-2" style="border-color: var(--color-line); color: var(--color-ink)">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </AppShell>
</template>
