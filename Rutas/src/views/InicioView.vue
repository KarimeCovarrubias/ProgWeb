<template>
    <TituloPrincipal titulo="Series"></TituloPrincipal>

    <!--<button @click="consumirSeries">Cargar Series</button>-->
    <div v-if="store.cargando">Cargando...</div>
    <div v-else>
        <Tarjeta 
        v-for="s in store.series" 
        :key="s.id" 
        :serie="s"></Tarjeta>
    </div>
</template>

<script setup lang="ts">
    import { ref, onMounted } from "vue"
    import TituloPrincipal from '@/components/TituloPrincipal.vue';
    import Tarjeta from "@/components/Tarjeta.vue";
    import { useSeriesStore } from "@/stores/series";
    // import type { Serie } from "@/interfaces/Serie"

    const store = useSeriesStore();

    //const series = ref<Serie[]>([]);
    //const cargando = ref<boolean>(false);

    // GET: https://api.tvmaze.com/shows
    //async function consumirSeries() : Promise<void> {
    //    cargando.value = true;
    //    try {
    //        const res = await fetch("https://api.tvmaze.com/shows");
    //        const data = await res.json();
    //        console.log("data", data);
    //        series.value = data;
    //    } catch (e) {
    //        console.log(e);
    //    } finally {
    //        cargando.value = false;
    //    }
    //}

    onMounted(() => {
        //consumirSeries();
    })
</script>