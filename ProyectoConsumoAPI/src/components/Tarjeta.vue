<template>
  <article class="tarjeta" :class="`tarjeta--${variante}`">
    <img
      class="tarjeta__foto"
      :src="usuario.picture.large"
      :alt="`Fotografía de ${nombreCompleto}`"
      loading="lazy"
    />

    <div class="tarjeta__contenido">
      <h2 class="tarjeta__nombre">{{ nombreCompleto }}</h2>

      <ul class="tarjeta__datos">
        <li><span class="tarjeta__etiqueta">Edad:</span> {{ usuario.dob.age }}</li>
        <li><span class="tarjeta__etiqueta">Correo:</span> {{ usuario.email }}</li>
        <li>
          <span class="tarjeta__etiqueta">Ubicación:</span>
          {{ usuario.location.city }}, {{ usuario.location.country }}
        </li>
        <li><span class="tarjeta__etiqueta">Teléfono:</span> {{ usuario.phone }}</li>
      </ul>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Usuario } from '@/interfaces/Usuario'

const props = withDefaults(
  defineProps<{
    usuario: Usuario
    variante?: 'perfil' | 'lista'
  }>(),
  {
    variante: 'lista',
  },
)

const nombreCompleto = computed(() => `${props.usuario.name.first} ${props.usuario.name.last}`)
</script>

<style scoped>
.tarjeta {
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #d8d8d8;
  border-radius: 4px;
}

.tarjeta__foto {
  object-fit: cover;
  background: #eef2f4;
}

.tarjeta__nombre {
  margin: 0;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.tarjeta__datos {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.tarjeta__etiqueta {
  font-weight: 700;
}

/* Variante para la vista de usuario aleatorio: tarjeta vertical y centrada */
.tarjeta--perfil {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 2rem 2rem 1.8rem;
  text-align: center;
}

.tarjeta--perfil .tarjeta__foto {
  width: 145px;
  height: 145px;
  border-radius: 50%;
}

.tarjeta--perfil .tarjeta__nombre {
  font-size: 1.4rem;
}

.tarjeta--perfil .tarjeta__datos {
  align-items: center;
  font-size: 0.95rem;
}

/* Variante para la vista de listado: tarjeta horizontal */
.tarjeta--lista {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  padding: 1.5rem;
  background: #e9f4f9;
  border-color: #cfe3ee;
}

.tarjeta--lista .tarjeta__foto {
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  border-radius: 0;
}

.tarjeta--lista .tarjeta__nombre {
  margin-bottom: 0.55rem;
  font-size: 1.3rem;
  color: #2f8fc4;
}

.tarjeta--lista .tarjeta__datos {
  font-size: 0.92rem;
}

@media (max-width: 520px) {
  .tarjeta--perfil {
    padding: 1.6rem 1.2rem;
  }

  .tarjeta--perfil .tarjeta__foto {
    width: 120px;
    height: 120px;
  }

  .tarjeta--lista {
    gap: 1rem;
    padding: 1.1rem;
  }

  .tarjeta--lista .tarjeta__foto {
    width: 76px;
    height: 76px;
  }

  .tarjeta--lista .tarjeta__nombre {
    font-size: 1.15rem;
  }

  .tarjeta--lista .tarjeta__datos {
    font-size: 0.85rem;
  }
}
</style>
