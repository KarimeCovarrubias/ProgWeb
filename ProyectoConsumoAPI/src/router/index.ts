import { createRouter, createWebHistory } from 'vue-router'
import AleatorioView from '@/views/Aleatorio.vue'
import ListadoView from '../views/ListadoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'aleatorio',
      component: AleatorioView,
    },
    {
      path: '/listado',
      name: 'listado',
      component: ListadoView,
    },
  ],
})

export default router