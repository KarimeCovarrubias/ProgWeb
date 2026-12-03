<!--
Vue: CRUD de productos con Vuetify
-->

<template>
  <v-card variant="outlined">
    <v-card-title>{{ titulo }}</v-card-title>
    <v-card-text>
      <v-form ref="formRef" @submit.prevent="enviar">
        <v-text-field
          v-model="form.title"
          label="Título"
          :rules="[rules.required]"
          variant="outlined"
        />

        <v-textarea
          v-model="form.description"
          label="Descripción"
          :rules="[rules.required]"
          variant="outlined"
          rows="3"
        />

        <v-text-field
          v-model="form.category"
          label="Categoría"
          :rules="[rules.required]"
          variant="outlined"
        />

        <v-text-field
          v-model.number="form.price"
          label="Precio"
          type="number"
          :rules="[rules.required, rules.price]"
          variant="outlined"
        />

        <v-text-field
          v-model.number="form.stock"
          label="Existencia"
          type="number"
          :rules="[rules.required, rules.stock]"
          variant="outlined"
        />

        <v-text-field
          v-model="form.thumbnail"
          label="Imagen"
          :rules="[rules.required]"
          variant="outlined"
        />

        <div class="d-flex justify-end">
          <v-btn class="mr-2" variant="outlined" @click="emit('cancelar')">
            Cancelar
          </v-btn>
          <v-btn color="primary" type="submit" :loading="cargando">
            {{ textoBoton }}
          </v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import type { ProductoFormulario } from "@/interfaces/Productos";

/* Parámetros del componente con sus valores por defecto */
const props = withDefaults(
  defineProps<{
    titulo: string;
    textoBoton?: string;
    cargando?: boolean;
    valores?: ProductoFormulario | null;
  }>(),
  {
    textoBoton: "Guardar",
    cargando: false,
    valores: null,
  }
);

/* Eventos que son enviados al componente padre */
const emit = defineEmits<{
  (e: "enviar", datos: ProductoFormulario): void;
  (e: "cancelar"): void;
}>();

const formRef = ref();

const form = reactive<ProductoFormulario>({
  title: "",
  description: "",
  category: "",
  price: 0,
  stock: 0,
  thumbnail: "",
});

/* Reglas de validación. Cada regla devuelve true o el mensaje de error */
const rules = {
  required: (v: unknown) => (v !== null && v !== undefined && v !== "") || "Dato obligatorio",
  price: (v: number) => v > 0 || "El precio debe ser mayor a 0",
  stock: (v: number) => v >= 0 || "La existencia no puede ser negativa",
};

/* Cuando se reciben valores, el formulario es llenado con ellos. Con immediate se ejecuta desde el inicio */
watch(
  () => props.valores,
  (valores) => {
    if (valores) {
      form.title = valores.title;
      form.description = valores.description;
      form.category = valores.category;
      form.price = valores.price;
      form.stock = valores.stock;
      form.thumbnail = valores.thumbnail;
    }
  },
  { immediate: true }
);

/* El formulario es validado antes de enviar los datos */
async function enviar() {
  const { valid } = await formRef.value.validate();
  if (!valid) return;
  emit("enviar", { ...form });
}
</script>
