<template>
  <h1 class="titulo">{{ titulo }}</h1>
</template>

<script setup lang="ts">
defineProps<{
  titulo: string
}>()
</script>

<style scoped>
.titulo {
  margin: 0 0 1.6rem;
  font-size: clamp(1.7rem, 3.5vw, 2rem);
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.01em;
}
</style>
