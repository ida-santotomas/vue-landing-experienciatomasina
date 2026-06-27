<script setup>
defineProps({
  titulo: String,
  items: { type: Array, required: true },
})
</script>

<template>
  <section class="py-14 px-6 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto flex flex-col gap-10">

      <h2 v-if="titulo" class="text-2xl font-bold text-slate-800 dark:text-zinc-100">{{ titulo }}</h2>

      <template v-for="(grupo, gi) in items" :key="gi">

        <!-- MINI -->
        <div v-if="grupo.variante === 'mini'" class="flex flex-col gap-3">
          <p v-if="grupo.label" class="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">{{ grupo.label }}</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <a
              v-for="(p, i) in grupo.personas"
              :key="i"
              :href="p.url ?? '#'"
              class="flex items-center gap-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-sm transition-all group"
            >
              <img
                v-if="p.imagen"
                :src="p.imagen"
                :alt="p.nombre"
                class="w-9 h-9 rounded-full object-cover shrink-0"
              />
              <div v-else class="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center shrink-0 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                {{ p.nombre.charAt(0) }}
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-zinc-800 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">{{ p.nombre }}</p>
                <p v-if="p.cargo" class="text-xs text-zinc-400 dark:text-zinc-500 truncate">{{ p.cargo }}</p>
              </div>
            </a>
          </div>
        </div>

        <!-- MEDIUM -->
        <div v-else-if="grupo.variante === 'medium'" class="flex flex-col gap-3">
          <p v-if="grupo.label" class="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">{{ grupo.label }}</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <div
              v-for="(p, i) in grupo.personas"
              :key="i"
              class="rounded-xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.06),0_-2px_8px_rgba(0,0,0,0.03)] flex flex-col"
            >
              <div class="overflow-hidden" style="height:180px;">
                <img v-if="p.imagen" :src="p.imagen" :alt="p.nombre" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                <div v-else class="w-full h-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-3xl">
                  {{ p.nombre.charAt(0) }}
                </div>
              </div>
              <div class="p-4 flex flex-col gap-2 flex-1">
                <a :href="p.url ?? '#'" class="text-sm font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug">{{ p.nombre }}</a>
                <p v-if="p.cargo" class="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{{ p.cargo }}</p>
                <p v-if="p.bio" class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">{{ p.bio }}</p>
                <div class="flex items-center gap-3 mt-auto pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <a v-if="p.email" :href="'mailto:' + p.email" class="text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Email">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </a>
                  <a v-if="p.linkedin" :href="p.linkedin" class="text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="LinkedIn">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a v-if="p.twitter" :href="p.twitter" class="text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="X / Twitter">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a :href="p.url ?? '#'" class="ml-auto text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium transition-colors">Ver perfil →</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- BIG -->
        <div v-else-if="grupo.variante === 'big'" class="flex flex-col gap-4">
          <p v-if="grupo.label" class="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">{{ grupo.label }}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div
              v-for="(p, i) in grupo.personas"
              :key="i"
              class="flex gap-6 rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-[0_4px_16px_rgba(0,0,0,0.07),0_-2px_8px_rgba(0,0,0,0.04)]"
            >
              <div class="shrink-0 overflow-hidden rounded-xl" style="width:110px;height:130px;">
                <img v-if="p.imagen" :src="p.imagen" :alt="p.nombre" class="w-full h-full object-cover" />
                <div v-else class="w-full h-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-3xl">
                  {{ p.nombre.charAt(0) }}
                </div>
              </div>
              <div class="flex flex-col gap-2 flex-1 min-w-0">
                <div>
                  <a :href="p.url ?? '#'" class="text-base font-bold text-slate-800 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug block">{{ p.nombre }}</a>
                  <p v-if="p.cargo" class="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">{{ p.cargo }}</p>
                  <p v-if="p.area" class="text-xs text-zinc-400 dark:text-zinc-500">{{ p.area }}</p>
                </div>
                <p v-if="p.bio" class="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-4">{{ p.bio }}</p>
                <div class="flex items-center gap-3 mt-auto pt-2 border-t border-zinc-100 dark:border-zinc-800 flex-wrap">
                  <a v-if="p.email" :href="'mailto:' + p.email" class="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    {{ p.email }}
                  </a>
                  <div class="flex items-center gap-2 ml-auto">
                    <a v-if="p.linkedin" :href="p.linkedin" class="text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                    <a v-if="p.twitter" :href="p.twitter" class="text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <a :href="p.url ?? '#'" class="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium transition-colors">Ver perfil →</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </template>
    </div>
  </section>
</template>
