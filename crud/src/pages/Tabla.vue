<template>
    <v-container>
        <div class="d-flex align-center justify-space-between mb-6">
            <h1>Administrador de productos</h1>
            <v-btn to="gestor/agregar" color="blue">Agregar productos</v-btn>
        </div>

        <!--Cargando-->
        <div v-if="store.cargando && store.productos.length === 0"
        class="text-center"
        >
            <v-progess-circular indeterminate />
            <p>Cargando...</p>
        </div>
        <!--Tabla-->
        <v-table v-else>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Existencia</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="p  in store.productos" :key="p.id">
                    <td>{{ p.id }}</td>
                    <td>{{ p.title }}</td>
                    <td>{{ p.category }}</td>
                    <td>{{ p.price }}</td>
                    <td>{{ p.stock }}</td>
                    <td>
                        <v-btn size="small" variant="tonal" class="mr-2" @click="clicklEditarProducto(p.id)">
                            Editar
                        </v-btn>
                    </td>
                    <td>
                        <v-btn size="small" variant="tonal" class="mr-2" @click="clicklEliminarProducto(p.id)">
                            Elminar
                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>
    </v-container>
</template>

<script lang="ts" setup>
    import { useProductosStore } from "@/stores/productos";
    import { onMounted } from "vue";
    import { useRouter } from "vue-router";

    // Instancia del store
    const store = useProductosStore();
    // Instancia del router
    const router = useRouter();

    function clicklEditarProducto(id: number) {
        router.push(`/gestor/${id}/editar`);
    }

    function clicklEliminarProducto(id: number) {
        alert("Eliminar producto");
    }

    onMounted(() => {
        store.obtenerProductos();
    });
</script>