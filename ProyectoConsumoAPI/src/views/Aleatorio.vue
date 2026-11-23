<template>
  <div class="contenedor">
    <TituloPrincipal texto="Usuario aleatorio" />

    <button @click="obtenerUsuario">Obtener usuario</button>

    <div v-if="usuario" class="resultado">
      <Tarjeta :usuario="usuario" variante="perfil" />
    </div>
  </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import type { Usuario } from '../interfaces/Usuario'
    import Tarjeta from '../components/Tarjeta.vue'
    import TituloPrincipal from '../components/TituloPrincipal.vue'

    const usuario = ref<Usuario | null>(null)

    const obtenerUsuario = async () => {
        const res = await fetch('https://randomuser.me/api/')
        const data = await res.json()
        usuario.value = data.results[0]
    }
</script>

<style scoped>
    .contenedor {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    button {
        padding: 10px 20px;
        margin-bottom: 20px;
        border: none;
        border-radius: 6px;
        background-color: #84c4d8;
        color: black;
        font-size: 16px;
        cursor: pointer;
        font-weight: bold;
    }

    button:hover {
        background-color: #95b8d4;
    }

    .resultado {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        padding: 0 20px 40px 20px;
        box-sizing: border-box;
    }
</style>