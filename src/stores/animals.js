import { defineStore } from 'pinia'
import {
  mockAnimals,
  mockMedications,
  addAnimal as addAnimalRecord,
  updateAnimal as updateAnimalRecord,
  addMedication as addMedicationRecord,
} from '../mock/animals'

// This store wraps the mock data module. When Firebase is wired in,
// these actions will become Firestore reads/writes (getDocs, addDoc,
// updateDoc, onSnapshot) but the shape callers see stays the same.

export const useAnimalsStore = defineStore('animals', {
  state: () => ({
    animals: [...mockAnimals],
    medications: [...mockMedications],
  }),
  getters: {
    getAnimal: (state) => (id) => state.animals.find((a) => a.id === id),
    medicationsFor: (state) => (animalId) =>
      state.medications
        .filter((m) => m.animalId === animalId)
        .sort((a, b) => new Date(b.dateGiven) - new Date(a.dateGiven)),
    allMedicationsWithAnimal: (state) =>
      state.medications
        .map((m) => ({ ...m, animal: state.animals.find((a) => a.id === m.animalId) }))
        .sort((a, b) => new Date(b.dateGiven) - new Date(a.dateGiven)),
  },
  actions: {
    createAnimal(payload) {
      const record = addAnimalRecord(payload)
      this.animals = [...this.animals, record]
      return record
    },
    editAnimal(id, updates) {
      updateAnimalRecord(id, updates)
      this.animals = this.animals.map((a) => (a.id === id ? { ...a, ...updates } : a))
    },
    createMedication(payload) {
      const record = addMedicationRecord(payload)
      this.medications = [...this.medications, record]
      return record
    },
  },
})
