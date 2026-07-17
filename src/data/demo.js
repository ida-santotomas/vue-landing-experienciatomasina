export const blocks = [
  {
    type: 'slider',
    slides: [
      {
        titulo: 'Diseña experiencias que perduran.',
        subtitulo: 'Componentes Vue 3 listos para adaptar a cualquier marca, sin dependencias externas.',
        imagen: 'https://picsum.photos/id/180/900/700',
        cta: { texto: 'Explorar componentes', url: '#' },
      },
    ],
  },
  {
    type: 'cifras',
    titulo: 'Resultados que hablan por sí solos',
    bajada: 'Estos números reflejan el trabajo colectivo de un equipo comprometido con la calidad, la innovación y el impacto real en cada proyecto que emprendemos.',
    items: [
      { numero: 10, etiqueta: 'componentes de bloque' },
      { numero: 3, etiqueta: 'variantes de layout' },
      { numero: 0, etiqueta: 'dependencias de UI externas' },
      { numero: 2, etiqueta: 'modos de color' },
    ],
  },
  {
    type: 'mini-hero',
    imagen: 'https://picsum.photos/id/1043/1440/300',
    alt: 'Imagen de sección',
  },
  {
    type: 'contenido-libre',
    sidebar: {
      titulo: 'En esta sección',
      items: [
        { label: 'Lorem ipsum dolor', href: '#', active: true },
        { label: 'Sed ut perspiciatis', href: '#' },
        {
          label: 'Nemo enim ipsam',
          href: '#',
          children: [
            { label: 'Voluptatem quia', href: '#' },
            { label: 'Aspernatur odit', href: '#' },
            { label: 'Aut fugit sed', href: '#' },
          ],
        },
        { label: 'Quis nostrud exerci', href: '#' },
        { label: 'Duis aute irure', href: '#' },
        { label: 'Excepteur sint', href: '#' },
      ],
    },
    html: `<h1>¿Para qué sirve Origami UI?</h1>
<p class="lead">Sistema de bloques genérico en Vue 3 y Tailwind v4. La idea es que cada bloque sea autónomo y componible, como las hojas de un origami que, dobladas una a una, forman algo coherente.</p>

<div style="background:#fef9c3;border-left:4px solid #eab308;border-radius:0.5rem;padding:1.25rem 1.5rem;margin:1.5rem 0;">
  <p style="font-weight:700;font-size:1rem;color:#713f12;margin:0 0 0.4rem 0;">Nota importante sobre el sistema</p>
  <p style="font-size:0.9rem;color:#854d0e;margin:0;line-height:1.6;">Este sistema está pensado como punto de partida, no como solución final. Cada proyecto que lo adopte debería ajustar la paleta, la tipografía y los datos antes de salir a producción.</p>
</div>

<h2>Concepto</h2>
<p>Es un punto de partida para construir temas de contenido genéricos con Vue 3 y Tailwind v4. No impone una paleta ni una tipografía. Substituye los colores, las fuentes y los textos, y el sistema sigue funcionando.</p>
<ul>
  <li>Bloques de contenido independientes y reutilizables</li>
  <li>Modo claro y oscuro con un solo toggle</li>
  <li>Sin librerías de componentes externas</li>
</ul>

<blockquote>El buen diseño no se nota. Lo que se nota es cuando algo falla. Por eso construimos bloques sólidos desde adentro hacia afuera.</blockquote>

<h2>Pasos para comenzar</h2>
<ol>
  <li>Clona el repositorio e instala las dependencias con <code>npm install</code>.</li>
  <li>Ajusta los tokens de color en <code>style.css</code> usando la directiva <code>@theme</code>.</li>
  <li>Edita los datos en <code>src/data/demo.js</code> con tu propio contenido.</li>
  <li>Agrega o elimina bloques en <code>App.vue</code> según las necesidades del proyecto.</li>
  <li>Despliega con <code>npm run build</code> y sirve la carpeta <code>dist</code>.</li>
</ol>

<h2>Comparativa de enfoques</h2>
<table>
  <thead>
    <tr><th>Característica</th><th>Origami UI</th><th>Framework de componentes</th><th>CSS puro</th></tr>
  </thead>
  <tbody>
    <tr><td>Curva de aprendizaje</td><td>Baja</td><td>Media–Alta</td><td>Alta</td></tr>
    <tr><td>Dependencias externas</td><td>Ninguna</td><td>Varias</td><td>Ninguna</td></tr>
    <tr><td>Modo oscuro incluido</td><td>Sí</td><td>Depende</td><td>Manual</td></tr>
    <tr><td>Personalización</td><td>Total</td><td>Limitada</td><td>Total</td></tr>
    <tr><td>Velocidad de prototipado</td><td>Alta</td><td>Alta</td><td>Baja</td></tr>
  </tbody>
</table>`,
  },
  {
    type: 'galeria',
    items: [
      { imagen: 'https://picsum.photos/id/1018/1200/675', descripcion: 'Vista interior del espacio de trabajo colaborativo, diseñado para fomentar la creatividad y el trabajo en equipo.' },
      { imagen: 'https://picsum.photos/id/1015/1200/675', descripcion: 'Entorno natural de montaña utilizado como referencia visual en el proceso de diseño del sistema de colores.' },
      { imagen: 'https://picsum.photos/id/1060/1200/675', descripcion: 'Detalle arquitectónico que inspiró la grilla modular de componentes del sistema.' },
      { imagen: 'https://picsum.photos/id/1035/1200/675', descripcion: 'Sesión de prototipado en papel durante la fase de exploración de la arquitectura de información.' },
    ],
  },
  {
    type: 'destacados',
    titulo: 'Últimas actualizaciones',
    items: [
      {
        titulo: 'Soporte completo para Tailwind v4',
        resumen: 'Migración a la nueva API de @theme y @custom-variant, con todas las ventajas del nuevo motor de Tailwind.',
        imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=Tailwind+v4',
        url: '#',
        fecha: '2026-06-10',
      },
      {
        titulo: 'Nuevo bloque: OCifras con animación',
        resumen: 'Contador animado que se activa al entrar en pantalla usando IntersectionObserver nativo, sin librerías.',
        imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=OCifras',
        url: '#',
        fecha: '2026-05-22',
      },
      {
        titulo: 'Carrusel nativo en OTestimonios',
        resumen: 'Reemplazado Swiper.js por una implementación Vue pura con autoplay y navegación por puntos.',
        imagen: 'https://placehold.co/480x280/ede9fe/4f46e5?text=OTestimonios',
        url: '#',
        fecha: '2026-04-18',
      },
    ],
  },
  {
    type: 'pestanas',
    tabs: [
      {
        titulo: 'Bloques de contenido',
        contenido: `<h3>Bloques disponibles</h3><p>Slider, cifras, contenido libre, pestañas, colapsables, testimonios, destacados, descarga, descargables y proyectos. Cada uno recibe sus datos vía props y no depende del bloque anterior.</p>`,
      },
      {
        titulo: 'Cómo usar',
        contenido: `<h3>Integración en tres pasos</h3><p>Importa el componente, define tus datos en <code>demo.js</code> o en tu fuente de contenido, y pásalos como props. El bloque se encarga del resto.</p>`,
      },
      {
        titulo: 'Personalización',
        contenido: `<h3>Adaptar la paleta</h3><p>Cambia las clases de color en los componentes o define tus propios tokens en <code>style.css</code> usando <code>@theme</code>. No hay variables mágicas ocultas.</p>`,
      },
    ],
  },
  {
    type: 'colapsables',
    titulo: 'Preguntas frecuentes',
    items: [
      {
        pregunta: '¿Requiere alguna librería de componentes?',
        respuesta: 'No. Origami UI solo usa Vue 3 y Tailwind v4. Los únicos plugins adicionales son @tailwindcss/vite y @tailwindcss/typography, que son oficiales.',
      },
      {
        pregunta: '¿Puedo usarlo con Nuxt o con otro framework?',
        respuesta: 'Los componentes son Vue 3 estándar. Puedes integrarlos en Nuxt, Vite, o cualquier entorno compatible con Vue sin modificaciones.',
      },
      {
        pregunta: '¿Cómo agrego un nuevo bloque?',
        respuesta: 'Crea un nuevo archivo en src/components/, nómbralo con el prefijo O, define sus props y agrégalo al switch de tipos en App.vue.',
      },
      {
        pregunta: '¿El modo oscuro persiste entre recargas?',
        respuesta: 'Sí. La preferencia se guarda en localStorage bajo la clave origami-theme y se aplica antes del primer render en main.js.',
      },
    ],
  },
  {
    type: 'testimonios',
    titulo: 'Lo que dicen quienes lo usan',
    items: [
      {
        nombre: 'Andrea M.',
        carrera: 'Frontend developer, estudio independiente',
        texto: 'Exactamente lo que necesitaba para arrancar proyectos de clientes sin partir desde cero. Limpio, sin magia, fácil de entender.',
        imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=AM',
      },
      {
        nombre: 'Felipe R.',
        carrera: 'Diseñador UI, agencia digital',
        texto: 'Por fin un sistema que no me obliga a sobreescribir mil estilos. Cambias los colores en dos líneas y ya parece tuyo.',
        imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=FR',
      },
      {
        nombre: 'Daniela C.',
        carrera: 'Tech lead, startup SaaS',
        texto: 'El modo oscuro funcionó desde el primer día sin configuración extra. El IntersectionObserver de OCifras es un detalle que encanta a los clientes.',
        imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=DC',
      },
      {
        nombre: 'Roberto V.',
        carrera: 'Desarrollador fullstack, consultora',
        texto: 'La arquitectura de bloques hace que sea trivial agregar nuevas secciones. En dos horas tenía el sitio del cliente andando con contenido real.',
        imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=RV',
      },
      {
        nombre: 'Sofía L.',
        carrera: 'Product designer, agencia creativa',
        texto: 'Lo que más valoro es que no impone un estilo. Cambias los tokens y el sistema se adapta sin pelear contra estilos predefinidos.',
        imagen: 'https://placehold.co/80x80/6366f1/ffffff?text=SL',
      },
    ],
  },
  {
    type: 'descarga',
    titulo: 'Guía de referencia de componentes',
    descripcion: 'Descarga el PDF con la referencia completa de props, variantes y ejemplos de uso para todos los bloques de Origami UI.',
    imagen: 'https://placehold.co/300x200/ede9fe/4f46e5?text=Guía+PDF',
    archivos: [
      { texto: 'Descargar PDF', url: '#', tipo: 'primario' },
      { texto: 'Ver en línea', url: '#', tipo: 'secundario' },
    ],
  },
  {
    type: 'descargables',
    titulo: 'Recursos del proyecto',
    items: [
      { titulo: 'Referencia de componentes', url: '#', tipo: 'PDF', peso: '840 KB' },
      { titulo: 'Guía de personalización', url: '#', tipo: 'PDF', peso: '320 KB' },
      { titulo: 'Plantilla de datos demo', url: '#', tipo: 'JS', peso: '12 KB' },
      { titulo: 'Tokens de diseño base', url: '#', tipo: 'CSS', peso: '8 KB' },
      { titulo: 'Figma kit de componentes', url: '#', tipo: 'FIG', peso: '2.1 MB' },
      { titulo: 'Licencia de uso', url: '#', tipo: 'PDF', peso: '90 KB' },
    ],
  },
  {
    type: 'lista-articulos',
    titulo: 'Acerca de la organización',
    grupos: [
      {
        variante: 'horizontal',
        items: [
          { imagen: 'https://picsum.photos/id/1005/480/300', titulo: 'Mensaje del director general', resumen: 'Iniciamos este ciclo con la satisfacción de los innumerables logros alcanzados, avances que nos dan el respaldo y la confianza para seguir impulsando un proyecto tan desafiante, con un rol social significativo para el desarrollo de la región.', url: '#' },
          { imagen: 'https://picsum.photos/id/1010/480/300', titulo: 'Historia de la institución', resumen: 'Con más de dos décadas de trayectoria, la organización ha consolidado su presencia en el territorio nacional, acreditada en las áreas de gestión institucional y desarrollo de personas.', url: '#' },
          { imagen: 'https://picsum.photos/id/1025/480/300', titulo: 'Misión y visión', resumen: 'La misión y visión de la institución guían el quehacer diario y reflejan el compromiso con la calidad, la inclusión y el impacto comunitario como pilares de una gestión orientada a las personas.', url: '#' },
        ],
      },
      {
        variante: 'vertical',
        items: [
          { imagen: 'https://picsum.photos/id/1040/480/320', titulo: 'Modelo de gestión', resumen: 'Estructura organizacional orientada a la mejora continua y al desarrollo de capacidades institucionales en todos los niveles.', url: '#' },
          { imagen: 'https://picsum.photos/id/1047/480/320', titulo: 'Política de calidad', resumen: 'Compromisos institucionales con la excelencia académica, la evaluación permanente y la mejora de procesos.', url: '#' },
          { imagen: 'https://picsum.photos/id/1055/480/320', titulo: 'Vinculación con el medio', resumen: 'Iniciativas que conectan a la institución con su entorno social, cultural y productivo a través de proyectos colaborativos.', url: '#' },
        ],
      },
      {
        variante: 'horizontal-invertido',
        items: [
          { imagen: 'https://picsum.photos/id/1062/480/300', titulo: 'Gobierno y autoridades', resumen: 'Estructura de gobierno colegiado con representación de todos los estamentos de la comunidad institucional.', url: '#' },
          { imagen: 'https://picsum.photos/id/1069/480/300', titulo: 'Transparencia institucional', resumen: 'Información pública, rendición de cuentas y acceso a datos de gestión financiera y académica de forma abierta y permanente.', url: '#' },
          { imagen: 'https://picsum.photos/id/1072/480/300', titulo: 'Normativa interna', resumen: 'Reglamentos, estatutos y políticas que rigen la convivencia y el funcionamiento de todos los procesos institucionales.', url: '#' },
        ],
      },
    ],
  },
  {
    type: 'tarjetones',
    titulo: 'Cultura y proyectos',
    items: [
      {
        imagen: 'https://picsum.photos/id/1071/800/520',
        titulo: 'Cultura y comunidad',
        descripcion: 'El vínculo con el entorno define la identidad de cada proyecto. Nuestro enfoque integra comunidad, patrimonio y sostenibilidad como ejes transversales.',
        links: [
          { texto: 'Programa de extensión', url: '#' },
          { texto: 'Red de colaboradores', url: '#' },
          { texto: 'Iniciativas territoriales', url: '#' },
        ],
      },
      {
        imagen: 'https://picsum.photos/id/1074/800/520',
        titulo: 'Publicaciones recientes',
        descripcion: 'Últimas entregas del equipo editorial.',
        post: {
          titulo: 'El rol del diseño en la experiencia de usuario contemporánea',
          url: '#',
          resumen: 'A medida que las interfaces digitales se vuelven el principal punto de contacto entre organizaciones y personas, el diseño deja de ser estética para convertirse en estrategia. Este artículo explora cómo los equipos modernos están redefiniend…',
        },
      },
      {
        variante: 'horizontal-derecha',
        imagen: 'https://picsum.photos/id/1033/1200/600',
        titulo: 'Innovación y tecnología',
        descripcion: 'Adoptamos nuevas metodologías para transformar la manera en que diseñamos y construimos productos digitales. Cada iteración nos acerca a soluciones más eficientes y centradas en las personas.',
        links: [
          { texto: 'Laboratorio de innovación', url: '#' },
          { texto: 'Metodologías ágiles', url: '#' },
          { texto: 'Casos de estudio', url: '#' },
        ],
      },
      {
        variante: 'horizontal-izquierda',
        imagen: 'https://picsum.photos/id/1039/1200/600',
        titulo: 'Sostenibilidad y territorio',
        descripcion: 'El impacto ambiental y social de cada proyecto es parte central de nuestra evaluación. Trabajamos con enfoque territorial para que las soluciones respondan al contexto real de cada comunidad.',
        links: [
          { texto: 'Proyectos sustentables', url: '#' },
          { texto: 'Alianzas territoriales', url: '#' },
          { texto: 'Informes de impacto', url: '#' },
        ],
      },
    ],
  },
  {
    type: 'eventos',
    titulo: 'Calendario y eventos',
    verMas: { texto: 'Ver más fechas', url: '#' },
    items: [
      { fechaInicio: '2026-07-07', fechaFin: '2026-07-11', titulo: 'Plazo de entrega de notas — primer semestre', url: '#', lugar: 'Sistema en línea' },
      { fechaInicio: '2026-07-14', titulo: 'Inicio de vacaciones de invierno', url: '#' },
      { fechaInicio: '2026-07-28', titulo: 'Inicio segundo semestre académico', url: '#', hora: '08:00 hrs', lugar: 'Todas las sedes' },
    ],
  },
  {
    type: 'bloques',
    titulo: 'Escoge la Institución de tu interés para ofrecerte una mejor experiencia',
    bajada: 'Contamos con una variedad de servicios diseñados para acompañarte en cada etapa. Accede a los recursos que mejor se adaptan a tu proyecto.',
    items: [
      {
        acento: true,
        titulo: 'Servicios y soluciones',
        descripcion: 'Ofrecemos un portafolio completo de servicios digitales adaptados a organizaciones de cualquier tamaño, con acompañamiento personalizado en cada etapa.',
        url: '#',
        ctaTexto: 'Conocer servicios',
      },
      {
        icono: 'escudo',
        titulo: 'Soporte y garantía',
        descripcion: 'Planes de mantenimiento y soporte con tiempos de respuesta garantizados.',
        url: '#',
        ctaTexto: 'Más información',
      },
      {
        icono: 'grafico',
        titulo: 'Analítica e informes',
        descripcion: 'Dashboards y reportes en tiempo real para tomar mejores decisiones.',
        url: '#',
        ctaTexto: 'Más información',
      },
    ],
  },
  {
    type: 'personas',
    titulo: 'Nuestro equipo',
    items: [
      {
        variante: 'big',
        label: 'Dirección',
        personas: [
          { nombre: 'Valentina Mora', cargo: 'Directora General', area: 'Liderazgo ejecutivo', bio: 'Más de 15 años liderando organizaciones digitales. Especialista en transformación cultural y estrategia de producto.', imagen: 'https://picsum.photos/id/1005/220/260', email: 'v.mora@origami.dev', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Rodrigo Salinas', cargo: 'Director de Tecnología', area: 'Ingeniería y arquitectura', bio: 'Arquitecto de software con foco en sistemas distribuidos, DevOps y experiencia de desarrollo. Co-fundador del proyecto.', imagen: 'https://picsum.photos/id/1012/220/260', email: 'r.salinas@origami.dev', linkedin: '#', url: '#' },
        ],
      },
      {
        variante: 'medium',
        label: 'Equipo de producto',
        personas: [
          { nombre: 'Camila Reyes', cargo: 'UX Designer', bio: 'Diseño centrado en las personas, sistemas de diseño y accesibilidad.', imagen: 'https://picsum.photos/id/1027/300/360', email: 'c.reyes@origami.dev', linkedin: '#', url: '#' },
          { nombre: 'Felipe Araya', cargo: 'Frontend Developer', bio: 'Vue 3, Tailwind y rendimiento web. Apasionado por la experiencia de desarrollo.', imagen: 'https://picsum.photos/id/1025/300/360', linkedin: '#', twitter: '#', url: '#' },
          { nombre: 'Daniela Vega', cargo: 'Product Manager', bio: 'Estrategia de producto, roadmaps y alineación entre negocio y tecnología.', imagen: 'https://picsum.photos/id/1011/300/360', email: 'd.vega@origami.dev', url: '#' },
          { nombre: 'Matías León', cargo: 'Backend Developer', bio: 'APIs REST, bases de datos y arquitectura de microservicios.', imagen: 'https://picsum.photos/id/1074/300/360', linkedin: '#', url: '#' },
        ],
      },
      {
        variante: 'mini',
        label: 'Colaboradores',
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
    ],
  },
  {
    type: 'proyectos',
    titulo: 'Proyectos construidos con este sistema',
    items: [
      { titulo: 'Rediseño de sitio institucional', area: 'Web', imagen: 'https://picsum.photos/id/1076/720/400', url: '#' },
      { titulo: 'Sistema de gestión de contenidos', area: 'Plataforma', imagen: 'https://picsum.photos/id/1080/720/400', url: '#' },
      { titulo: 'Aplicación móvil de servicios', area: 'App', imagen: 'https://picsum.photos/id/1084/720/400', url: '#' },
    ],
  },
]
