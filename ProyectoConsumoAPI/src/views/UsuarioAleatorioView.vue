<template>
  <TituloPrincipal titulo="Usuario aleatorio" />

  <div class="acciones">
    <button class="boton" type="button" :disabled="cargando" @click="obtenerUsuario">
      {{ cargando ? 'Obteniendo...' : 'Obtener usuario' }}
    </button>
  </div>

  <p v-if="error" class="mensaje mensaje--error" role="alert">{{ error }}</p>

  <Tarjeta v-if="usuario" :usuario="usuario" variante="perfil" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Tarjeta from '@/components/Tarjeta.vue'
import TituloPrincipal from '@/components/TituloPrincipal.vue'
import type { RespuestaUsuarios, Usuario } from '@/interfaces/Usuario'

const usuario = ref<Usuario | null>(null)
const cargando = ref(false)
const error = ref('')

async function obtenerUsuario(): Promise<void> {
  cargando.value = true
  error.value = ''

  try {
    const res = await fetch('https://randomuser.me/api/')

    if (!res.ok) {
      throw new Error(`La API respondió con el estado ${res.status}`)
    }

    const data = (await res.json()) as RespuestaUsuarios
    const primero = data.results[0]

    if (!primero) {
      throw new Error('La API no devolvió ningún usuario')
    }

    usuario.value = primero
  } catch (e) {
    console.error(e)
    error.value = 'No se pudo obtener el usuario. Inténtalo de nuevo.'
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.acciones {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.boton {
  padding: 0.5rem 1.15rem;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  color: #111;
  background: #d6ebf4;
  border: 1px solid #9fc4d6;
  border-radius: 3px;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    transform 0.1s ease;
}

.boton:hover:not(:disabled) {
  background: #c4e2ef;
}

.boton:active:not(:disabled) {
  transform: translateY(1px);
}

.boton:focus-visible {
  outline: 2px solid #2f8fc4;
  outline-offset: 2px;
}

.boton:disabled {
  cursor: wait;
  opacity: 0.7;
}

.mensaje {
  margin: 0;
  text-align: center;
}

.mensaje--error {
  margin-bottom: 1.5rem;
  color: #b42318;
  font-weight: 600;
}
</style>
