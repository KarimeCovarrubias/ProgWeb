import { createRouter, createWebHistory } from 'vue-router'
import UsuarioAleatorioView from '@/views/UsuarioAleatorioView.vue'
import ListadoView from '@/views/ListadoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'usuario-aleatorio',
      component: UsuarioAleatorioView,
    },
    {
      path: '/listado',
      name: 'listado-usuarios',
      component: ListadoView,
    },
  ],
})

export default router
