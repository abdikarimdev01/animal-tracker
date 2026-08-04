<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const number = ref('')
const password = ref('')
const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

function submit() {
  const ok = auth.login(number.value.trim(), password.value)
  if (ok) {
    router.push(route.query.redirect || { name: 'home' })
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4" style="background: var(--color-paper)">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <p class="font-display text-4xl" style="color: var(--color-ink)">Field Ledger</p>
        <p class="text-lg mt-2" style="color: var(--color-ink-soft)">Sign in with your staff number.</p>
      </div>

      <form
        @submit.prevent="submit"
        class="border-2 rounded-2xl p-7 space-y-5"
        style="background: white; border-color: var(--color-line)"
      >
        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Staff number</label>
          <input
            v-model="number"
            type="text"
            inputmode="numeric"
            placeholder="1001"
            autofocus
            class="font-mono w-full px-4 py-3 rounded-xl border-2 text-xl outline-none"
            style="border-color: var(--color-line)"
          />
        </div>

        <div>
          <label class="block text-lg font-semibold mb-2" style="color: var(--color-ink)">Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            class="w-full px-4 py-3 rounded-xl border-2 text-xl outline-none"
            style="border-color: var(--color-line)"
          />
        </div>

        <p v-if="auth.error" class="text-lg" style="color: var(--color-danger)">{{ auth.error }}</p>

        <button
          type="submit"
          class="w-full py-3.5 rounded-xl text-xl font-semibold"
          style="background: var(--color-pasture); color: white"
        >
          Sign in
        </button>
      </form>

      <p class="text-base text-center mt-6" style="color: var(--color-ink-soft)">
        Demo accounts: 1001 / pasture1, 1002 / clover22, 1003 / barnowl9
      </p>
    </div>
  </div>
</template>
