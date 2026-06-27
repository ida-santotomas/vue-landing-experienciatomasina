<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OCifras from '../components/OCifras.vue'
import OBloques from '../components/OBloques.vue'
import OTarjetones from '../components/OTarjetones.vue'
import OPersonas from '../components/OPersonas.vue'
import ODescargables from '../components/ODescargables.vue'
import OProyectos from '../components/OProyectos.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Organización', path: '/quienes-somos' }, { label: 'Quiénes somos' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1039/1440/300" alt="Servicios y soluciones" />

  <OCifras
    titulo="Servicios en cifras"
    bajada="Presencia consolidada en proyectos de mediana y gran escala a lo largo de toda la región."
    :items="[
      { numero: 85, etiqueta: 'proyectos activos' },
      { numero: 6, etiqueta: 'países con presencia' },
      { numero: 320, etiqueta: 'componentes entregados' },
      { numero: 15, etiqueta: 'años en el mercado' },
    ]"
  />

  <OBloques
    titulo="Áreas de servicio"
    bajada="Cubrimos el ciclo completo del proyecto digital, desde la estrategia hasta el soporte post-lanzamiento."
    :items="[
      { acento: true, titulo: 'Estrategia digital', descripcion: 'Diagnóstico, hoja de ruta y definición de arquitectura de información para proyectos de cualquier escala.', url: '#', ctaTexto: 'Ver más' },
      { icono: 'rayo', titulo: 'Desarrollo web', descripcion: 'Implementación de interfaces modernas con Vue 3, Tailwind y tecnologías de última generación.', url: '#', ctaTexto: 'Ver más' },
      { icono: 'escudo', titulo: 'Mantenimiento', descripcion: 'Planes de soporte continuo con monitoreo, actualizaciones y tiempos de respuesta definidos.', url: '#', ctaTexto: 'Ver más' },
    ]"
  />

  <OTarjetones
    titulo="Servicios destacados"
    :items="[
      { imagen: 'https://picsum.photos/id/1071/800/520', titulo: 'Transformación digital', descripcion: 'Acompañamos a organizaciones en su proceso de modernización tecnológica con metodologías probadas y equipos especializados.', links: [{ texto: 'Consultoría estratégica', url: '#' }, { texto: 'Auditoría digital', url: '#' }, { texto: 'Capacitación de equipos', url: '#' }] },
      { imagen: 'https://picsum.photos/id/1074/800/520', titulo: 'Desarrollo a medida', descripcion: 'Construimos plataformas y aplicaciones diseñadas específicamente para las necesidades de tu organización.', links: [{ texto: 'Aplicaciones web', url: '#' }, { texto: 'Integraciones API', url: '#' }, { texto: 'Sistemas internos', url: '#' }] },
    ]"
  />

  <OPersonas
    titulo="Las personas detrás del trabajo"
    :items="[
      {
        variante: 'medium',
        label: 'Liderazgo',
        personas: [
          { nombre: 'Valentina Mora', cargo: 'Directora General', bio: 'Más de 15 años liderando organizaciones digitales. Especialista en transformación cultural y estrategia de producto a escala.', imagen: 'https://picsum.photos/id/1005/300/360', email: 'v.mora@origami.dev', linkedin: '#', url: '#' },
          { nombre: 'Rodrigo Salinas', cargo: 'Director de Tecnología', bio: 'Arquitecto de software especializado en sistemas distribuidos y DevOps. Co-fundador del proyecto Origami UI.', imagen: 'https://picsum.photos/id/1012/300/360', linkedin: '#', url: '#' },
          { nombre: 'Constanza Ibáñez', cargo: 'Directora de Diseño', bio: 'Diseñadora de sistemas con foco en accesibilidad y coherencia visual. Dirige el área de design systems y UX research.', imagen: 'https://picsum.photos/id/1027/300/360', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Marco Leal', cargo: 'Director Comercial', bio: 'Experto en desarrollo de negocios tecnológicos en mercados latinoamericanos. Lidera alianzas y crecimiento de clientes.', imagen: 'https://picsum.photos/id/1062/300/360', email: 'm.leal@origami.dev', linkedin: '#', url: '#' },
        ],
      },
      {
        variante: 'mini',
        label: 'Equipo extendido',
        personas: [
          { nombre: 'Camila Reyes', cargo: 'UX Designer', imagen: 'https://picsum.photos/id/1011/80/80', url: '#' },
          { nombre: 'Felipe Araya', cargo: 'Frontend Developer', imagen: 'https://picsum.photos/id/1025/80/80', url: '#' },
          { nombre: 'Daniela Vega', cargo: 'Product Manager', imagen: 'https://picsum.photos/id/1031/80/80', url: '#' },
          { nombre: 'Matías León', cargo: 'Backend Developer', imagen: 'https://picsum.photos/id/1074/80/80', url: '#' },
          { nombre: 'Ana Jiménez', cargo: 'QA Engineer', url: '#' },
          { nombre: 'Bruno Castro', cargo: 'DevOps', url: '#' },
          { nombre: 'Isadora Pino', cargo: 'Copywriter', url: '#' },
          { nombre: 'Tomás Herrera', cargo: 'Data Analyst', url: '#' },
        ],
      },
    ]"
  />

  <ODescargables
    titulo="Recursos y documentación"
    :items="[
      { titulo: 'Catálogo de servicios 2026', url: '#', tipo: 'PDF', peso: '2.4 MB' },
      { titulo: 'Guía de implementación', url: '#', tipo: 'PDF', peso: '1.1 MB' },
      { titulo: 'Plantilla de propuesta técnica', url: '#', tipo: 'DOCX', peso: '340 KB' },
      { titulo: 'Checklist de onboarding', url: '#', tipo: 'PDF', peso: '180 KB' },
      { titulo: 'Estándares de calidad', url: '#', tipo: 'PDF', peso: '560 KB' },
      { titulo: 'Acuerdo de nivel de servicio (SLA)', url: '#', tipo: 'PDF', peso: '220 KB' },
    ]"
  />

  <OProyectos
    titulo="Casos de éxito"
    :items="[
      { titulo: 'Portal ciudadano regional', area: 'Gobierno', imagen: 'https://picsum.photos/id/1033/720/400', url: '#' },
      { titulo: 'Sistema de gestión documental', area: 'Corporativo', imagen: 'https://picsum.photos/id/1035/720/400', url: '#' },
      { titulo: 'Plataforma e-commerce B2B', area: 'Comercio', imagen: 'https://picsum.photos/id/1040/720/400', url: '#' },
    ]"
  />
</template>
