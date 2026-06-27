<script setup>
import { ref } from 'vue'

defineProps({
  tabs: { type: Array, required: true },
})

const active = ref(0)
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto">
      <div class="flex border-b border-zinc-200 dark:border-zinc-800 mb-8 overflow-x-auto">
        <button
          v-for="(tab, i) in tabs"
          :key="i"
          @click="active = i"
          :class="[
            'relative shrink-0 px-5 py-3 text-sm font-medium transition-colors',
            active === i
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
          ]"
        >
          {{ tab.titulo }}
          <span
            :class="[
              'absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 transition-transform origin-left duration-250',
              active === i ? 'scale-x-100' : 'scale-x-0'
            ]"
          />
        </button>
      </div>
      <div
        v-for="(tab, i) in tabs"
        :key="i"
        v-show="active === i"
        class="prose dark:prose-invert prose-headings:font-semibold prose-headings:text-indigo-700 dark:prose-headings:text-indigo-400 prose-code:text-indigo-600 dark:prose-code:text-indigo-400"
        v-html="tab.contenido"
      />
    </div>
  </section>
</template>
