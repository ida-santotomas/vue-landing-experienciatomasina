import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), vue()],
  server: {
    port: 4000,
    historyApiFallback: true,
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
