<template>
    <TituloPrincipal titulo="Detalle de serie"></TituloPrincipal>
    <RouterLink to="/">Regresar</RouterLink>
    <div v-if="store.cargando">Cargando...</div>
    <div v-if="store.serie">
        <h2>{{ serie.name }}</h2>
        <img src="serie.image.original" :alt="store.serie.name">
        <h4>Estado</h4>
        <div>{{ serie.status }}</div>
    </div>
</template>

<script setup lang="ts">
    import TituloPrincipal from '@/components/TituloPrincipal.vue';
    import { useRoute } from "vue-router";
    import { useSeriesStore } from "@/stores/series";
    // import type { Serie } from "@/interfaces/Serie";

    const route = useRoute();
    const store = useSeriesStore();

    const id = route.
</script>
