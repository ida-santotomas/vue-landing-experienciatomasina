<script setup>
import OBreadcrumb from '../components/OBreadcrumb.vue'
import OMiniHero from '../components/OMiniHero.vue'
import OColapsables from '../components/OColapsables.vue'
</script>

<template>
  <OBreadcrumb :items="[{ label: 'Contacto' }]" />
  <OMiniHero imagen="https://picsum.photos/id/1040/1440/300" alt="Contacto" />

  <section class="py-16 bg-white dark:bg-zinc-950">
    <div class="max-w-6xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12">

        <div class="lg:col-span-3">
          <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Escríbenos</h2>
          <p class="text-slate-500 dark:text-slate-400 mb-8">Te responderemos dentro de las próximas 24 horas hábiles.</p>

          <form class="flex flex-col gap-5" @submit.prevent>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Correo electrónico</label>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Organización <span class="text-slate-400 font-normal">(opcional)</span></label>
              <input
                type="text"
                placeholder="Nombre de tu empresa u organización"
                class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Asunto</label>
              <select
                class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                <option value="">Selecciona un tema</option>
                <option>Consulta general</option>
                <option>Soporte técnico</option>
                <option>Propuesta de colaboración</option>
                <option>Información comercial</option>
                <option>Otro</option>
              </select>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Mensaje</label>
              <textarea
                rows="5"
                placeholder="Cuéntanos en qué podemos ayudarte..."
                class="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
              ></textarea>
            </div>

            <div class="flex items-center gap-3">
              <input id="privacidad" type="checkbox" class="w-4 h-4 rounded accent-indigo-600" />
              <label for="privacidad" class="text-sm text-slate-500 dark:text-slate-400">
                Acepto el tratamiento de mis datos según la <a href="#" class="text-indigo-600 dark:text-indigo-400 underline underline-offset-2">política de privacidad</a>.
              </label>
            </div>

            <div>
              <button
                type="submit"
                class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-8 py-3 text-sm transition-colors duration-200 cursor-pointer"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>

        <div class="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h3 class="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">Información de contacto</h3>
            <div class="flex flex-col gap-4">
              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">Correo electrónico</p>
                  <a href="mailto:contacto@origami.dev" class="text-sm text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400">contacto@origami.dev</a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">Teléfono</p>
                  <p class="text-sm text-slate-700 dark:text-slate-300">+56 2 2345 6789</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">Dirección</p>
                  <p class="text-sm text-slate-700 dark:text-slate-300">Av. Providencia 1234, Piso 8<br>Providencia, Santiago</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">Horario de atención</p>
                  <p class="text-sm text-slate-700 dark:text-slate-300">Lunes a viernes, 9:00 a 18:00 hrs</p>
                </div>
              </div>
            </div>
          </div>

          <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-56">
            <div class="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <div class="text-center">
                <svg class="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p class="text-xs text-slate-400 dark:text-slate-500">Mapa de ubicación</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <OColapsables
    titulo="Preguntas frecuentes"
    :items="[
      { pregunta: '¿Cuánto tardan en responder los mensajes enviados por este formulario?', respuesta: 'Respondemos todos los mensajes dentro de las 24 horas hábiles siguientes. Si tu consulta es urgente, te recomendamos llamarnos directamente.' },
      { pregunta: '¿Ofrecen demos o presentaciones del sistema?', respuesta: 'Sí. Podemos agendar una demo de 30 minutos adaptada a tu contexto organizacional. Solo indícalo en el campo de mensaje y te contactamos para coordinar.' },
      { pregunta: '¿Puedo solicitar una propuesta personalizada?', respuesta: 'Por supuesto. Contamos con planes adaptados a distintos tamaños de organización y necesidades específicas. Completa el formulario con tus requerimientos principales y preparamos una propuesta a medida.' },
      { pregunta: '¿Trabajan con organizaciones fuera de Chile?', respuesta: 'Sí. Tenemos clientes en varios países de América Latina. El servicio es completamente remoto y coordinamos en horario de la zona horaria del cliente.' },
      { pregunta: '¿Tienen representantes en otras ciudades?', respuesta: 'Nuestra oficina principal está en Santiago, pero contamos con colaboradores y aliados en otras ciudades. Consúltanos directamente si necesitas atención presencial.' },
    ]"
  />
</template>
