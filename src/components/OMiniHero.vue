<script setup>
defineProps({
  imagen: { type: String, required: true },
  alt: { type: String, default: '' },
})
</script>

<template>
  <div class="max-w-6xl mx-auto my-5">
    <div class="w-full overflow-hidden rounded-xl" style="height: 300px;">
      <img :src="imagen" :alt="alt" class="w-full h-full object-cover" />
    </div>
  </div>
</template>
