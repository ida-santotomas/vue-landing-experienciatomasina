<script setup>
defineProps({
  titulo: String,
  items: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-primary-50/30 dark:bg-zinc-900">
    <div class="max-w-6xl mx-auto">
      <div v-if="titulo" class="title-with-underline mb-8">
        <h2 class="font-display text-4xl font-semibold text-primary-800 dark:text-zinc-100">
          {{ titulo }}
        </h2>
        <img src="/images/Divider.svg" alt="" class="title-underline-img" />
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="(item, i) in items"
          :key="i"
          :href="item.url"
          class="group bg-white dark:bg-zinc-800 rounded-custom overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_-2px_8px_rgba(0,0,0,0.2)]"
        >
          <div class="relative overflow-hidden">
            <img
              :src="item.imagen"
              :alt="item.titulo"
              class="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-400"
            />
            <span class="absolute top-3 left-3 bg-primary-600 dark:bg-primary-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              {{ item.area }}
            </span>
          </div>
          <div class="p-5">
            <h3 class="font-display font-medium text-xl text-primary-800 dark:text-zinc-100 group-hover:text-cta-500 dark:group-hover:text-cta-500 transition-colors">
              {{ item.titulo }}
            </h3>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
