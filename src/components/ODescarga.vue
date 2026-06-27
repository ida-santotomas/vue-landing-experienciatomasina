<script setup>
defineProps({
  titulo: { type: String, required: true },
  descripcion: String,
  imagen: String,
  archivos: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-zinc-50 dark:bg-zinc-900">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-center">
      <img
        v-if="imagen"
        :src="imagen"
        :alt="titulo"
        class="w-full md:w-64 shrink-0 rounded-lg object-cover shadow-sm dark:shadow-zinc-900"
      />
      <div>
        <h2 class="text-xl font-semibold text-zinc-800 dark:text-zinc-100 mb-3">{{ titulo }}</h2>
        <p v-if="descripcion" class="text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed text-sm">{{ descripcion }}</p>
        <div class="flex flex-wrap gap-3">
          <a
            v-for="(archivo, i) in archivos"
            :key="i"
            :href="archivo.url"
            :class="[
              'text-sm font-medium px-5 py-2.5 rounded transition-colors',
              archivo.tipo === 'primario'
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                : 'border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400'
            ]"
          >
            {{ archivo.texto }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
