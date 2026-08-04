import { defineStore } from 'pinia'
import { mockUsers } from '../mock/users'

// This store currently checks against mockUsers. When Firebase is wired
// in, login() will call signInWithEmailAndPassword(auth, `${number}@animaltracker.local`, password)
// instead, and currentUser will come from onAuthStateChanged.

const STORAGE_KEY = 'animal-tracker-session'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'),
    error: '',
  }),
  getters: {
    isAuthenticated: (state) => !!state.currentUser,
  },
  actions: {
    login(number, password) {
      this.error = ''
      const match = mockUsers.find((u) => u.number === number)
      if (!match) {
        this.error = "That staff number isn't recognized."
        return false
      }
      if (match.password !== password) {
        this.error = 'Wrong password. Try again.'
        return false
      }
      this.currentUser = { number: match.number, name: match.name }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.currentUser))
      return true
    },
    logout() {
      this.currentUser = null
      localStorage.removeItem(STORAGE_KEY)
    },
  },
})
