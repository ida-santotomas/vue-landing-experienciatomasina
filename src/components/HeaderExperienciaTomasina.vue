<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const showSitios = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const sitios = [
  { label: 'Universidad Santo Tomás - UST', href: 'https://www.ust.cl/' },
  { label: 'Instituto Profesional Santo Tomás - IP', href: 'http://www.ipsantotomas.cl/' },
  { label: 'Centro de Formación Técnica Santo Tomás - CFT', href: 'http://www.cftsantotomas.cl/' },
  { label: 'Postgrados UST', href: 'https://www.postgradoust.cl/' },
  { label: 'Capacitación - Educación Continua', href: 'https://educacioncontinua.santotomas.cl/' },
  { label: 'Admisión Santo Tomás', href: 'https://www.tupuedes.cl/' },
  { label: 'Estudiantes - DAE', href: 'https://www.daesantotomas.cl/' },
  { label: 'Egresados', href: 'https://egresados.santotomas.cl/' },
  { label: 'Editorial UST', href: 'https://www.ust.cl/sobre-la-universidad/editorial-ust/' },
  { label: 'Experiencia Tomasina', href: 'https://cicloestudiante.santotomas.cl/' },
]

const auxLinks = [
  { label: 'Admisión', href: 'https://www.tupuedes.cl/' },
  { label: 'Preguntas Frecuentes', href: '#' },
  { label: 'Políticas de privacidad', href: '#' },
]

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Universidad', href: 'https://www.ust.cl/', hasDropdown: true },
  { label: 'Instituto Profesional', href: 'http://www.ipsantotomas.cl/', hasDropdown: true },
  { label: 'Centro de Formación Técnica', href: 'http://www.cftsantotomas.cl/', hasDropdown: true },
]

const showCiclo = ref(false)

const etapas = [
  { label: 'Orientación Vocacional y Financiamiento', href: '#' },
  { label: 'Matrícula', href: '#' },
  { label: 'Inducción', href: '#' },
  { label: 'Primer Año', href: '#' },
  { label: 'Segundo Año', href: '#' },
  { label: 'Cursos Superiores', href: '#' },
  { label: 'Egreso', href: '#' },
  { label: 'Inserción Laboral', href: '#' },
]

function scrollTo(href) {
  if (href.startsWith('#')) {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 transition-transform duration-300">
    <!-- Barra 1: Sitios Santo Tomás + links auxiliares -->
    <div class="bg-primary-500 text-white text-xs hidden md:block">
      <div class="w-full overflow-hidden transition-all duration-400 ease" :class="scrolled ? 'max-h-0' : 'max-h-12'">
        <div class="max-w-6xl mx-auto px-6">
          <div class="flex items-center justify-between h-9">
            <!-- Sitios toggle -->
            <div class="relative">
              <button
                @click="showSitios = !showSitios"
                class="flex items-center gap-1.5 text-white hover:text-secondary-100 transition-colors font-medium"
              >
                Sitios Santo Tomás
                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <!-- Dropdown -->
              <div
                v-show="showSitios"
                class="absolute top-full left-0 mt-1 bg-primary-600 border border-primary-700 rounded shadow-lg py-1 z-50 min-w-[280px]"
              >
                <a
                  v-for="sitio in sitios"
                  :key="sitio.href"
                  :href="sitio.href"
                  target="_blank"
                  rel="noopener"
                  class="block px-4 py-1.5 text-white hover:text-primary-100 hover:bg-primary-700 transition-colors whitespace-nowrap"
                >
                  {{ sitio.label }}
                </a>
              </div>
            </div>
            <!-- Links auxiliares -->
            <div class="flex items-center gap-4">
              <a
                v-for="link in auxLinks"
                :key="link.label"
                :href="link.href"
                target="_blank"
                rel="noopener"
                class="text-white hover:text-secondary-100 transition-colors whitespace-nowrap"
              >
                {{ link.label }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Barra 2: Logo + nav principal -->
    <div class="bg-primary-900">
      <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 shrink-0">
          <img src="/images/santo-tomas-horizontal-altocontraste.svg" alt="Santo Tomás" class="h-12 w-auto" />
        </a>

        <!-- Nav principal (desktop) -->
        <nav class="hidden md:flex items-center gap-1">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            @click.prevent="link.href.startsWith('#') ? scrollTo(link.href) : null"
            class="px-4 py-2 text-sm font-medium text-white hover:text-primary-200 transition-colors flex items-center gap-1.5"
          >
            {{ link.label }}
            <svg v-if="link.hasDropdown" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>

          <!-- Ciclo de Experiencia Tomasina dropdown -->
          <div class="relative" @mouseenter="showCiclo = true" @mouseleave="showCiclo = false">
            <button
              @click="showCiclo = !showCiclo"
              class="px-4 py-2 text-sm font-medium text-white hover:text-primary-200 transition-colors flex items-center gap-1.5"
            >
              Ciclo de Experiencia Tomasina
              <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              v-show="showCiclo"
              class="absolute top-full left-0 mt-1 bg-primary-800 border border-primary-700 rounded shadow-lg py-1 z-50 min-w-[280px]"
            >
              <a
                v-for="etapa in etapas"
                :key="etapa.label"
                :href="etapa.href"
                class="block px-4 py-2 text-sm text-white hover:text-primary-100 hover:bg-primary-700 transition-colors whitespace-nowrap"
              >
                {{ etapa.label }}
              </a>
            </div>
          </div>
        </nav>

        <!-- Mobile menu toggle -->
        <button class="md:hidden text-white hover:text-primary-200 transition-colors" aria-label="Abrir menú">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Franja primary -->
    <div class="bg-secondary-500 h-[3px]"></div>
  </header>
</template>
