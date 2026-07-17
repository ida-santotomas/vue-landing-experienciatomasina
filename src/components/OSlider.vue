<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  slides: { type: Array, required: true },
})

const current = ref(0)
const sliderRef = ref(null)
const animKey = ref(0)
const scrolled = ref(false)
let timer = null

function goTo(i) {
  current.value = i
  animKey.value++
  resetTimer()
}
function next() {
  current.value = (current.value + 1) % props.slides.length
  animKey.value++
}
function resetTimer() {
  clearInterval(timer)
  if (props.slides.length > 1) timer = setInterval(next, 6000)
}

function onScroll() {
  scrolled.value = window.scrollY > 80
}

const tituloLineas = computed(() => {
  const html = props.slides[current.value]?.titulo ?? ''
  return html.split('<br>')
})

watch(current, (val) => {
  if (sliderRef.value) {
    sliderRef.value.style.setProperty('--slide-index', val)
  }
})

onMounted(() => {
  if (sliderRef.value) {
    sliderRef.value.style.setProperty('--slide-index', 0)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  resetTimer()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  clearInterval(timer)
})
</script>

<template>
  <section class="relative overflow-hidden w-full bg-bg-light h-[calc(100vh-119px)]">

    <!-- Slides -->
    <div
      ref="sliderRef"
      class="slider-track flex h-full transition-transform duration-700 ease-in-out"
    >
      <div
        v-for="(slide, i) in slides"
        :key="i"
        class="shrink-0 w-full relative flex items-center h-full"
      >
        <!-- Texto centrado -->
        <div class="w-full max-w-6xl mx-auto flex flex-col items-center text-center gap-6 px-6">
          <h1
            :key="animKey"
            class="font-display font-black leading-none tracking-tight text-primary-900 text-[clamp(1rem,9.7vw,10rem)]"
          >
            <span
              v-for="(linea, idx) in tituloLineas"
              :key="idx"
              v-html="linea"
              class="block animate-fade-up transition-all duration-500 ease-in-out"
              :class="[
                scrolled ? 'opacity-0 -translate-y-8' : 'opacity-100 translate-y-0',
                idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : 'delay-300'
              ]"
            ></span>
          </h1>
        </div>
      </div>
    </div>

    <!-- Dots -->
    <div v-if="slides.length > 1" class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
      <button
        v-for="(_, i) in slides"
        :key="i"
        @click="goTo(i)"
        :class="['rounded-full transition-all duration-300', i === current ? 'w-6 h-2.5 bg-primary-500' : 'w-2.5 h-2.5 bg-primary-300']"
        :aria-label="`Ir al slide ${i + 1}`"
      />
    </div>

  </section>
</template>
