<script setup>
import { computed } from 'vue'

const props = defineProps({
  titulo: String,
  items: { type: Array, required: true },
})

const verticales = computed(() => props.items.filter(c => !c.variante || c.variante === 'vertical'))
const horizontales = computed(() => props.items.filter(c => c.variante === 'horizontal-izquierda' || c.variante === 'horizontal-derecha'))

const shadow = 'rounded-lg overflow-hidden bg-white dark:bg-zinc-900 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]'
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto flex flex-col gap-6">

      <h2 v-if="titulo" class="text-xl font-bold uppercase tracking-wide text-zinc-700 dark:text-zinc-200">
        {{ titulo }}
      </h2>

      <!-- Verticales: imagen arriba, texto abajo -->
      <div
        v-if="verticales.length"
        class="grid gap-6"
        :class="verticales.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'"
      >
        <div v-for="(card, i) in verticales" :key="i" :class="shadow" class="flex flex-col">
          <div class="overflow-hidden shrink-0" style="height: 260px;">
            <img :src="card.imagen" :alt="card.titulo" class="w-full h-full object-cover" />
          </div>
          <div class="p-6 flex flex-col gap-3 flex-1">
            <h3 class="text-xl font-bold uppercase tracking-wide text-zinc-700 dark:text-zinc-200">{{ card.titulo }}</h3>
            <p v-if="card.descripcion" class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{{ card.descripcion }}</p>
            <ul v-if="card.links?.length" class="flex flex-col gap-1.5 mt-1">
              <li v-for="(link, j) in card.links" :key="j" class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                <a :href="link.url" class="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors flex items-center gap-1">
                  {{ link.texto }}
                  <svg class="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </li>
            </ul>
            <div v-if="card.post" class="mt-1 border-t border-zinc-100 dark:border-zinc-800 pt-3 flex flex-col gap-2">
              <a :href="card.post.url" class="text-base font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors flex items-start gap-1 leading-snug">
                {{ card.post.titulo }}
                <svg class="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
              <p class="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-4">{{ card.post.resumen }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Horizontales: imagen a un lado, texto al otro -->
      <div v-for="(card, i) in horizontales" :key="'h' + i" :class="shadow" class="flex" style="min-height:300px;">

        <!-- imagen izquierda -->
        <template v-if="card.variante === 'horizontal-izquierda'">
          <div class="w-1/2 shrink-0 overflow-hidden">
            <img :src="card.imagen" :alt="card.titulo" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1 p-8 flex flex-col justify-center gap-4">
            <h3 class="text-xl font-bold uppercase tracking-wide text-zinc-700 dark:text-zinc-200">{{ card.titulo }}</h3>
            <p v-if="card.descripcion" class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{{ card.descripcion }}</p>
            <ul v-if="card.links?.length" class="flex flex-col gap-1.5">
              <li v-for="(link, j) in card.links" :key="j" class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                <a :href="link.url" class="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors flex items-center gap-1">
                  {{ link.texto }}
                  <svg class="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </li>
            </ul>
          </div>
        </template>

        <!-- imagen derecha -->
        <template v-else-if="card.variante === 'horizontal-derecha'">
          <div class="flex-1 p-8 flex flex-col justify-center gap-4">
            <h3 class="text-xl font-bold uppercase tracking-wide text-zinc-700 dark:text-zinc-200">{{ card.titulo }}</h3>
            <p v-if="card.descripcion" class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{{ card.descripcion }}</p>
            <ul v-if="card.links?.length" class="flex flex-col gap-1.5">
              <li v-for="(link, j) in card.links" :key="j" class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                <a :href="link.url" class="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors flex items-center gap-1">
                  {{ link.texto }}
                  <svg class="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </li>
            </ul>
          </div>
          <div class="w-1/2 shrink-0 overflow-hidden">
            <img :src="card.imagen" :alt="card.titulo" class="w-full h-full object-cover" />
          </div>
        </template>

      </div>

    </div>
  </section>
</template>
