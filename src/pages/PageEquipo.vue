<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OPersonas from '../components/OPersonas.vue'
import OCifras from '../components/OCifras.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Organización', path: '/quienes-somos' }, { label: 'Equipo' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1005/1440/300" alt="Nuestro equipo" />

  <OCifras
    titulo="El equipo en números"
    bajada="Un equipo diverso, distribuido y comprometido con la excelencia en cada proyecto."
    :items="[
      { numero: 28, etiqueta: 'personas en el equipo' },
      { numero: 7, etiqueta: 'disciplinas distintas' },
      { numero: 6, etiqueta: 'países representados' },
      { numero: 4, etiqueta: 'años promedio en la empresa' },
    ]"
  />

  <OPersonas
    titulo="Conoce al equipo"
    :items="[
      {
        variante: 'big',
        label: 'Dirección',
        personas: [
          { nombre: 'Valentina Mora', cargo: 'Directora General', area: 'Liderazgo ejecutivo', bio: 'Más de 15 años liderando organizaciones digitales. Especialista en transformación cultural y estrategia de producto a escala.', imagen: 'https://picsum.photos/id/1005/220/260', email: 'v.mora@origami.dev', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Rodrigo Salinas', cargo: 'Director de Tecnología', area: 'Ingeniería y arquitectura', bio: 'Arquitecto de software especializado en sistemas distribuidos y DevOps. Co-fundador del proyecto Origami UI.', imagen: 'https://picsum.photos/id/1012/220/260', email: 'r.salinas@origami.dev', linkedin: '#', url: '#' },
          { nombre: 'Constanza Ibáñez', cargo: 'Directora de Diseño', area: 'Experiencia y marca', bio: 'Diseñadora de sistemas con foco en accesibilidad y coherencia visual. Dirige el área de design systems y UX research.', imagen: 'https://picsum.photos/id/1027/220/260', email: 'c.ibanez@origami.dev', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Marco Leal', cargo: 'Director Comercial', area: 'Ventas y partnerships', bio: 'Experto en desarrollo de negocios tecnológicos en mercados latinoamericanos. Lidera alianzas y crecimiento de clientes.', imagen: 'https://picsum.photos/id/1062/220/260', email: 'm.leal@origami.dev', linkedin: '#', url: '#' },
        ],
      },
      {
        variante: 'medium',
        label: 'Equipo de producto',
        personas: [
          { nombre: 'Camila Reyes', cargo: 'UX Designer', bio: 'Diseño centrado en las personas, sistemas de diseño y accesibilidad digital.', imagen: 'https://picsum.photos/id/1011/300/360', email: 'c.reyes@origami.dev', linkedin: '#', url: '#' },
          { nombre: 'Felipe Araya', cargo: 'Frontend Developer', bio: 'Vue 3, Tailwind y rendimiento web. Apasionado por la DX y los componentes bien hechos.', imagen: 'https://picsum.photos/id/1025/300/360', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Daniela Vega', cargo: 'Product Manager', bio: 'Estrategia de producto, roadmaps y alineación entre negocio y tecnología.', imagen: 'https://picsum.photos/id/1031/300/360', email: 'd.vega@origami.dev', url: '#' },
          { nombre: 'Matías León', cargo: 'Backend Developer', bio: 'APIs REST, bases de datos y arquitectura de microservicios en producción.', imagen: 'https://picsum.photos/id/1074/300/360', linkedin: '#', url: '#' },
        ],
      },
      {
        variante: 'mini',
        label: 'Colaboradores y especialistas',
        personas: [
          { nombre: 'Ana Jiménez', cargo: 'QA Engineer', imagen: 'https://picsum.photos/id/1031/80/80', url: '#' },
          { nombre: 'Bruno Castro', cargo: 'DevOps', imagen: 'https://picsum.photos/id/1062/80/80', url: '#' },
          { nombre: 'Isadora Pino', cargo: 'Copywriter', imagen: 'https://picsum.photos/id/1041/80/80', url: '#' },
          { nombre: 'Tomás Herrera', cargo: 'Data Analyst', imagen: 'https://picsum.photos/id/1069/80/80', url: '#' },
          { nombre: 'Sofía Muñoz', cargo: 'Community Manager', url: '#' },
          { nombre: 'Diego Fuentes', cargo: 'SEO Specialist', url: '#' },
          { nombre: 'Lucía Ramos', cargo: 'Diseñadora gráfica', url: '#' },
          { nombre: 'Andrés Vidal', cargo: 'Soporte técnico', url: '#' },
        ],
      },
    ]"
  />
</template>
