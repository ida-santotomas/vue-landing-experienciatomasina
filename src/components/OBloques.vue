<script setup>
defineProps({
  titulo: String,
  bajada: String,
  items: { type: Array, required: true },
})

const iconos = {
  estrella: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  escudo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  rayo: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  grafico: 'M18 20V10M12 20V4M6 20v-6',
  engranaje: 'M12 15a3 3 0 100-6 3 3 0 000 6zm6.32-1.45a6.07 6.07 0 000-3.1l2.13-1.23a.5.5 0 00.17-.68l-2-3.46a.5.5 0 00-.61-.22l-2.52 1.01a6.1 6.1 0 00-2.68-1.55L12.5 2.05A.5.5 0 0012 1.55h-4a.5.5 0 00-.5.43l-.38 2.68a6.1 6.1 0 00-2.68 1.55L1.96 5.2a.5.5 0 00-.61.22l-2 3.46a.5.5 0 00.17.68l2.13 1.23a6.07 6.07 0 000 3.1L-.35 15.12a.5.5 0 00-.17.68l2 3.46a.5.5 0 00.61.22l2.52-1.01a6.1 6.1 0 002.68 1.55l.38 2.68a.5.5 0 00.5.43h4a.5.5 0 00.5-.43l.38-2.68a6.1 6.1 0 002.68-1.55l2.52 1.01a.5.5 0 00.61-.22l2-3.46a.5.5 0 00-.17-.68l-2.13-1.23z',
  mapa: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
  personas: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
}
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto">

      <!-- Encabezado -->
      <div v-if="titulo || bajada" class="mb-8 flex flex-col gap-2 max-w-2xl">
        <h2 v-if="titulo" class="text-3xl font-bold text-slate-800 dark:text-zinc-100">{{ titulo }}</h2>
        <p v-if="bajada" class="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{{ bajada }}</p>
      </div>

      <!-- Grid de cards -->
      <div class="grid gap-4" :class="items.length === 3 ? 'grid-cols-3' : items.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'">
        <div
          v-for="(item, i) in items"
          :key="i"
          class="rounded-xl p-7 flex flex-col gap-4"
          :class="item.acento
            ? 'bg-indigo-700 dark:bg-indigo-800 text-white'
            : 'bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800'"
        >
          <!-- Icono (solo cards sin acento) -->
          <div v-if="!item.acento && item.icono" class="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center shrink-0">
            <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="iconos[item.icono] ?? iconos.estrella" />
            </svg>
          </div>

          <!-- Texto -->
          <div class="flex flex-col gap-2 flex-1">
            <h3 class="text-xl font-bold" :class="item.acento ? 'text-white' : 'text-slate-800 dark:text-zinc-100'">{{ item.titulo }}</h3>
            <p v-if="item.descripcion" class="text-sm leading-relaxed" :class="item.acento ? 'text-white/75' : 'text-zinc-500 dark:text-zinc-400'">{{ item.descripcion }}</p>
          </div>

          <!-- Botón -->
          <a
            v-if="item.url"
            :href="item.url"
            class="self-start text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            :class="item.acento
              ? 'bg-white text-indigo-700 hover:bg-indigo-50'
              : 'border border-slate-700 dark:border-zinc-600 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'"
          >
            {{ item.ctaTexto ?? 'Más información' }}
          </a>
        </div>
      </div>

    </div>
  </section>
</template>
