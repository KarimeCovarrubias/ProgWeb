<template>
    <div class="tarjeta">
        <img :src="serie.image.medium" :alt="serie.name">
        <div>
            <h2>{{ serie.name }}</h2>
            <span>{{ serie.status }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
    import type {Serie} from "@/interfaces/Serie"
    defineProps<{
        serie: Serie
    }>();
</script>

<style>
    .tarjeta {
        display: flex;
        gap: 10px;
        border: 1px solid grey;
        border-radius: 8px;
        padding: 10px;
    }

    .tarjeta img {
        width: 150px;
    }
</style>