<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  titulo: String,
  items: { type: Array, required: true },
})

const visible = 3
const current = ref(0)
const maxIndex = computed(() => props.items.length - visible)
let timer = null

function goTo(i) {
  current.value = Math.max(0, Math.min(i, maxIndex.value))
  resetTimer()
}
function prev() {
  current.value = current.value <= 0 ? maxIndex.value : current.value - 1
}
function next() {
  current.value = current.value >= maxIndex.value ? 0 : current.value + 1
}
function resetTimer() {
  clearInterval(timer)
  timer = setInterval(next, 6000)
}

onMounted(() => resetTimer())
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="py-16 bg-primary-50/50 dark:bg-zinc-900 px-6">
    <div class="max-w-6xl mx-auto">
      <div v-if="titulo" class="title-with-underline text-center mb-10">
        <h2 class="font-display text-4xl font-semibold text-primary-800 dark:text-zinc-100">
          {{ titulo }}
        </h2>
        <img src="/images/Divider.svg" alt="" class="title-underline-img" />
      </div>

      <div class="relative">
        <div class="overflow-hidden">
          <div
            class="flex transition-transform duration-500 ease-in-out"
            :style="{ transform: `translateX(-${current * (100 / visible)}%)` }"
          >
            <div
              v-for="(item, i) in items"
              :key="i"
              class="shrink-0 px-3"
              :style="{ width: `${100 / visible}%` }"
            >
              <div class="h-full bg-white dark:bg-zinc-800 rounded-custom p-6 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]">
                <p class="text-zinc-500 dark:text-zinc-300 leading-relaxed italic mb-6 text-sm">"{{ item.texto }}"</p>
                <div class="flex items-center gap-3">
                  <img
                    :src="item.imagen"
                    :alt="item.nombre"
                    class="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <p class="font-medium text-primary-800 dark:text-zinc-100 text-sm">{{ item.nombre }}</p>
                    <p class="text-xs text-zinc-400 dark:text-zinc-500">{{ item.carrera }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          @click="prev"
          class="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 border border-primary-200 dark:border-zinc-700 shadow-sm hover:border-primary-400 dark:hover:border-primary-500 text-zinc-500 dark:text-zinc-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          aria-label="Anterior"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          @click="next"
          class="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 border border-primary-200 dark:border-zinc-700 shadow-sm hover:border-primary-400 dark:hover:border-primary-500 text-zinc-500 dark:text-zinc-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          aria-label="Siguiente"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div class="flex justify-center gap-2 mt-8">
        <button
          v-for="i in maxIndex + 1"
          :key="i"
          @click="goTo(i - 1)"
          :class="[
            'w-2 h-2 rounded-full transition-colors',
            (i - 1) === current ? 'bg-primary-600 dark:bg-primary-400' : 'bg-primary-200 dark:bg-zinc-600'
          ]"
          :aria-label="`Posición ${i}`"
        />
      </div>
    </div>
  </section>
</template>
