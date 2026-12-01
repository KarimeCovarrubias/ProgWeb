<template>
    <v-card variant="outlined" class="text-center mb-4 d-flex">
        <v-image :src="producto.thumbnail" :alt="producto.title" width="180"/>
        <v-card-title>{{ producto.title }}</v-card-title>
        <v-card-subtitle>{{ producto.category }}</v-card-subtitle>
        <v-card-text>
            <p>{{ producto.description }}</p>
            <p><b>Precio:</b> ${{ producto.price }}</p>
            <p><b>Existencia:</b> {{ producto.stock }}</p>
        </v-card-text>
    </v-card>
</template>

<script setup lang="ts">
    import type { Producto } from "@/interfaces/Productos";
    defineProps<{
        producto: Producto;
    }>();
</script>