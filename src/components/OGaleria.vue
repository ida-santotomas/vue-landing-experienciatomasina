<script setup>
import { ref } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
})

const current = ref(0)

function goTo(i) { current.value = i }
function prev() {
  current.value = current.value <= 0 ? props.items.length - 1 : current.value - 1
}
function next() {
  current.value = current.value >= props.items.length - 1 ? 0 : current.value + 1
}
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto grid grid-cols-[1fr_17rem] gap-12 items-start">

      <div class="relative overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800" style="aspect-ratio: 16/9;">
        <div
          class="flex h-full transition-transform duration-500 ease-in-out"
          :style="{ transform: `translateX(-${current * 100}%)` }"
        >
          <div v-for="(item, i) in items" :key="i" class="shrink-0 w-full h-full">
            <img :src="item.imagen" :alt="item.descripcion" class="w-full h-full object-cover" />
          </div>
        </div>

        <button
          @click="prev"
          class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
          aria-label="Anterior"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          @click="next"
          class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
          aria-label="Siguiente"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div class="absolute bottom-0 inset-x-0 bg-black/50 backdrop-blur-sm px-5 pt-3 pb-4 text-center">
          <div class="flex justify-center gap-2 mb-2">
            <button
              v-for="(_, i) in items"
              :key="i"
              @click="goTo(i)"
              :class="[
                'w-2 h-2 rounded-full transition-colors',
                i === current ? 'bg-white' : 'bg-white/35'
              ]"
              :aria-label="`Imagen ${i + 1}`"
            />
          </div>
          <p class="text-white/90 text-sm leading-snug italic">
            {{ items[current].descripcion }}
          </p>
        </div>
      </div>

      <div />
    </div>
  </section>
</template>
