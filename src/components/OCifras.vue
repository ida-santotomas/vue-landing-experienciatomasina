<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  titulo: String,
  bajada: String,
  items: { type: Array, required: true },
})

const counters = ref(props.items.map(() => 0))
const sectionRef = ref(null)

function animateTo(index, target) {
  const duration = 1800
  const start = performance.now()
  function tick(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const ease = 1 - Math.pow(1 - progress, 3)
    counters.value[index] = Math.round(ease * target)
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          props.items.forEach((item, i) => animateTo(i, item.numero))
          observer.disconnect()
        }
      })
    },
    { threshold: 0.3 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})

const colClass = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
}
</script>

<template>
  <section ref="sectionRef" class="py-10 px-6 bg-bg-light dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto rounded-2xl bg-white/80 dark:bg-zinc-800 px-10 py-12 shadow-[0_4px_24px_rgba(0,0,0,0.08),0_-2px_8px_rgba(0,0,0,0.04)]">
      <div v-if="titulo || bajada" class="mb-8 flex flex-col gap-3">
        <h2 v-if="titulo" class="font-display text-xl font-bold uppercase tracking-wide text-primary-800 dark:text-white/90">
          {{ titulo }}
        </h2>
        <p v-if="bajada" class="text-sm text-zinc-500 dark:text-white/70 leading-relaxed max-w-2xl">{{ bajada }}</p>
      </div>
      <div :class="['grid gap-4', colClass[items.length] ?? 'grid-cols-2 lg:grid-cols-4']">
        <div
          v-for="(item, i) in items"
          :key="i"
          class="bg-crema/50 dark:bg-zinc-700 rounded-custom px-6 py-8 flex flex-col items-center gap-2 text-center shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.13),0_-2px_8px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 border border-primary-100 dark:border-zinc-600"
        >
          <p class="text-5xl font-bold leading-none text-primary-700 dark:text-zinc-100 tabular-nums">
            {{ counters[i].toLocaleString('es-CL') }}
          </p>
          <p class="text-sm text-zinc-500 dark:text-zinc-300 leading-snug">{{ item.etiqueta }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
