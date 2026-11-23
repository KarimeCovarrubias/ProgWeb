<template>
  <TituloPrincipal titulo="Listado de usuarios" />

  <p v-if="cargando" class="mensaje">Cargando usuarios...</p>

  <p v-else-if="error" class="mensaje mensaje--error" role="alert">{{ error }}</p>

  <div v-else class="listado">
    <Tarjeta
      v-for="usuario in usuarios"
      :key="usuario.login.uuid"
      :usuario="usuario"
      variante="lista"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Tarjeta from '@/components/Tarjeta.vue'
import TituloPrincipal from '@/components/TituloPrincipal.vue'
import type { RespuestaUsuarios, Usuario } from '@/interfaces/Usuario'

const usuarios = ref<Usuario[]>([])
const cargando = ref(true)
const error = ref('')

async function obtenerUsuarios(): Promise<void> {
  cargando.value = true
  error.value = ''

  try {
    const res = await fetch('https://randomuser.me/api/?results=30')

    if (!res.ok) {
      throw new Error(`La API respondió con el estado ${res.status}`)
    }

    const data = (await res.json()) as RespuestaUsuarios
    usuarios.value = data.results
  } catch (e) {
    console.error(e)
    error.value = 'No se pudo cargar el listado de usuarios. Inténtalo de nuevo.'
  } finally {
    cargando.value = false
  }
}

onMounted(() => {
  obtenerUsuarios()
})
</script>

<style scoped>
.listado {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mensaje {
  margin: 0;
  text-align: center;
}

.mensaje--error {
  color: #b42318;
  font-weight: 600;
}
</style>
