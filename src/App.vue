<script setup>
import OLayout from './components/OLayout.vue'
import PageHome from './pages/PageHome.vue'
import PageSeccion from './pages/PageSeccion.vue'
import PageLanding from './pages/PageLanding.vue'
import PageNoticias from './pages/PageNoticias.vue'
import PageContenido from './pages/PageContenido.vue'
import PageArticulo from './pages/PageArticulo.vue'
import PageEquipo from './pages/PageEquipo.vue'
import PagePortadilla from './pages/PagePortadilla.vue'
import PageContacto from './pages/PageContacto.vue'
import PageProcesos from './pages/PageProcesos.vue'
import { useRoute } from './composables/useRoute.js'

const { current } = useRoute()
</script>

<template>
  <OLayout>
    <PageHome v-if="current === 'home'" />
    <PageSeccion v-else-if="current === 'seccion'" />
    <PageLanding v-else-if="current === 'landing'" />
    <PageNoticias v-else-if="current === 'noticias'" />
    <PageContenido v-else-if="current === 'contenido'" />
    <PageArticulo v-else-if="current === 'articulo'" />
    <PageEquipo v-else-if="current === 'equipo'" />
    <PagePortadilla v-else-if="current === 'portadilla'" />
    <PageContacto v-else-if="current === 'contacto'" />
    <PageProcesos v-else-if="current === 'procesos'" />
    <PageHome v-else />
  </OLayout>
</template>
