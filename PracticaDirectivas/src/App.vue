<template>
  <div class="formulario">
    <h1>Registrar un libro</h1>

    <form @submit.prevent="agregarLibro">
      <div class="divTitulo">
        <label for="titulo">Título: </label>
        <input type="text" id="titulo" placeholder="Título" v-model="libro.titulo"/>
      </div>

      <div class="divPrecio">
        <label for="precio">Precio: </label>
        <input type="number" id="precio" placeholder="Precio" v-model="libro.precio"/>
      </div>

      <div class="divCantidad">
        <label for="cantidad">Cantidad disponible: </label>
        <input type="number" id="cantidad" placeholder="Cantidad" v-model="libro.cantidadDisponible"/>
      </div>

      <div class="divEstado">
        <label>Seleccione el estado: <br /></label>
        <input type="radio" id="estadoNuevo" value="NUEVO" v-model="libro.estado"/>
        <label for="estadoNuevo">NUEVO</label>
        <input type="radio" id="estadoUsado" value="USADO" v-model="libro.estado"/>
        <label for="estadoUsado">USADO</label>
      </div>

      <button type="submit">Registrar libro</button>
    </form>
  </div>

  <section class="listado">
    <h2>Libros registrados</h2>
    <p>Aún no hay libros registrados.</p>

    <div class="libro">
      <p>
        <strong></strong>
        <span> </span>
      </p>
      <p>
         disponible(s)
      </p>
      <p>
        20% DESCUENTO:
      </p>
      <button type="button">Disminuir</button>
    </div>
  </section>

  <section class="listado">
    <h2>Libros nuevos</h2>
    <p>No hay libros nuevos.</p>

    <div class="libro">
      <p>
        <strong></strong>
        <span class="nuevo"></span>
      </p>
      <p>
      </p>
      <p>
        20% DESCUENTO:
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { ref, computed } from "vue";

  interface Libro {
    id: number;
    titulo: string;
    precio: number;
    cantidadDisponible: number;
    estado: "NUEVO" | "USADO";
  }

  const libro = ref<Libro>({
    id: 1,
    titulo: "",
    precio: 0,
    cantidadDisponible: 0,
    estado: "NUEVO"
  });

  const libros = ref<Libro[]>([]);
  let idSig = 1;

  function agregarLibro() {
    libros.value.push({
      id: idSig,
      titulo: libro.value.titulo,
      precio: libro.value.precio,
      cantidadDisponible: libro.value.cantidadDisponible,
      estado: libro.value.estado
    });
    idSig++;

    libro.value = {
      id: 0,
      titulo: "",
      precio: 0,
      cantidadDisponible: 0,
      estado: "NUEVO"
    }
  }
</script>

<style scoped>
  * {
    margin: 0;
    font-family: "Trebuchet MS";
  }
  .formulario {
    border: 5px solid teal;
    background-color: powderblue;
    padding: 10px;
    border-radius: 10px;
  }

  .divTitulo, .divPrecio, .divCantidad, .divEstado {
    margin: 0;
    padding: 10px;
  }

  .listado {
    padding: 10px;
  }

  .libro {
    border: 1px solid #888;
    border-radius: 6px;
    padding: 10px;
    margin-bottom: 10px;
  }

  .nuevo {
    color: green;
  }

  .descuento {
    color: red;
  }
</style>