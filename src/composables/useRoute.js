import { ref } from 'vue'

// Mapea path URL → clave de página (template a renderizar)
const ROUTE_MAP = {
  '/':                   'home',
  '/quienes-somos':      'seccion',
  '/equipo':             'equipo',
  '/historia':           'seccion',
  '/transparencia':      'seccion',
  '/servicios':          'landing',
  '/soluciones-web':     'landing',
  '/consultoria':        'landing',
  '/noticias':           'noticias',
  '/articulos':          'noticias',
  '/guias':              'contenido',
  '/articulo':           'articulo',
  '/innovacion':         'portadilla',
  '/laboratorio':        'portadilla',
  '/comunidad':          'noticias',
  '/eventos':            'noticias',
  '/global':             'seccion',
  '/procesos':           'procesos',
  '/contacto':           'contacto',
}

function pathToPage(path) {
  return ROUTE_MAP[path] ?? 'home'
}

const currentPath = ref(window.location.pathname || '/')
const current = ref(pathToPage(currentPath.value))

window.addEventListener('popstate', () => {
  currentPath.value = window.location.pathname
  current.value = pathToPage(currentPath.value)
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

export function useRoute() {
  return {
    current,
    currentPath,
    navigate(path) {
      history.pushState(null, '', path)
      currentPath.value = path
      current.value = pathToPage(path)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
  }
}
