<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OContenidoLibre from '../components/OContenidoLibre.vue'
import ODestacados from '../components/ODestacados.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Contenidos', path: '/noticias' }, { label: 'Artículos', path: '/noticias' }, { label: 'Cómo rediseñamos un sistema de contenidos' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1076/1440/300" alt="Artículo" />

  <OContenidoLibre
    :sidebar="{
      titulo: 'En este artículo',
      items: [
        { label: 'Contexto y motivación', href: '#', active: true },
        { label: 'El problema real', href: '#' },
        { label: 'Nuestra aproximación', href: '#', children: [
          { label: 'Fase de diagnóstico', href: '#' },
          { label: 'Diseño de solución', href: '#' },
          { label: 'Implementación', href: '#' },
        ]},
        { label: 'Resultados obtenidos', href: '#' },
        { label: 'Lecciones aprendidas', href: '#' },
        { label: 'Referencias', href: '#' },
      ],
    }"
    :html="`
<h1>Cómo rediseñamos un sistema de contenidos para 40 organizaciones</h1>
<p class='lead'>Cuando empezamos este proyecto, teníamos 40 organizaciones con necesidades distintas, presupuestos ajustados y una sola plataforma que debía servirlas a todas. Este es el relato de cómo lo resolvimos.</p>

<div style='background:#fef9c3;border-left:4px solid #eab308;border-radius:0.5rem;padding:1.25rem 1.5rem;margin:1.5rem 0;'>
  <p style='font-weight:700;font-size:1rem;color:#713f12;margin:0 0 0.4rem 0;'>Nota del autor</p>
  <p style='font-size:0.9rem;color:#854d0e;margin:0;line-height:1.6;'>Este artículo describe un caso de uso real con algunos detalles modificados para proteger la confidencialidad de los clientes involucrados.</p>
</div>

<h2>Contexto y motivación</h2>
<p>Durante 2024 recibimos el encargo de unificar la presencia digital de 40 organizaciones que compartían un paraguas institucional pero operaban de manera completamente autónoma. Cada una tenía su propio sistema de gestión, su propia estructura de contenidos y, en muchos casos, su propio equipo técnico.</p>
<p>El desafío no era solo tecnológico. Era organizacional, político y de diseño al mismo tiempo.</p>

<blockquote>Un sistema que nadie adopta no es un sistema, es documentación abandonada. Nuestro objetivo era construir algo que los equipos quisieran usar.</blockquote>

<h2>El problema real</h2>
<ul>
  <li>40 sistemas de gestión distintos, muchos sin mantenimiento activo</li>
  <li>Equipos técnicos con capacidades muy disímiles</li>
  <li>Presupuestos individuales insuficientes para una migración completa</li>
  <li>Necesidad de identidad visual diferenciada por organización</li>
</ul>

<h2>Nuestra aproximación</h2>
<p>Optamos por un sistema de bloques componibles con tres capas de personalización: tokens de color, datos de contenido y estructura de página. Cada organización puede personalizar las tres sin tocar el código base.</p>

<table>
  <thead>
    <tr><th>Capa</th><th>Qué controla</th><th>Quién la modifica</th></tr>
  </thead>
  <tbody>
    <tr><td>Tokens</td><td>Colores, tipografía, espaciado</td><td>Equipo técnico</td></tr>
    <tr><td>Datos</td><td>Textos, imágenes, links</td><td>Equipo editorial</td></tr>
    <tr><td>Estructura</td><td>Qué bloques aparecen y en qué orden</td><td>Product manager</td></tr>
  </tbody>
</table>

<h2>Resultados obtenidos</h2>
<ol>
  <li>38 de 40 organizaciones migraron en menos de 3 meses.</li>
  <li>El tiempo de actualización de contenidos bajó de 2 días a 20 minutos promedio.</li>
  <li>Los costos de mantenimiento se redujeron en un 60% al centralizar el sistema base.</li>
  <li>La satisfacción de los equipos editoriales subió de 3.2 a 4.7 sobre 5.</li>
  <li>Cero incidentes de seguridad en el primer año de operación unificada.</li>
</ol>
    `"
  />

  <ODestacados
    titulo="Artículos relacionados"
    :items="[
      { titulo: 'Tokens de diseño: guía práctica para equipos pequeños', resumen: 'Cómo implementar un sistema de tokens que escale sin convertirse en una carga para el equipo.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=Tokens', url: '#', fecha: '2026-05-14' },
      { titulo: 'Gestión de contenidos sin CMS: ventajas y limitaciones', resumen: 'Cuándo tiene sentido prescindir de un CMS y manejar el contenido directamente en datos estructurados.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=CMS', url: '#', fecha: '2026-04-30' },
      { titulo: 'Migraciones sin dolor: estrategias para mover 40 sitios a la vez', resumen: 'Las decisiones clave que nos permitieron ejecutar una migración masiva sin interrumpir la operación de ninguna organización.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=Migración', url: '#', fecha: '2026-04-12' },
    ]"
  />
</template>
