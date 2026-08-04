<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen" style="background: var(--color-paper)">
    <header
      class="flex items-center justify-between px-6 py-4 border-b"
      style="border-color: var(--color-line); background: white"
    >
      <router-link :to="{ name: 'home' }" class="font-display text-2xl" style="color: var(--color-ink)">
        Field Ledger
      </router-link>

      <div class="flex items-center gap-4">
        <span class="text-base hidden sm:inline" style="color: var(--color-ink-soft)">{{ auth.currentUser?.name }}</span>
        <button
          class="px-4 py-2 rounded-lg text-base font-medium border-2"
          style="border-color: var(--color-line); color: var(--color-ink)"
          @click="logout"
        >
          Sign out
        </button>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
