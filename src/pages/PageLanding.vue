<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OSlider from '../components/OSlider.vue'
import OCifras from '../components/OCifras.vue'
import OBloques from '../components/OBloques.vue'
import OTestimonios from '../components/OTestimonios.vue'
import ODescarga from '../components/ODescarga.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Servicios', path: '/servicios' }, { label: 'Soluciones web' }]" />
  <OSlider :slides="[{
    titulo: 'La plataforma que tu organización necesita.',
    subtitulo: 'Diseñada para escalar. Lista para personalizar. Sin dependencias que te encadenen.',
    imagen: 'https://picsum.photos/id/453/1400/800',
    cta: { texto: 'Solicitar demo', url: '#' },
  }]" />

  <OCifras
    titulo="Por qué nos eligen"
    bajada="Números reales de organizaciones que ya confían en nuestra plataforma para gestionar su presencia digital."
    :items="[
      { numero: 340, etiqueta: 'organizaciones activas' },
      { numero: 98, etiqueta: 'renovación de contratos %' },
      { numero: 72, etiqueta: 'horas promedio de implementación' },
      { numero: 24, etiqueta: 'soporte disponible 7×' },
    ]"
  />

  <OBloques
    titulo="Todo lo que necesitas, nada que no uses"
    bajada="Cada módulo es independiente. Activas lo que necesitas y lo desactivas cuando no lo requieres."
    :items="[
      { acento: true, titulo: 'Plataforma todo en uno', descripcion: 'Gestión de contenido, analítica, usuarios y flujos de trabajo en un solo lugar, sin integraciones complejas.', url: '#', ctaTexto: 'Ver la plataforma' },
      { icono: 'rayo', titulo: 'Implementación rápida', descripcion: 'En menos de 72 horas tu organización puede estar operativa con datos reales y equipo capacitado.', url: '#', ctaTexto: 'Cómo funciona' },
      { icono: 'escudo', titulo: 'Seguridad certificada', descripcion: 'Infraestructura con cifrado en tránsito y en reposo, autenticación de dos factores y auditoría de accesos.', url: '#', ctaTexto: 'Ver certificaciones' },
    ]"
  />

  <OTestimonios
    titulo="Lo que dicen nuestros clientes"
    :items="[
      { nombre: 'Claudia Rojas', carrera: 'Directora de Operaciones, Grupo Nexo', texto: 'Implementamos en 3 días y el equipo adoptó la plataforma sin fricción. El soporte es genuinamente excepcional.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=CR' },
      { nombre: 'Sebastián Muñoz', carrera: 'CTO, Fintech Latam', texto: 'La flexibilidad del sistema nos permitió adaptarlo a nuestro flujo sin tocar una sola línea de lógica de negocio.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=SM' },
      { nombre: 'Patricia Gálvez', carrera: 'Gerente Digital, Retail Corp', texto: 'Pasamos de actualizar contenido en 2 días a hacerlo en minutos. El ROI fue inmediato.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=PG' },
      { nombre: 'Andrés Cortés', carrera: 'Founder, SaaS Builder', texto: 'Usé el sistema para lanzar tres productos distintos. El tiempo de salida al mercado se redujo a la mitad.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=AC' },
      { nombre: 'Lorena Paz', carrera: 'VP Producto, Agencia Digital', texto: 'Nuestros clientes valoran la coherencia visual entre proyectos. Este sistema lo hace posible sin esfuerzo extra.', imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=LP' },
    ]"
  />

  <ODescarga
    titulo="Descarga el dossier de la plataforma"
    descripcion="Todo lo que necesitas para presentar la solución a tu equipo directivo: características, casos de uso, precios y hoja de ruta."
    imagen="https://placehold.co/300x200/ede9fe/4f46e5?text=Dossier"
    :archivos="[
      { texto: 'Descargar dossier PDF', url: '#', tipo: 'primario' },
      { texto: 'Solicitar demo personalizada', url: '#', tipo: 'secundario' },
    ]"
  />
</template>
