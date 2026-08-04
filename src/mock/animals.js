// Mock data, shaped like the future Firestore collections:
//   animals/{id}
//   animals/{id}/medications/{id}
// Swapping to Firebase later means replacing the functions in
// stores/animals.js — this file's shape stays the same.
// Every animal in this flock is a sheep, identified only by tag number.

export let mockAnimals = [
  { id: 'a1', number: '204', breed: 'Suffolk', birthdate: '2022-03-14', status: 'active', notes: 'Calm, easy to handle in the pen.' },
  { id: 'a2', number: '187', breed: 'Merino', birthdate: '2023-01-02', status: 'active', notes: 'Slight limp last winter, resolved.' },
  { id: 'a3', number: '412', breed: 'Dorset', birthdate: '2021-11-20', status: 'active', notes: '' },
  { id: 'a4', number: '059', breed: 'Suffolk', birthdate: '2019-06-08', status: 'active', notes: 'Watch weight before winter.' },
  { id: 'a5', number: '331', breed: 'Merino', birthdate: '2020-09-01', status: 'sold', notes: 'Sold at spring auction.' },
]

export let mockMedications = [
  { id: 'm1', animalId: 'a1', drugName: 'Ivermectin', dosage: '10ml', dateGiven: '2026-07-02', givenBy: 'Jamal Reyes', notes: 'Routine deworming.' },
  { id: 'm2', animalId: 'a1', drugName: 'Penicillin G', dosage: '15ml', dateGiven: '2026-05-18', givenBy: 'Sena Okafor', notes: 'Mild respiratory infection.' },
  { id: 'm3', animalId: 'a2', drugName: 'Ivermectin', dosage: '3ml', dateGiven: '2026-07-02', givenBy: 'Jamal Reyes', notes: '' },
  { id: 'm4', animalId: 'a2', drugName: 'Banamine', dosage: '2ml', dateGiven: '2026-06-11', givenBy: 'Mika Torres', notes: 'For limp / inflammation.' },
  { id: 'm5', animalId: 'a3', drugName: 'CD/T Toxoid', dosage: '2ml', dateGiven: '2026-04-30', givenBy: 'Sena Okafor', notes: 'Annual vaccination.' },
  { id: 'm6', animalId: 'a4', drugName: 'Bute', dosage: '5g', dateGiven: '2026-07-20', givenBy: 'Mika Torres', notes: 'Post-exercise stiffness.' },
  { id: 'm7', animalId: 'a4', drugName: 'Rabies Vaccine', dosage: '1ml', dateGiven: '2026-02-15', givenBy: 'Jamal Reyes', notes: 'Annual booster.' },
]

let nextAnimalNum = 6
let nextMedNum = 8

export function addAnimal(animal) {
  const record = { id: `a${nextAnimalNum++}`, status: 'active', ...animal }
  mockAnimals = [...mockAnimals, record]
  return record
}

export function updateAnimal(id, updates) {
  mockAnimals = mockAnimals.map((a) => (a.id === id ? { ...a, ...updates } : a))
}

export function addMedication(medication) {
  const record = { id: `m${nextMedNum++}`, ...medication }
  mockMedications = [...mockMedications, record]
  return record
}
