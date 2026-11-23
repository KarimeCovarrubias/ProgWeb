<template>
  <header class="navegacion">
    <nav class="navegacion__contenido" aria-label="Navegación principal">
      <RouterLink to="/" class="navegacion__enlace">Usuario aleatorio</RouterLink>
      <span class="navegacion__separador" aria-hidden="true"></span>
      <RouterLink to="/listado" class="navegacion__enlace">Listado de usuarios</RouterLink>
    </nav>
  </header>

  <main class="contenido">
    <RouterView />
  </main>
</template>

<script setup lang="ts"></script>

<style scoped>
.navegacion {
  background: #fff;
  border-bottom: 1px solid #e3e3e3;
}

.navegacion__contenido {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.05rem 1rem;
}

.navegacion__enlace {
  font-size: 1rem;
  font-weight: 700;
  color: #1c1c1c;
  text-decoration: none;
  transition: color 0.15s ease;
}

.navegacion__enlace:hover {
  color: #2f8fc4;
}

.navegacion__enlace.router-link-active {
  color: #2f8fc4;
}

.navegacion__enlace:focus-visible {
  outline: 2px solid #2f8fc4;
  outline-offset: 3px;
  border-radius: 2px;
}

.navegacion__separador {
  width: 1px;
  height: 18px;
  background: #1c1c1c;
}

.contenido {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2.4rem 1rem 4rem;
}
</style>
