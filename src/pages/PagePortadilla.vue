<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OTarjetones from '../components/OTarjetones.vue'
import OListaArticulos from '../components/OListaArticulos.vue'
import OGaleria from '../components/OGaleria.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Innovación', path: '/innovacion' }, { label: 'Laboratorio' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1018/1440/300" alt="Innovación" />

  <OTarjetones
    titulo="Líneas de trabajo"
    :items="[
      { imagen: 'https://picsum.photos/id/1033/800/520', titulo: 'Laboratorio de innovación', descripcion: 'Espacio de experimentación donde probamos tecnologías emergentes y metodologías ágiles antes de incorporarlas a los proyectos de clientes.', links: [{ texto: 'Proyectos activos', url: '#' }, { texto: 'Tecnologías exploradas', url: '#' }, { texto: 'Resultados publicados', url: '#' }] },
      { imagen: 'https://picsum.photos/id/1039/800/520', titulo: 'Incubadora de productos', descripcion: 'Acompañamos a equipos internos y externos en el desarrollo de nuevos productos digitales, desde la idea hasta el lanzamiento.', links: [{ texto: 'Postular proyecto', url: '#' }, { texto: 'Criterios de selección', url: '#' }, { texto: 'Productos lanzados', url: '#' }] },
      { variante: 'horizontal-derecha', imagen: 'https://picsum.photos/id/1047/1200/600', titulo: 'Investigación aplicada', descripcion: 'Desarrollamos investigación en usabilidad, accesibilidad y arquitectura de información para generar conocimiento transferible a proyectos reales.', links: [{ texto: 'Publicaciones', url: '#' }, { texto: 'Metodologías', url: '#' }] },
      { variante: 'horizontal-izquierda', imagen: 'https://picsum.photos/id/1055/1200/600', titulo: 'Alianzas estratégicas', descripcion: 'Colaboramos con universidades, empresas tecnológicas y organismos públicos para ampliar el alcance de nuestros proyectos de innovación.', links: [{ texto: 'Ver alianzas', url: '#' }, { texto: 'Proponer colaboración', url: '#' }] },
    ]"
  />

  <OGaleria
    :items="[
      { imagen: 'https://picsum.photos/id/1018/1200/675', descripcion: 'Sesión de prototipado rápido en el laboratorio de innovación, explorando nuevas interfaces conversacionales.' },
      { imagen: 'https://picsum.photos/id/1060/1200/675', descripcion: 'Taller de co-diseño con equipos de tres organizaciones distintas para desarrollar un sistema de indicadores compartido.' },
      { imagen: 'https://picsum.photos/id/1035/1200/675', descripcion: 'Demo day del primer semestre: presentación de los cinco proyectos de la incubadora ante panel de expertos y clientes.' },
      { imagen: 'https://picsum.photos/id/1015/1200/675', descripcion: 'Retiro de equipo de innovación para definir la hoja de ruta del segundo semestre en un entorno fuera de la oficina.' },
    ]"
  />

  <OListaArticulos
    titulo="Publicaciones recientes"
    :grupos="[
      {
        variante: 'horizontal-invertido',
        items: [
          { imagen: 'https://picsum.photos/id/1062/480/300', titulo: 'Cinco tendencias en diseño de sistemas para 2026', resumen: 'Desde tokens semánticos hasta componentes generativos, estas son las tendencias que están definiendo la próxima generación de design systems.', url: '#' },
          { imagen: 'https://picsum.photos/id/1069/480/300', titulo: 'Qué aprendimos construyendo un sistema de bloques para 40 organizaciones', resumen: 'Decisiones de arquitectura, patrones que fallaron y los que funcionaron mejor de lo esperado al escalar el sistema a múltiples contextos.', url: '#' },
          { imagen: 'https://picsum.photos/id/1072/480/300', titulo: 'Accesibilidad como estándar, no como opcional', resumen: 'Por qué incorporar accesibilidad desde el primer componente es más barato y efectivo que añadirla al final del desarrollo.', url: '#' },
        ],
      },
    ]"
  />
</template>
