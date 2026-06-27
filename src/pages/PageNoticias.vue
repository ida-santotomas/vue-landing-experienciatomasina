<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import ODestacados from '../components/ODestacados.vue'
import OListaArticulos from '../components/OListaArticulos.vue'
import OEventos from '../components/OEventos.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Contenidos', path: '/noticias' }, { label: 'Noticias' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1060/1440/300" alt="Noticias y novedades" />

  <ODestacados
    titulo="Últimas noticias"
    :items="[
      { titulo: 'Origami UI 2.0 ya está disponible', resumen: 'La nueva versión incluye soporte para Tailwind v4, modo oscuro mejorado y 6 nuevos componentes de bloque listos para producción.', imagen: 'https://picsum.photos/id/1015/480/280', url: '#', fecha: '2026-06-18' },
      { titulo: 'Workshop de diseño de sistemas — julio 2026', resumen: 'Tres días de formación intensiva para equipos que quieran adoptar sistemas de diseño basados en bloques componibles.', imagen: 'https://picsum.photos/id/1025/480/280', url: '#', fecha: '2026-06-10' },
      { titulo: 'Nuevos casos de uso publicados en la documentación', resumen: 'Incorporamos seis nuevos casos de uso con código fuente completo, incluyendo portadas de sección, landing pages y páginas de equipo.', imagen: 'https://picsum.photos/id/1035/480/280', url: '#', fecha: '2026-05-28' },
    ]"
  />

  <OListaArticulos
    titulo="Todas las publicaciones"
    :grupos="[
      {
        variante: 'horizontal',
        items: [
          { imagen: 'https://picsum.photos/id/1005/480/300', titulo: 'Cómo estructurar un sistema de bloques para producción', resumen: 'Patrones, convenciones y decisiones de arquitectura que hacen que un sistema de bloques sea mantenible a largo plazo.', url: '#' },
          { imagen: 'https://picsum.photos/id/1010/480/300', titulo: 'Dark mode sin dolor: implementación con Tailwind v4', resumen: 'Guía paso a paso para implementar modo oscuro con la nueva directiva @custom-variant de Tailwind v4 y class-based toggle.', url: '#' },
          { imagen: 'https://picsum.photos/id/1018/480/300', titulo: 'Accesibilidad en componentes Vue 3: checklist práctico', resumen: 'Los aspectos de accesibilidad más olvidados en componentes Vue y cómo resolverlos sin complicar el código.', url: '#' },
        ],
      },
      {
        variante: 'vertical',
        items: [
          { imagen: 'https://picsum.photos/id/1040/480/320', titulo: 'Carousel nativo sin librerías', resumen: 'Implementación de carrusel accesible usando solo Vue 3 y CSS transitions.', url: '#' },
          { imagen: 'https://picsum.photos/id/1047/480/320', titulo: 'Tokens de diseño con @theme', resumen: 'Cómo definir y gestionar tokens de color y tipografía en Tailwind v4.', url: '#' },
          { imagen: 'https://picsum.photos/id/1055/480/320', titulo: 'Animaciones con IntersectionObserver', resumen: 'Contadores, fade-in y efectos de entrada sin librerías de animación externas.', url: '#' },
        ],
      },
    ]"
  />

  <OEventos
    titulo="Próximos eventos"
    :ver-mas="{ texto: 'Ver calendario completo', url: '#' }"
    :items="[
      { fechaInicio: '2026-07-07', fechaFin: '2026-07-09', titulo: 'Workshop de diseño de sistemas', url: '#', hora: '10:00 hrs', lugar: 'Online' },
      { fechaInicio: '2026-07-14', titulo: 'Webinar: Vue 3 + Tailwind v4', url: '#', hora: '18:00 hrs', lugar: 'Zoom' },
      { fechaInicio: '2026-07-28', titulo: 'Meetup frontend Chile', url: '#', hora: '19:30 hrs', lugar: 'Santiago' },
    ]"
  />
</template>
