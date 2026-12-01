<template>
  <v-container>
    <h1>Productos</h1>
    <v-select
      v-model="store.categoriaSeleccionada"
      label="Categorías"
      :items="store.categorias"
      variant="outlined"
    ></v-select>

    <div v-if="store.cargando" class="text-center">
      <v-progress-circular indeterminate></v-progress-circular>
      <p>Cargando...</p>
    </div>
    <div v-else>
      <Tarjeta 
        v-for="p in store.productosFiltrados"
        :key="p.id"
        :producto="p">
      </Tarjeta>
    </div>
  </v-container>
</template>

<script lang="ts" setup>
  import { useProductosStore } from "@/stores/productos";
  import { onMounted } from 'vue';
  import Tarjeta from "@/components/Tarjeta.vue";

  const store = useProductosStore();

  onMounted(() => {
    store.obtenerProductos();
  });
</script>
