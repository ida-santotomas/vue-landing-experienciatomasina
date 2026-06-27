<script setup>
defineProps({
  titulo: String,
  items: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-zinc-50 dark:bg-zinc-900">
    <div class="max-w-6xl mx-auto">
      <h2 v-if="titulo" class="text-2xl font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
        {{ titulo }}
      </h2>
      <div class="space-y-2">
        <details
          v-for="(item, i) in items"
          :key="i"
          class="group bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg"
        >
          <summary class="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
            <span class="font-medium text-zinc-800 dark:text-zinc-100">{{ item.pregunta }}</span>
            <svg
              class="w-4 h-4 text-indigo-500 dark:text-indigo-400 shrink-0 transition-transform group-open:rotate-180"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div class="px-5 pb-5 pt-1 text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-100 dark:border-zinc-700 text-sm">
            {{ item.respuesta }}
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
