<script setup lang="ts">
  defineProps<{
    texto: string
  }>()
</script>

<template>
  <h1>{{ texto }}</h1>
</template>

<style scoped>
  h1 {
    text-align: center;
  }
</style>