<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OContenidoLibre from '../components/OContenidoLibre.vue'
import ODescargables from '../components/ODescargables.vue'
import OColapsables from '../components/OColapsables.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Contenidos', path: '/noticias' }, { label: 'Guía de implementación' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1043/1440/300" alt="Contenido" />

  <OContenidoLibre
    :sidebar="{
      titulo: 'En esta sección',
      items: [
        { label: 'Introducción', href: '#', active: true },
        { label: 'Requisitos previos', href: '#' },
        {
          label: 'Instalación',
          href: '#',
          children: [
            { label: 'Con npm', href: '#' },
            { label: 'Con pnpm', href: '#' },
            { label: 'Manual', href: '#' },
          ],
        },
        { label: 'Configuración inicial', href: '#' },
        { label: 'Personalización', href: '#' },
        { label: 'Despliegue', href: '#' },
      ],
    }"
    :html="`
<h1>Guía de implementación</h1>
<p class='lead'>Esta guía cubre todo el proceso de adopción del sistema de bloques, desde la instalación hasta el despliegue en producción. Está pensada para equipos técnicos que quieran integrar el sistema en un proyecto existente o nuevo.</p>

<div style='background:#fef9c3;border-left:4px solid #eab308;border-radius:0.5rem;padding:1.25rem 1.5rem;margin:1.5rem 0;'>
  <p style='font-weight:700;font-size:1rem;color:#713f12;margin:0 0 0.4rem 0;'>Antes de comenzar</p>
  <p style='font-size:0.9rem;color:#854d0e;margin:0;line-height:1.6;'>Asegúrate de tener Node.js 18 o superior y un gestor de paquetes compatible (npm, pnpm o yarn). El sistema requiere Vue 3.4+ y Tailwind v4.</p>
</div>

<h2>Requisitos previos</h2>
<ul>
  <li>Node.js 18 o superior</li>
  <li>Vue 3.4 o superior</li>
  <li>Tailwind CSS v4 con el plugin <code>@tailwindcss/vite</code></li>
  <li>Vite 5 como bundler (recomendado)</li>
</ul>

<h2>Pasos de instalación</h2>
<ol>
  <li>Clona el repositorio base con <code>git clone https://github.com/origami-ui/starter</code>.</li>
  <li>Instala las dependencias con <code>npm install</code>.</li>
  <li>Inicia el servidor de desarrollo con <code>npm run dev</code>.</li>
  <li>Abre <code>http://localhost:4000</code> en tu navegador.</li>
  <li>Edita <code>src/data/demo.js</code> para reemplazar el contenido de ejemplo por el tuyo.</li>
</ol>

<blockquote>El sistema está diseñado para que puedas tener una primera versión funcional con tu propio contenido en menos de dos horas.</blockquote>

<h2>Estructura de archivos</h2>
<table>
  <thead>
    <tr><th>Directorio</th><th>Contenido</th><th>¿Modificar?</th></tr>
  </thead>
  <tbody>
    <tr><td><code>src/components/</code></td><td>Componentes de bloque (O*.vue)</td><td>Opcional</td></tr>
    <tr><td><code>src/pages/</code></td><td>Plantillas de página</td><td>Sí</td></tr>
    <tr><td><code>src/data/</code></td><td>Datos de demostración</td><td>Sí</td></tr>
    <tr><td><code>src/style.css</code></td><td>Tokens de diseño (@theme)</td><td>Sí</td></tr>
    <tr><td><code>public/</code></td><td>Archivos estáticos</td><td>Opcional</td></tr>
  </tbody>
</table>

<h2>Personalización de colores</h2>
<p>Todos los tokens de color están definidos en <code>src/style.css</code> usando la directiva <code>@theme</code> de Tailwind v4. Cambia los valores de <code>--color-indigo-*</code> por los de tu marca y todo el sistema se actualizará automáticamente.</p>
    `"
  />

  <OColapsables
    titulo="Preguntas frecuentes"
    :items="[
      { pregunta: '¿Puedo usar el sistema con Nuxt?', respuesta: 'Sí. Los componentes son Vue 3 estándar y funcionan en cualquier entorno compatible, incluyendo Nuxt 3 con SSR.' },
      { pregunta: '¿Requiere alguna librería de UI?', respuesta: 'No. El sistema solo depende de Vue 3 y Tailwind v4. Sin Vuetify, Quasar, PrimeVue ni similares.' },
      { pregunta: '¿Cómo agrego un nuevo bloque?', respuesta: 'Crea un archivo en src/components/ con el prefijo O, define sus props y agrégalo al switch de páginas correspondiente.' },
      { pregunta: '¿El modo oscuro funciona en producción?', respuesta: 'Sí. La preferencia se guarda en localStorage y se aplica antes del primer render para evitar parpadeo (FOUC).' },
    ]"
  />

  <ODescargables
    titulo="Documentación descargable"
    :items="[
      { titulo: 'Guía de instalación completa', url: '#', tipo: 'PDF', peso: '1.2 MB' },
      { titulo: 'Referencia de componentes', url: '#', tipo: 'PDF', peso: '840 KB' },
      { titulo: 'Tokens de diseño base', url: '#', tipo: 'CSS', peso: '8 KB' },
      { titulo: 'Plantilla de datos demo', url: '#', tipo: 'JS', peso: '12 KB' },
    ]"
  />
</template>
