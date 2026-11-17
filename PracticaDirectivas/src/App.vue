<template>
  <!-- COVARRUBIAS OSUNA DAIRU KARIME -->

  <div class="formulario">
    <h1>Registrar un libro</h1>

    <form @submit.prevent="agregarLibro">
      <div class="divTitulo">
        <label for="titulo"><strong> Título: </strong> </label>
        <input type="text" id="titulo" placeholder="Título" v-model="libro.titulo"/>
      </div>

      <div class="divPrecio">
        <label for="precio"><strong> Precio: </strong> </label>
        <input type="number" id="precio" placeholder="Precio" v-model="libro.precio"/>
      </div>

      <div class="divCantidad">
        <label for="cantidad"><strong> Cantidad disponible: </strong></label>
        <input type="number" id="cantidad" placeholder="Cantidad" v-model="libro.cantidadDisponible"/>
      </div>

      <div class="divEstado">
        <label><strong>Seleccione el estado: </strong><br/> </label>
        <input type="radio" id="estadoNuevo" value="NUEVO" v-model="libro.estado"/>
        <label class="lblEstado" for="estadoNuevo">NUEVO</label>
        <input type="radio" id="estadoUsado" value="USADO" v-model="libro.estado"/>
        <label class="lblEstado" for="estadoUsado">USADO</label>
      </div>

      <button class="registrar" type="submit">Registrar libro</button>
    </form>
  </div>

  <section class="listado">
    <h2>Libros registrados</h2>
    <p v-if="libros.length === 0">Aún no hay libros registrados.</p>

    <div class="libro" v-for="index in libros" :key="index.id">
      <p class="titulo">{{ index.titulo }}</p>
      <p class="estadoLibro" :class="{ status: index.estado === 'NUEVO' }">{{ index.estado }}</p>

      <i>{{ index.cantidadDisponible }} disponible(s)</i>
      <strong class="precio">${{ index.precio }}</strong>

      <strong class="promo" v-if="index.cantidadDisponible < 5">
        20% DESCUENTO: ${{ (index.precio * 0.8) }}
      </strong>
      <button class="disminuir" type="button" @click="disminuir(index)">Disminuir</button>
    </div>
  </section>

  <section class="listado">
    <h2>Libros nuevos registrados</h2>
    <p v-if="librosNuevos.length === 0">Aún no hay libros nuevos registrados.</p>

    <div class="libro" v-for="index in librosNuevos" :key="index.id">
      <p class="titulo">{{ index.titulo }}</p>
      <p class="estadoLibro" :class="{ status: index.estado === 'NUEVO' }">{{ index.estado }}</p>

      <i>{{ index.cantidadDisponible }} disponible(s)</i>
      <strong class="precio">${{ index.precio }}</strong>

      <strong class="promo" v-if="index.cantidadDisponible < 5">
        20% DESCUENTO: ${{ (index.precio * 0.8) }}
      </strong>
      <button class="disminuir" type="button" @click="disminuir(index)">Disminuir</button>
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

  function disminuir(index: Libro) {
    if (index.cantidadDisponible > 0) {
      index.cantidadDisponible--;
    }
  }

  const librosNuevos = computed(() =>{
    return libros.value.filter((index) => index.estado === "NUEVO");
  });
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

  .registrar {
    border: none;
    background-color: rgba(4, 186, 199, 0.767);
    border-radius: 6px;
    color: black;
    padding: 7px 10px;
    cursor: pointer;
    font-weight: bold;
  }
  .registrar:hover {
    background-color: lightseagreen;
  }

  .divTitulo, .divPrecio, .divCantidad, .divEstado {
    margin: 0;
    padding: 10px;
  }

  .divEstado label {
    padding-bottom: 10px;
  }

  .lblEstado {
    padding: 10px;
  }

  .estado {
    padding: 10px;
  }

  .listado {
    padding: 10px;
  }

  .listado h2 {
    padding-bottom: 15px;
  }

  .libro {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 12px 20px;
    align-items: center;
    max-width: 350px;
    border: 1px solid darkblue;
    border-radius: 12px;
    padding: 15px;
    margin-bottom: 10px;
  }

  .estadoLibro, .precio {
    justify-self: end;
    font-weight: bold;
  }

  .promo {
    font-size: 14px;
  }

  .disminuir {
    grid-column: 2;
    justify-self: end;
  }

  .status {
    color: green;
  }

  .disminuir {
    border: none;
    border-radius: 6px;
    background-color: dodgerblue;
    color: white;
    padding: 7px 10px;
    cursor: pointer;
    font-weight: bold;
  }
  .disminuir:hover {
    background-color:rgb(0, 111, 202);
  }
</style>