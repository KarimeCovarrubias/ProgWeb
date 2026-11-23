<template>
  <nav>
    <RouterLink to="/">Usuario aleatorio</RouterLink>
    <span>|</span>
    <RouterLink to="/listado">Listado de usuarios</RouterLink>
  </nav>

  <RouterView />
</template>

<script setup lang="ts">
  import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
  body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
  }
</style>

<style scoped>
  nav {
    display: flex;
    justify-content: center;
    gap: 20px;
    padding: 15px;
    margin-bottom: 20px;
  }

  nav a {
    color: black;
    text-decoration: none;
    font-size: 18px;
    font-weight: bold;
  }

  nav a.router-link-exact-active {
    color: #4a9fc0;
  }
</style>