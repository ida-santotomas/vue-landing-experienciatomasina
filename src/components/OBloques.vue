<script setup>
defineProps({
  titulo: String,
  bajada: String,
  items: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-bg-light dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto">

      <!-- Encabezado -->
      <div v-if="titulo || bajada" class="mb-8 flex flex-col gap-2 max-w-2xl">
        <div v-if="titulo" class="title-with-underline">
          <h2 class="font-display text-4xl font-bold text-primary-800 dark:text-zinc-100">{{ titulo }}</h2>
          <img src="/images/Divider.svg" alt="" class="title-underline-img" />
        </div>
        <p v-if="bajada" class="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">{{ bajada }}</p>
      </div>

      <!-- Grid de cards -->
      <div class="grid gap-4" :class="items.length === 3 ? 'grid-cols-3' : items.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'">
        <div
          v-for="(item, i) in items"
          :key="i"
          class="rounded-custom bg-white p-7 flex flex-col gap-3 shadow-sm"
        >
          <!-- Texto -->
          <div class="flex flex-col gap-2 flex-1">
            <h3 class="font-display text-xl text-primary-800 dark:text-zinc-100">{{ item.titulo }}</h3>
            <p v-if="item.descripcion" class="text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">{{ item.descripcion }}</p>
          </div>

          <!-- Botón -->
          <a
            v-if="item.url"
            :href="item.url"
            class="block w-full text-center text-sm font-semibold py-3 rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors mt-auto"
          >
            {{ item.ctaTexto ?? 'Más información' }}
          </a>
        </div>
      </div>

    </div>
  </section>
</template>
