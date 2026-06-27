<script setup>
import { useRoute } from '../composables/useRoute.js'

defineProps({
  items: { type: Array, default: () => [] },
})

const { navigate } = useRoute()
</script>

<template>
  <nav class="bg-slate-50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800">
    <div class="max-w-6xl mx-auto px-6 h-9 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <button @click="navigate('/')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer">Inicio</button>
      <template v-for="(item, i) in items" :key="i">
        <svg class="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <button
          v-if="item.path"
          @click="navigate(item.path)"
          class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer truncate max-w-[200px]"
        >{{ item.label }}</button>
        <span v-else class="text-slate-800 dark:text-slate-200 font-medium truncate max-w-[260px]">{{ item.label }}</span>
      </template>
    </div>
  </nav>
</template>
