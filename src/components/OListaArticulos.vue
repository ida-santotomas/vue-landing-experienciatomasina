<script setup>
defineProps({
  titulo: String,
  grupos: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto grid grid-cols-[1fr_17rem] gap-12 items-start">

      <div class="flex flex-col gap-10">
        <h2 v-if="titulo" class="text-xl font-bold uppercase tracking-wide text-zinc-700 dark:text-zinc-200 -mb-4">
          {{ titulo }}
        </h2>

        <template v-for="(grupo, gi) in grupos" :key="gi">

          <!-- Horizontal: imagen izquierda -->
          <div v-if="grupo.variante === 'horizontal'" class="flex flex-col gap-4">
            <article
              v-for="(item, i) in grupo.items"
              :key="i"
              class="flex overflow-hidden rounded-lg bg-white dark:bg-zinc-900 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]"
            >
              <a :href="item.url" class="shrink-0 block" style="width:220px;height:150px;">
                <img :src="item.imagen" :alt="item.titulo" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </a>
              <div class="flex flex-col justify-center gap-2 p-5 min-w-0">
                <a :href="item.url" class="text-base font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 leading-snug transition-colors">{{ item.titulo }}</a>
                <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">{{ item.resumen }}</p>
              </div>
            </article>
          </div>

          <!-- Vertical: imagen arriba -->
          <div v-else-if="grupo.variante === 'vertical'" class="grid grid-cols-3 gap-4">
            <article
              v-for="(item, i) in grupo.items"
              :key="i"
              class="flex flex-col overflow-hidden rounded-lg bg-white dark:bg-zinc-900 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]"
            >
              <a :href="item.url" class="shrink-0 block" style="height:160px;">
                <img :src="item.imagen" :alt="item.titulo" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </a>
              <div class="flex flex-col gap-2 p-4">
                <a :href="item.url" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 leading-snug transition-colors">{{ item.titulo }}</a>
                <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">{{ item.resumen }}</p>
              </div>
            </article>
          </div>

          <!-- Horizontal invertido: imagen derecha -->
          <div v-else-if="grupo.variante === 'horizontal-invertido'" class="flex flex-col gap-4">
            <article
              v-for="(item, i) in grupo.items"
              :key="i"
              class="flex overflow-hidden rounded-lg bg-white dark:bg-zinc-900 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]"
            >
              <div class="flex flex-col justify-center gap-2 p-5 min-w-0 flex-1">
                <a :href="item.url" class="text-base font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 leading-snug transition-colors">{{ item.titulo }}</a>
                <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">{{ item.resumen }}</p>
              </div>
              <a :href="item.url" class="shrink-0 block" style="width:220px;height:150px;">
                <img :src="item.imagen" :alt="item.titulo" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </a>
            </article>
          </div>

        </template>
      </div>

      <div />
    </div>
  </section>
</template>
