/**
 * router/index.ts
 *
 * Manual routes for ./src/pages/*.vue
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/pages/index.vue'
import Tabla from '@/pages/Tabla.vue'
import Editar from "@/pages/Editar.vue";
import Agregar from "@/pages/Agregar.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Index,
    },
    {
      path: '/gestor',
      component: Tabla,
    },
    {
      path: '/agregar',
      component: Agregar,
    },
    {
      path: '/gestor/:id/editar',
      component: Editar,
    },
  ],
})

export default router
