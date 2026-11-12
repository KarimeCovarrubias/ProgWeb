<!--DIRECTIVAS-->


<template>
  <div class="contenedor">
    <label for="numero">Número</label>
    <input v-model.number="numero" type="number" id="numero" placeholder="Número">
    {{ numero }} <br>
    <button @click="handleAgregar">Agregar</button>

    <h3>Lista de números</h3>

    <ul>
      <li v-for="(n, index) in arregloNumeros" :key="index">
        {{ n }}
      </li>
    </ul>

    <hr>
    <!-- .prevent evita que la pagina se recargue al enviar el formulario -->
    <form @submit.prevent="handleAgregarProducto">
      <label for="producto">Producto</label>
      <input v-model="producto.nombre" type="text" id="producto" placeholder="Producto">
      <label for="descripcion">Descripcion</label>
      <input v-model="producto.descripcion" type="text" id="descripcion" placeholder="Descripcion">
      <button type="submit">Guardar</button>
    </form>

    <h3>Lista de productos</h3>

    <p v-if="arregloProductos.length === 0">Aún no hay productos</p>

    <div v-else>
      <div v-for="(p, index) in arregloProductos" :key="index" class="tarjeta">
        <strong>{{ p.nombre }}</strong>
        <div>{{ p.descripcion }}</div>
        <div>Existencia: {{ p.existencia }}</div>
      </div>
    </div>

    <h3>Productos sin existencia</h3>
    <ul>
      <li v-for="nombre in productosSinExistencia" :key="nombre">
        {{ nombre }}
      </li>
    </ul>

  </div>
</template>


<script setup lang="ts">/*para indicar que se va usar typescript */
import { ref, computed } from "vue";

const numero = ref<number>(0);
const arregloNumeros = ref<number[]>([]);


const handleAgregar = () => {
  arregloNumeros.value.push(
    numero.value
  );

  numero.value = 0; // Para limpiar lo que el usuario escribió
}


interface Producto {
  nombre: string;
  descripcion: string;
  existencia: number;
}

// Lo que el usuario escribe en el formulario
const producto = ref({
  nombre: "",
  descripcion: ""
});

const arregloProductos = ref<Producto[]>([]);

const handleAgregarProducto = () => {
  // Si el nombre esta vacio, no se agrega nada
  if (producto.value.nombre.trim() === "") {
    alert("Escribe el nombre del producto");
    return;
  }

  arregloProductos.value.push({
    nombre: producto.value.nombre,
    descripcion: producto.value.descripcion,
    existencia: 0
  });
  producto.value = {
    nombre: "",
    descripcion: ""
  }
}

// filter: se queda con los productos que tienen existencia 0
// map: de esos productos, solo toma el nombre
const productosSinExistencia = computed<string[]>(() => {
  return arregloProductos.value.filter(x => !x.existencia)
    .map(x => x.nombre);
});

</script>

<style scoped>
.contenedor {
  max-width: 400px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
  border: 1px solid #ddd;
  border-radius: 10px;
}

label {
  display: block;
  margin-top: 12px;
  margin-bottom: 6px;
  font-weight: bold;
}

/* Todos los campos del mismo ancho, uno debajo del otro */
input {
  display: block;
  width: 100%;
  box-sizing: border-box; /* para que el padding no lo haga más ancho */
  padding: 8px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-bottom: 4px;
}

/* El formulario acomoda sus elementos en columna */
form {
  display: flex;
  flex-direction: column;
}

hr {
  margin: 24px 0;
  border: none;
  border-top: 1px solid #ddd;
}

button {
  display: block;
  width: 100%;
  margin-top: 12px;
  padding: 10px 16px;
  font-size: 16px;
  color: white;
  background-color: #42b883;
  /* verde de Vue */
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #369870;
}

h3 {
  margin-top: 24px;
  margin-bottom: 8px;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  list-style: none;
}

.tarjeta {
  padding: 10px 12px;
  margin-bottom: 8px;
  background-color: #eef7f2;
  border-left: 4px solid #42b883;
  border-radius: 6px;
}

li {
  padding: 6px 12px;
  background-color: #eef7f2;
  border: 1px solid #42b883;
  border-radius: 20px;
}
</style>