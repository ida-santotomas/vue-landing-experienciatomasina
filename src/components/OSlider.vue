<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  slides: { type: Array, required: true },
})

const current = ref(0)
let timer = null

function goTo(i) {
  current.value = i
  resetTimer()
}
function next() {
  current.value = (current.value + 1) % props.slides.length
}
function resetTimer() {
  clearInterval(timer)
  if (props.slides.length > 1) timer = setInterval(next, 6000)
}

onMounted(() => resetTimer())
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="relative overflow-hidden w-full bg-slate-100" style="min-height: 70vh;">

    <!-- Slides -->
    <div
      class="flex h-full transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(-${current * 100}%)` }"
    >
      <div
        v-for="(slide, i) in slides"
        :key="i"
        class="shrink-0 w-full relative"
        style="min-height: 70vh;"
      >
        <!-- Imagen de fondo -->
        <img
          :src="slide.imagen"
          :alt="slide.titulo"
          class="absolute inset-0 w-full h-full object-cover"
        />

        <!-- Panel full-width, alto completo -->
        <div
          class="absolute inset-0 flex items-center"
          style="background: rgba(0,0,0,0.58); backdrop-filter: blur(2px);"
        >
          <!-- Texto alineado al borde izquierdo del max-w-6xl, contenido a ~50% -->
          <div class="flex flex-col gap-6" style="padding-left: max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem)); max-width: 56rem;">
            <h1
              class="font-black leading-none tracking-tight"
              style="font-size: clamp(2.8rem, 4.5vw, 5rem); background: linear-gradient(135deg, #a78bfa 0%, #e879f9 50%, #fb923c 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"
            >
              {{ slide.titulo }}
            </h1>

            <p v-if="slide.subtitulo" class="text-base leading-relaxed text-white/80">
              {{ slide.subtitulo }}
            </p>

            <a
              v-if="slide.cta"
              :href="slide.cta.url"
              class="self-start text-sm font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-all hover:bg-white/20"
              style="border: 2px solid rgba(255,255,255,0.4); color: #fff;"
            >
              {{ slide.cta.texto }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Dots -->
    <div v-if="slides.length > 1" class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
      <button
        v-for="(_, i) in slides"
        :key="i"
        @click="goTo(i)"
        :class="['rounded-full transition-all duration-300', i === current ? 'w-6 h-2.5' : 'w-2.5 h-2.5']"
        :style="i === current ? 'background:rgba(255,255,255,0.9);' : 'background:rgba(255,255,255,0.35);'"
        :aria-label="`Ir al slide ${i + 1}`"
      />
    </div>

  </section>
</template>
