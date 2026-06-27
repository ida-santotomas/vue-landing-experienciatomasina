<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from '../composables/useRoute.js'

const { currentPath, navigate } = useRoute()

function isNavActive(nav) {
  return currentPath.value === nav.path || nav.items?.some(i => i.path === currentPath.value)
}

const dark = ref(document.documentElement.classList.contains('dark'))
function toggleTheme() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  localStorage.setItem('origami-theme', dark.value ? 'dark' : 'light')
}

const activeMenu = ref(null)
function toggleMenu(key) {
  activeMenu.value = activeMenu.value === key ? null : key
}
function closeMenus() {
  activeMenu.value = null
}
onMounted(() => document.addEventListener('click', closeMenus))
onUnmounted(() => document.removeEventListener('click', closeMenus))

function go(path) {
  if (path) {
    navigate(path)
    closeMenus()
  }
}

const portales = [
  'Portal interno', 'Gestión de proyectos', 'Biblioteca digital', 'Plataforma e-learning',
]
const quickLinks = [
  { label: 'Acceso', items: [
    { label: 'Clientes' }, { label: 'Colaboradores' }, { label: 'Partners' }, { label: 'Proveedores' },
  ]},
  { label: 'Comunidad', items: [
    { label: 'Blog', path: '/noticias' }, { label: 'Foros' }, { label: 'Eventos', path: '/eventos' }, { label: 'Newsletter' },
  ]},
  { label: 'Soporte', items: [
    { label: 'Centro de ayuda', path: '/contacto' }, { label: 'Documentación', path: '/guias' }, { label: 'Estado del servicio' },
  ]},
]
const ctaLinks = [
  { label: 'Comenzar', accent: true, path: '/servicios' },
  { label: 'Precios', path: '/servicios' },
  { label: 'Contacto', path: '/contacto' },
  { label: 'Regiones', items: [
    { label: 'Región Norte' }, { label: 'Región Centro' }, { label: 'Región Sur' }, { label: 'Internacional' },
  ]},
]
const navItems = [
  { label: 'Organización', path: '/quienes-somos', items: [
    { label: 'Quiénes somos', path: '/quienes-somos' },
    { label: 'Equipo', path: '/equipo' },
    { label: 'Historia', path: '/historia' },
    { label: 'Transparencia', path: '/transparencia' },
  ]},
  { label: 'Servicios', path: '/servicios', items: [
    { label: 'Soluciones web', path: '/soluciones-web' },
    { label: 'Consultoría', path: '/consultoria' },
    { label: 'Integración', path: '/servicios' },
    { label: 'Mantenimiento', path: '/servicios' },
  ]},
  { label: 'Contenidos', path: '/noticias', items: [
    { label: 'Artículos', path: '/articulos' },
    { label: 'Guías', path: '/guias' },
    { label: 'Webinars', path: '/noticias' },
    { label: 'Casos de uso', path: '/articulo' },
  ]},
  { label: 'Innovación', path: '/innovacion', items: [
    { label: 'Laboratorio', path: '/laboratorio' },
    { label: 'Proyectos', path: '/innovacion' },
    { label: 'I+D', path: '/innovacion' },
    { label: 'Tecnología', path: '/innovacion' },
  ]},
  { label: 'Comunidad', path: '/comunidad', items: [
    { label: 'Eventos', path: '/eventos' },
    { label: 'Alianzas', path: '/comunidad' },
    { label: 'Voluntariado', path: '/comunidad' },
    { label: 'Red de contactos', path: '/comunidad' },
  ]},
  { label: 'Global', path: '/global', items: [
    { label: 'Cobertura', path: '/global' },
    { label: 'Partners internacionales', path: '/global' },
    { label: 'Oficinas', path: '/global' },
  ]},
  { label: 'Procesos', path: '/procesos', items: [
    { label: 'Estándares', path: '/procesos' },
    { label: 'Auditorías', path: '/procesos' },
    { label: 'Mejora continua', path: '/procesos' },
    { label: 'Políticas', path: '/procesos' },
  ]},
]
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors duration-200">

    <header>
      <!-- Barra superior negra -->
      <div class="bg-slate-800 text-slate-300 text-xs">
        <div class="max-w-6xl mx-auto px-6 h-9 flex items-center justify-between gap-4">

          <!-- Portales -->
          <div class="relative" @click.stop="toggleMenu('portales')">
            <button class="flex items-center gap-1 hover:text-white transition-colors py-1">
              Portales
              <svg class="w-3 h-3 transition-transform" :class="activeMenu === 'portales' ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div v-if="activeMenu === 'portales'" @click.stop class="absolute left-0 top-full mt-1 z-50 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded shadow-lg min-w-[180px] py-1 border border-zinc-200 dark:border-zinc-700">
              <a v-for="p in portales" :key="p" href="#" class="block px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors">{{ p }}</a>
            </div>
          </div>

          <!-- Links rápidos derecha -->
          <div class="flex items-center gap-4">
            <div
              v-for="ql in quickLinks"
              :key="ql.label"
              class="relative"
              @click.stop="toggleMenu('ql-' + ql.label)"
            >
              <button class="flex items-center gap-1 hover:text-white transition-colors py-1">
                {{ ql.label }}
                <svg class="w-3 h-3 transition-transform" :class="activeMenu === 'ql-' + ql.label ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div v-if="activeMenu === 'ql-' + ql.label" @click.stop class="absolute right-0 top-full mt-1 z-50 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded shadow-lg min-w-[180px] py-1 border border-zinc-200 dark:border-zinc-700">
                <button v-for="item in ql.items" :key="item.label" @click="go(item.path)" class="w-full text-left block px-4 py-2 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer">{{ item.label }}</button>
              </div>
            </div>

            <button @click="go('/quienes-somos')" class="hover:text-white transition-colors cursor-pointer">Plataforma</button>

            <!-- Buscador -->
            <button class="hover:text-white transition-colors ml-1" aria-label="Buscar">
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><path stroke-linecap="round" d="M21 21l-4.35-4.35"/></svg>
            </button>

            <!-- Dark mode -->
            <button @click="toggleTheme" class="hover:text-white transition-colors ml-1" :aria-label="dark ? 'Modo claro' : 'Modo oscuro'">
              <svg v-if="dark" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path stroke-linecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              <svg v-else class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            </button>
          </div>

        </div>
      </div>

      <!-- Barra media: logo + CTAs -->
      <div class="bg-slate-100 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800">
        <div class="max-w-6xl mx-auto px-6 h-28 flex items-center justify-between gap-6">

          <!-- Logo + nombre -->
          <button @click="go('/')" class="flex items-center gap-3 shrink-0 cursor-pointer">
            <div class="w-10 h-10 rounded bg-indigo-700 flex items-center justify-center text-white font-bold text-sm shrink-0">O</div>
            <span class="font-bold text-zinc-800 dark:text-zinc-100 text-lg tracking-tight leading-tight uppercase">Origami UI</span>
          </button>

          <!-- Botones CTA derecha -->
          <div class="flex items-center gap-2">
            <template v-for="cta in ctaLinks" :key="cta.label">
              <div v-if="cta.items" class="relative" @click.stop="toggleMenu('cta-' + cta.label)">
                <button
                  class="flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl transition-colors"
                  :class="cta.accent
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:text-zinc-200'"
                >
                  {{ cta.label }}
                  <svg class="w-3 h-3 transition-transform" :class="activeMenu === 'cta-' + cta.label ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div v-if="activeMenu === 'cta-' + cta.label" @click.stop class="absolute right-0 top-full mt-1 z-50 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded shadow-lg min-w-[180px] py-1 border border-zinc-200 dark:border-zinc-700">
                  <button v-for="item in cta.items" :key="item.label" @click="go(item.path)" class="w-full text-left block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer">{{ item.label }}</button>
                </div>
              </div>
              <button
                v-else
                @click="go(cta.path)"
                class="text-sm font-medium px-6 py-3 rounded-xl transition-colors cursor-pointer"
                :class="cta.accent
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-slate-200 hover:bg-slate-300 text-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:text-zinc-200'"
              >
                {{ cta.label }}
              </button>
            </template>
          </div>

        </div>
      </div>

      <!-- Nav principal -->
      <div class="bg-slate-200 dark:bg-zinc-900 border-b border-slate-300 dark:border-zinc-800">
        <div class="max-w-6xl mx-auto px-6">
          <div class="flex w-full">
            <div
              v-for="nav in navItems"
              :key="nav.label"
              class="relative flex-1"
              @click.stop="toggleMenu('nav-' + nav.label)"
            >
              <button
                class="w-full flex items-center justify-center gap-1 text-sm font-medium hover:text-zinc-900 dark:hover:text-white hover:bg-slate-300 dark:hover:bg-zinc-800 py-3.5 transition-colors whitespace-nowrap border-r border-slate-300 dark:border-zinc-700 last:border-r-0 relative"
                :class="isNavActive(nav)
                  ? 'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-indigo-600 text-zinc-600 dark:text-zinc-300'
                  : 'text-zinc-600 dark:text-zinc-300'"
              >
                {{ nav.label }}
                <svg class="w-3 h-3 transition-transform shrink-0" :class="activeMenu === 'nav-' + nav.label ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div v-if="activeMenu === 'nav-' + nav.label" @click.stop class="absolute left-0 top-full z-50 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 rounded-b shadow-lg min-w-[200px] py-1 border border-zinc-200 dark:border-zinc-700 border-t-0">
                <button v-for="item in nav.items" :key="item.label" @click="go(item.path)" class="w-full text-left block px-4 py-2.5 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer">{{ item.label }}</button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </header>


    <main class="flex-1">
      <slot />
    </main>

    <footer class="bg-slate-800 text-slate-300 text-sm">

      <!-- Cuerpo principal del footer -->
      <div class="max-w-6xl mx-auto px-6 py-14 grid grid-cols-[auto_1fr_1fr_1fr_1fr_1fr] gap-10">

        <!-- Logo + descripción -->
        <div class="flex flex-col gap-4 pr-6">
          <button @click="go('/')" class="flex items-center gap-2.5 cursor-pointer">
            <div class="w-9 h-9 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">O</div>
            <span class="font-bold text-white text-base uppercase tracking-tight">Origami UI</span>
          </button>
          <p class="text-xs text-slate-400 leading-relaxed max-w-[180px]">Sistema de bloques genérico en Vue 3 y Tailwind v4. Adaptable a cualquier marca.</p>
          <div class="flex gap-3 mt-1">
            <a href="#" class="text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.745 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
            <a href="#" class="text-slate-400 hover:text-white transition-colors" aria-label="Twitter/X">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" class="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>

        <!-- Col 1 -->
        <div class="flex flex-col gap-3">
          <p class="text-xs font-bold uppercase tracking-widest text-white mb-1">Organización</p>
          <button @click="go('/quienes-somos')" class="text-left hover:text-white transition-colors cursor-pointer">Quiénes somos</button>
          <button @click="go('/equipo')" class="text-left hover:text-white transition-colors cursor-pointer">Equipo</button>
          <button @click="go('/quienes-somos')" class="text-left hover:text-white transition-colors cursor-pointer">Historia</button>
          <button @click="go('/quienes-somos')" class="text-left hover:text-white transition-colors cursor-pointer">Transparencia</button>
          <button @click="go('/contacto')" class="text-left hover:text-white transition-colors cursor-pointer">Trabaja con nosotros</button>
        </div>

        <!-- Col 2 -->
        <div class="flex flex-col gap-3">
          <p class="text-xs font-bold uppercase tracking-widest text-white mb-1">Servicios</p>
          <button @click="go('/servicios')" class="text-left hover:text-white transition-colors cursor-pointer">Soluciones web</button>
          <button @click="go('/servicios')" class="text-left hover:text-white transition-colors cursor-pointer">Consultoría</button>
          <button @click="go('/servicios')" class="text-left hover:text-white transition-colors cursor-pointer">Integración</button>
          <button @click="go('/servicios')" class="text-left hover:text-white transition-colors cursor-pointer">Mantenimiento</button>
          <button @click="go('/servicios')" class="text-left hover:text-white transition-colors cursor-pointer">Precios</button>
        </div>

        <!-- Col 3 -->
        <div class="flex flex-col gap-3">
          <p class="text-xs font-bold uppercase tracking-widest text-white mb-1">Recursos</p>
          <button @click="go('/guias')" class="text-left hover:text-white transition-colors cursor-pointer">Documentación</button>
          <button @click="go('/guias')" class="text-left hover:text-white transition-colors cursor-pointer">Guías de uso</button>
          <button @click="go('/noticias')" class="text-left hover:text-white transition-colors cursor-pointer">Blog</button>
          <button @click="go('/articulo')" class="text-left hover:text-white transition-colors cursor-pointer">Casos de uso</button>
          <button @click="go('/noticias')" class="text-left hover:text-white transition-colors cursor-pointer">Changelog</button>
        </div>

        <!-- Col 4 -->
        <div class="flex flex-col gap-3">
          <p class="text-xs font-bold uppercase tracking-widest text-white mb-1">Comunidad</p>
          <button @click="go('/noticias')" class="text-left hover:text-white transition-colors cursor-pointer">Foro de usuarios</button>
          <button @click="go('/noticias')" class="text-left hover:text-white transition-colors cursor-pointer">Eventos</button>
          <button @click="go('/noticias')" class="text-left hover:text-white transition-colors cursor-pointer">Newsletter</button>
          <button @click="go('/quienes-somos')" class="text-left hover:text-white transition-colors cursor-pointer">Partners</button>
          <button @click="go('/')" class="text-left hover:text-white transition-colors cursor-pointer">Mapa del sitio</button>
        </div>

        <!-- Col 5: Contacto -->
        <div class="flex flex-col gap-3">
          <p class="text-xs font-bold uppercase tracking-widest text-white mb-1">Contacto</p>
          <p class="text-slate-400 text-xs leading-relaxed">contacto@origami-ui.dev</p>
          <p class="text-slate-400 text-xs leading-relaxed">+56 2 2000 0000</p>
          <button @click="go('/contacto')" class="text-left hover:text-white transition-colors cursor-pointer">Centro de ayuda</button>
          <button @click="go('/contacto')" class="text-left hover:text-white transition-colors cursor-pointer">Estado del servicio</button>
          <button @click="go('/contacto')" class="text-left hover:text-white transition-colors cursor-pointer">Prensa y comunicaciones</button>
        </div>

      </div>

      <!-- Barra inferior -->
      <div class="border-t border-slate-700">
        <div class="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4 text-xs text-slate-500">
          <span>Origami UI © 2026 — Todos los derechos reservados</span>
          <div class="flex gap-5">
            <a href="#" class="hover:text-slate-300 transition-colors">Privacidad</a>
            <a href="#" class="hover:text-slate-300 transition-colors">Términos de uso</a>
            <a href="#" class="hover:text-slate-300 transition-colors">Cookies</a>
            <a href="#" class="hover:text-slate-300 transition-colors">Accesibilidad</a>
          </div>
        </div>
      </div>

    </footer>
  </div>
</template>
