// Mock user directory, standing in for Firebase Auth users.
// Each person logs in with their staff number + password.
// When Firebase is wired in, each of these becomes an Auth account
// with a fake email like "1024@animaltracker.local".
export const mockUsers = [
  { number: '1001', password: 'pasture1', name: 'Jamal Reyes' },
  { number: '1002', password: 'clover22', name: 'Sena Okafor' },
  { number: '1003', password: 'barnowl9', name: 'Mika Torres' },
]
