<template>
  <div class="tarjeta" :class="variante">
    <img :src="usuario.picture.large" alt="Foto del usuario" />

    <div class="info">
      <h3>{{ usuario.name.first }} {{ usuario.name.last }}</h3>
      <p><strong>Edad:</strong> {{ usuario.dob.age }}</p>
      <p><strong>Correo:</strong> {{ usuario.email }}</p>
      <p><strong>Ubicación:</strong> {{ usuario.location.city }}, {{ usuario.location.country }}</p>
      <p><strong>Teléfono:</strong> {{ usuario.phone }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Usuario } from '../interfaces/Usuario'

  withDefaults(
    defineProps<{
      usuario: Usuario
      variante?: 'lista' | 'perfil'
    }>(),
    {
      variante: 'lista',
    },
  )
</script>

<style scoped>
  .tarjeta {
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 800px;
    padding: 40px;
    border: 1px solid grey;
    border-radius: 10px;
    box-sizing: border-box;
  }

  .tarjeta h3 {
    margin: 0 0 15px 0;
    font-size: 28px;
  }

  .tarjeta p {
    margin: 6px 0;
    font-size: 18px;
  }

  .lista {
    gap: 40px;
    background-color: #e1edf2;
  }

  .lista img {
    width: 140px;
    height: 140px;
  }

  .lista h3 {
    color: #2a8fbd;
  }

  .perfil {
    flex-direction: column;
    text-align: center;
    background-color: white;
  }

  .perfil img {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    margin-bottom: 20px;
  }

  .perfil h3 {
    color: black;
  }
</style>