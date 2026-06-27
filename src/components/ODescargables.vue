<script setup>
defineProps({
  titulo: String,
  items: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto">
      <h2 v-if="titulo" class="text-2xl font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
        {{ titulo }}
      </h2>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="(item, i) in items"
          :key="i"
          :href="item.url"
          class="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)] transition-all group"
        >
          <div class="w-9 h-9 flex items-center justify-center bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-md shrink-0">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h4a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div class="min-w-0">
            <p class="text-sm font-medium text-zinc-800 dark:text-zinc-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {{ item.titulo }}
            </p>
            <p class="text-xs text-zinc-400 dark:text-zinc-500">{{ item.tipo }} · {{ item.peso }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
