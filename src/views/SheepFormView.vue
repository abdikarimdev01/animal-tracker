<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppShell from '../components/AppShell.vue'
import { useAnimalsStore } from '../stores/animals'

const props = defineProps({ id: String })
const store = useAnimalsStore()
const router = useRouter()

const isEdit = computed(() => !!props.id)
const existing = computed(() => (props.id ? store.getAnimal(props.id) : null))

const form = reactive({
  number: existing.value?.number || '',
  breed: existing.value?.breed || '',
  birthdate: existing.value?.birthdate || '',
  status: existing.value?.status || 'active',
  notes: existing.value?.notes || '',
})

const errors = reactive({})

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.number.trim()) errors.number = 'A tag number is needed.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return
  if (isEdit.value) {
    store.editAnimal(props.id, { ...form })
    router.push({ name: 'sheep-detail', params: { id: props.id } })
  } else {
    const record = store.createAnimal({ ...form })
    router.push({ name: 'sheep-detail', params: { id: record.id } })
  }
}
</script>

<template>
  <AppShell>
    <div class="px-6 py-8 max-w-xl mx-auto">
      <button @click="router.back()" class="text-base mb-5" style="color: var(--color-ink-soft)">← Back</button>

      <p class="font-display text-3xl mb-6" style="color: var(--color-ink)">
        {{ isEdit ? 'Edit sheep' : 'Add a sheep' }}
      </p>

      <form @submit.prevent="submit" class="border-2 rounded-2xl p-6 space-y-5" style="background: white; border-color: var(--color-line)">
        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Tag number</label>
          <input v-model="form.number" type="text" placeholder="204" class="font-mono w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
          <p v-if="errors.number" class="text-base mt-1" style="color: var(--color-danger)">{{ errors.number }}</p>
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Breed</label>
          <input v-model="form.breed" type="text" placeholder="Suffolk" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Birthdate</label>
          <input v-model="form.birthdate" type="date" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)" />
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Status</label>
          <select v-model="form.status" class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none" style="border-color: var(--color-line)">
            <option value="active">Active</option>
            <option value="sold">Sold</option>
            <option value="deceased">Deceased</option>
          </select>
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Notes</label>
          <textarea v-model="form.notes" rows="3" placeholder="Anything worth remembering about this sheep." class="w-full px-4 py-3 rounded-xl border-2 text-lg outline-none resize-none" style="border-color: var(--color-line)" />
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" class="px-6 py-3 rounded-xl text-lg font-semibold" style="background: var(--color-pasture); color: white">
            {{ isEdit ? 'Save changes' : 'Add sheep' }}
          </button>
          <button type="button" @click="router.back()" class="px-6 py-3 rounded-xl text-lg font-semibold border-2" style="border-color: var(--color-line); color: var(--color-ink)">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </AppShell>
</template>
