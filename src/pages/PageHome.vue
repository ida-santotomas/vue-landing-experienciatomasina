<script setup>
import OSlider from '../components/OSlider.vue'
import OCifras from '../components/OCifras.vue'
import OBloques from '../components/OBloques.vue'
import ODestacados from '../components/ODestacados.vue'
import OTestimonios from '../components/OTestimonios.vue'
import OEventos from '../components/OEventos.vue'
import OProyectos from '../components/OProyectos.vue'

const slides = [
  {
    titulo: 'Súmate y vive la<br><span class="inline-block bg-primary-900 text-white px-3 py-1 -rotate-1 tracking-wide">EXPERIENCIA</span><br><span class="inline-block bg-secondary-500 text-white px-3 py-1 rotate-1 tracking-wide">TOMASINA</span>',
    subtitulo: 'Estudiar no es solo a dónde quieres llegar, sino el camino. Por eso te invitamos a conocer la Experiencia Tomasina: una ruta de servicios y apoyos con sello de excelencia y formación integral, que estará presente en tu carrera para acompañarte en cada etapa.',
    imagen: 'https://picsum.photos/id/180/1400/800',
    cta: { texto: 'Explorar componentes', url: '#' },
  },
]

const cifras = {
  titulo: 'Resultados que hablan por sí solos',
  bajada: 'Estos números reflejan el trabajo colectivo de un equipo comprometido con la calidad, la innovación y el impacto real en cada proyecto.',
  items: [
    { numero: 120, etiqueta: 'proyectos entregados' },
    { numero: 48, etiqueta: 'clientes activos' },
    { numero: 12, etiqueta: 'años de experiencia' },
    { numero: 99, etiqueta: 'satisfacción de clientes %' },
  ],
}

const bloques = {
  titulo: 'Escoge la Institución de tu interés para ofrecerte una mejor experiencia',
  bajada: null,
  items: [
    { titulo: 'Universidad', descripcion: 'Te acompañamos desde antes de entrar y hasta después de egresar para potenciarte junto a la Red Transformadora de Chile.', url: '#', ctaTexto: 'Vive la Experiencia UST' },
    { titulo: 'Instituto Profesional', descripcion: 'Medio millón de tomasinos hoy son parte de esta gran red, unida por un sello de excelencia y formación integral.', url: '#', ctaTexto: 'Vive la Experiencia IP' },
    { titulo: 'Centro de Formación Técnica', descripcion: 'Conoce más sobre esta ruta de servicios y apoyos unida por un sello de excelencia y formación integral.', url: '#', ctaTexto: 'Vive la Experiencia CFT' },
  ],
}

const destacados = {
  titulo: 'Últimas noticias',
  items: [
    { titulo: 'Lanzamiento de la versión 2.0 del sistema', resumen: 'Nueva arquitectura de bloques con soporte completo para modo oscuro y Tailwind v4.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=v2.0', url: '#', fecha: '2026-06-10' },
    { titulo: 'Nuevo componente: OCifras animado', resumen: 'Contador animado que se activa al entrar en pantalla usando IntersectionObserver nativo.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=OCifras', url: '#', fecha: '2026-05-22' },
    { titulo: 'Guía de personalización publicada', resumen: 'Todo lo que necesitas para adaptar el sistema de diseño a tu propia marca en menos de una hora.', imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=Guía', url: '#', fecha: '2026-04-18' },
  ],
}

const testimonios = {
  titulo: 'Lo que dicen quienes lo usan',
  items: [
    { nombre: 'Andrea M.', carrera: 'Frontend developer', texto: 'Exactamente lo que necesitaba para arrancar proyectos sin partir desde cero.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=AM' },
    { nombre: 'Felipe R.', carrera: 'Diseñador UI', texto: 'Por fin un sistema que no me obliga a sobreescribir mil estilos.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=FR' },
    { nombre: 'Daniela C.', carrera: 'Tech lead', texto: 'El modo oscuro funcionó desde el primer día sin configuración extra.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=DC' },
    { nombre: 'Roberto V.', carrera: 'Desarrollador fullstack', texto: 'En dos horas tenía el sitio del cliente andando con contenido real.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=RV' },
    { nombre: 'Sofía L.', carrera: 'Product designer', texto: 'Cambias los tokens y el sistema se adapta sin pelear contra estilos predefinidos.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=SL' },
  ],
}

const eventos = {
  titulo: 'Próximos eventos',
  verMas: { texto: 'Ver todos los eventos', url: '#' },
  items: [
    { fechaInicio: '2026-07-07', fechaFin: '2026-07-09', titulo: 'Workshop de diseño de sistemas', url: '#', hora: '10:00 hrs', lugar: 'Online' },
    { fechaInicio: '2026-07-14', titulo: 'Webinar: Vue 3 + Tailwind v4', url: '#', hora: '18:00 hrs', lugar: 'Zoom' },
    { fechaInicio: '2026-07-28', titulo: 'Meetup de frontend Chile', url: '#', hora: '19:30 hrs', lugar: 'Santiago' },
  ],
}

const proyectos = {
  titulo: 'Proyectos recientes',
  items: [
    { titulo: 'Rediseño sitio institucional', area: 'Web', imagen: 'https://picsum.photos/id/1076/720/400', url: '#' },
    { titulo: 'Sistema de gestión de contenidos', area: 'Plataforma', imagen: 'https://picsum.photos/id/1080/720/400', url: '#' },
    { titulo: 'App de servicios ciudadanos', area: 'App', imagen: 'https://picsum.photos/id/1084/720/400', url: '#' },
  ],
}
</script>

<template>
  <OSlider :slides="slides" />
  <!-- <OCifras :titulo="cifras.titulo" :bajada="cifras.bajada" :items="cifras.items" /> -->
  <OBloques :titulo="bloques.titulo" :bajada="bloques.bajada" :items="bloques.items" />
  <ODestacados :titulo="destacados.titulo" :items="destacados.items" />
  <OTestimonios :titulo="testimonios.titulo" :items="testimonios.items" />
  <OEventos :titulo="eventos.titulo" :ver-mas="eventos.verMas" :items="eventos.items" />
  <OProyectos :titulo="proyectos.titulo" :items="proyectos.items" />
</template>
