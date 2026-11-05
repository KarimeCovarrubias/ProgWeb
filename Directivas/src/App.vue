<template>
  <h1>{{ titulo }}</h1>
  <h2 v-bind:style= "styleColor">Vue</h2>
  <h3 :style="`color: ${color}`">V-bind</h3>
  <p v-if="mostrar">Texto para mostrar con condicional</p>
  <p v-else-if="mostrar === false">Mostrar es falso</p>
  <p v-else>Mostrar es indefinido</p>

  <p v-show="mostrar">Texto con v-show</p>

  <!--Ejemplo sin for-->
  <h4>{{ listaFrutas[0] }}</h4>
  <h4>{{ listaFrutas[1] }}</h4>

  <h3>Lista de frutas</h3>
  <ul>
    <li v-for="(fruta, index) in listaFrutas" :key="index">
      {{ index + 1 }} - {{fruta}}
    </li>
  </ul>

  <div v-for="(f, index) in Frutas" :key="`${index}.${f.nombre}`">
    <div v-if="f.cantidad < 10" class="tarjetaf">
      <h4>{{ f.nombre }} - ${{ f.precio }}</h4>
      <span>Cantidad: {{ f.cantidad }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  const titulo = "Directivas";
  const styleColor = "color: blue";
  const color = "green";

  let mostrar: boolean = true;

  const listaFrutas: string[] = [
    "Manzana",
    "Fresa",
    "Naranja",
    "Uva",
    "Papaya"
  ]

  interface Fruta {
    nombre: string;
    precio: number;
    cantidad: number;
  }

  const Frutas: Fruta[] = [
    {
      nombre: "Manzana",
      precio: 10,
      cantidad: 12
    },
    {
      nombre: "Fresa",
      precio: 4,
      cantidad: 20
    },
    {
      nombre: "Naranja",
      precio: 28,
      cantidad: 5
    }
  ]
</script>
<style scoped>
  .tarjetaf {
    border: 2px solid;
    padding: 5px;
    margin: 10px 0;
  }
  .tarjetaf h4 {
    margin: 0;
  }
</style>
