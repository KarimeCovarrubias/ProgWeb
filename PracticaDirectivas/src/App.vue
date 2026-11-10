<template>
  <h1>Registrar un libro</h1>
  <input type="text" name="Titulo" id="titulo" placeholder="Titulo">
  <input type="" name="precio" placeholder="Precio">
  <input type="number" id="cantidad" placeholder="Cantidad">
  <input type="text" id="estado">
</template>

<script setup lang="ts">
  import {ref} from "vue";
  interface Libro {
    titulo: string;
    precio: number;
    cantidadDisponible: number;
    estado: boolean; 
  }
</script>

<style scoped>
</style>
