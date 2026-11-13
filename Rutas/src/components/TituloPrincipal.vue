<template>
    <h1>{{titulo}}</h1>
    <TituloPrincipal titulo="Detalle de serie"></TituloPrincipal>
</template>

<script setup lang="ts">
    defineProps<{
        titulo: string;
    }>();
</script>

<style scoped>
    h1 {
        color: orange;
    }
</style>