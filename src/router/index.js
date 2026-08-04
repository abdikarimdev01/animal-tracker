import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { public: true } },
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/sheep', name: 'sheep-list', component: () => import('../views/SheepListView.vue') },
  { path: '/sheep/new', name: 'sheep-new', component: () => import('../views/SheepFormView.vue') },
  { path: '/sheep/:id', name: 'sheep-detail', component: () => import('../views/SheepDetailView.vue'), props: true },
  { path: '/sheep/:id/edit', name: 'sheep-edit', component: () => import('../views/SheepFormView.vue'), props: true },
  { path: '/sheep/:id/medications/new', name: 'medication-new', component: () => import('../views/MedicationFormView.vue'), props: true },
  { path: '/report', name: 'report', component: () => import('../views/ReportsView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (!to.meta.public && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'home' }
  }
  return true
})

export default router
