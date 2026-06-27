<script setup>
import { ref } from 'vue'

defineProps({
  html: { type: String, required: true },
  sidebar: { type: Object, default: null },
})

const openGroup = ref(null)

function toggle(i) {
  openGroup.value = openGroup.value === i ? null : i
}
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto grid grid-cols-[1fr_17rem] gap-12 items-start">

      <div
        class="min-w-0 prose prose-lg max-w-none dark:prose-invert
               prose-h1:text-4xl prose-h1:font-bold prose-h1:text-indigo-800 dark:prose-h1:text-indigo-300 prose-h1:mb-4 prose-h1:leading-tight
               prose-p:text-zinc-600 dark:prose-p:text-zinc-300
               prose-headings:font-semibold prose-headings:text-zinc-800 dark:prose-headings:text-zinc-100
               prose-a:text-indigo-600 dark:prose-a:text-indigo-400"
        v-html="html"
      />

      <aside v-if="sidebar" class="sticky top-6 border border-zinc-200 dark:border-zinc-700 rounded-sm overflow-hidden bg-white dark:bg-zinc-900">
        <div class="px-4 py-4 border-b border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
          <div class="flex items-start gap-2.5">
            <svg class="w-5 h-5 mt-0.5 shrink-0 text-indigo-700 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <p class="text-sm font-bold uppercase tracking-wide leading-snug text-indigo-800 dark:text-indigo-300">
              {{ sidebar.titulo }}
            </p>
          </div>
        </div>

        <nav>
          <template v-for="(item, i) in sidebar.items" :key="i">
            <template v-if="item.children">
              <button
                @click="toggle(i)"
                :class="[
                  'w-full flex items-center justify-between px-4 py-3 text-sm font-semibold transition-colors border-l-4',
                  item.active
                    ? 'border-indigo-500 text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950'
                    : 'border-transparent text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                ]"
              >
                <span>{{ item.label }}</span>
                <svg
                  :class="['w-3.5 h-3.5 text-zinc-400 transition-transform shrink-0', openGroup === i ? 'rotate-180' : '']"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div v-show="openGroup === i">
                <a
                  v-for="(sub, j) in item.children"
                  :key="j"
                  :href="sub.href"
                  class="flex items-center gap-2 pl-8 pr-4 py-2.5 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border-b border-zinc-100 dark:border-zinc-800"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600 shrink-0" />
                  {{ sub.label }}
                </a>
              </div>
            </template>

            <a
              v-else
              :href="item.href"
              :class="[
                'flex items-center px-4 py-3 text-sm font-semibold transition-colors border-l-4 border-b border-zinc-100 dark:border-zinc-800',
                item.active
                  ? 'border-l-indigo-500 text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950'
                  : 'border-l-transparent text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              ]"
            >
              {{ item.label }}
            </a>
          </template>
        </nav>
      </aside>

    </div>
  </section>
</template>
