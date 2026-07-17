<script setup>
defineProps({
  titulo: String,
  items: { type: Array, required: true },
})

function formatFecha(iso) {
  return new Date(iso).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <section class="py-14 px-6 bg-bg-light dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto">
      <div v-if="titulo" class="title-with-underline mb-8">
        <h2 class="font-display text-4xl font-semibold text-primary-800 dark:text-zinc-100">
          {{ titulo }}
        </h2>
        <img src="/images/Divider.svg" alt="" class="title-underline-img" />
      </div>

      <div v-if="items.length === 1" class="flex gap-6 bg-white/80 dark:bg-zinc-800 rounded-custom overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]">
        <img :src="items[0].imagen" :alt="items[0].titulo" class="w-72 shrink-0 object-cover" />
        <div class="p-6 flex flex-col justify-center">
          <p v-if="items[0].fecha" class="text-xs text-zinc-400 dark:text-zinc-500 mb-2">{{ formatFecha(items[0].fecha) }}</p>
          <h3 class="font-display font-semibold text-xl text-primary-800 dark:text-zinc-100 mb-3">{{ items[0].titulo }}</h3>
          <p class="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-4">{{ items[0].resumen }}</p>
           <a :href="items[0].url" class="self-start text-cta-500 dark:text-cta-500 text-sm font-medium hover:underline">
            Leer más →
          </a>
        </div>
      </div>

      <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="(item, i) in items"
          :key="i"
          :href="item.url"
          class="group bg-white/80 dark:bg-zinc-900 rounded-custom overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]"
        >
          <img :src="item.imagen" :alt="item.titulo" class="w-full h-44 object-cover" />
          <div class="p-5">
            <p v-if="item.fecha" class="text-xs text-zinc-400 dark:text-zinc-500 mb-1">{{ formatFecha(item.fecha) }}</p>
            <h3 class="font-display font-medium text-xl text-primary-800 dark:text-zinc-100 leading-snug mb-2 group-hover:text-cta-500 dark:group-hover:text-cta-500 transition-colors">
              {{ item.titulo }}
            </h3>
            <p class="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-3">{{ item.resumen }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
