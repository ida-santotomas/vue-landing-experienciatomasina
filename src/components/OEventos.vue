<script setup>
defineProps({
  titulo: String,
  verMas: { type: Object, default: null },
  items: { type: Array, required: true },
})

const MESES = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC']

function parseFecha(iso) {
  const d = new Date(iso + 'T12:00:00')
  return { dia: d.getDate(), mes: MESES[d.getMonth()] }
}

function rangoFecha(inicio, fin) {
  const i = parseFecha(inicio)
  const f = parseFecha(fin)
  if (i.mes === f.mes) return `${i.dia}–${f.dia} ${i.mes}`
  return `${i.dia} ${i.mes} – ${f.dia} ${f.mes}`
}
</script>

<template>
  <section class="py-14 px-6 bg-primary-50/30 dark:bg-zinc-900">
    <div class="max-w-6xl mx-auto">

      <div class="flex items-baseline justify-between mb-6 border-b border-primary-200 dark:border-zinc-700 pb-4">
        <div class="title-with-underline">
          <h2 class="font-display text-4xl font-bold tracking-wide text-primary-800 dark:text-zinc-200">
            {{ titulo }}
          </h2>
          <img src="/images/Divider.svg" alt="" class="title-underline-img" />
        </div>
        <a v-if="verMas" :href="verMas.url" class="text-sm text-cta-500 dark:text-cta-500 hover:text-cta-600 dark:hover:text-cta-600 transition-colors flex items-center gap-1 shrink-0">
          {{ verMas.texto }}
          <svg class="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="(evento, i) in items"
          :key="i"
          :href="evento.url"
          class="flex overflow-hidden rounded-lg bg-white dark:bg-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.11),0_-2px_8px_rgba(0,0,0,0.05)] transition-shadow group"
        >
          <div class="bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 flex flex-col items-center justify-center px-4 shrink-0 min-w-[64px]">
            <template v-if="evento.fechaFin">
              <span class="text-xs font-semibold uppercase tracking-wide opacity-80 leading-none">
                {{ rangoFecha(evento.fechaInicio, evento.fechaFin) }}
              </span>
            </template>
            <template v-else>
              <span class="text-3xl font-bold leading-none tabular-nums">{{ parseFecha(evento.fechaInicio).dia }}</span>
              <span class="text-xs font-semibold uppercase tracking-wider mt-0.5">{{ parseFecha(evento.fechaInicio).mes }}</span>
            </template>
          </div>

          <div class="flex flex-col justify-center px-4 py-3 gap-1.5 min-w-0">
            <p class="text-sm font-semibold text-primary-700 dark:text-primary-400 group-hover:text-primary-900 dark:group-hover:text-primary-300 leading-snug transition-colors line-clamp-2">
              {{ evento.titulo }}
            </p>
            <div v-if="evento.hora || evento.lugar" class="flex flex-wrap items-center gap-x-3 gap-y-0.5">
              <span v-if="evento.hora" class="flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500">
                <svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M12 6v6l4 2"/>
                </svg>
                {{ evento.hora }}
              </span>
              <span v-if="evento.lugar" class="flex items-center gap-1 text-xs text-zinc-400 dark:text-zinc-500">
                <svg class="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                {{ evento.lugar }}
              </span>
            </div>
          </div>
        </a>
      </div>

    </div>
  </section>
</template>
