<template>
  <div>
    <TituloPrincipal texto="Listado de usuarios" />

    <div class="listaLV">
      <Tarjeta
        v-for="usuario in usuarios"
        :key="usuario.email"
        :usuario="usuario"
        variante="lista"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import type { Usuario } from '../interfaces/Usuario'
  import Tarjeta from '../components/Tarjeta.vue'
  import TituloPrincipal from '../components/TituloPrincipal.vue'

  const usuarios = ref<Usuario[]>([])

  onMounted(async () => {
    const res = await fetch('https://randomuser.me/api/?results=30')
    const data = await res.json()
    usuarios.value = data.results
  })
</script>

<style scoped>
  .listaLV {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 0 20px 40px 20px;
  }
</style>