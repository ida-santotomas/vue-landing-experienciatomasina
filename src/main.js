import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

document.body.classList.add('ust')

const saved = localStorage.getItem('origami-theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
if (saved === 'dark' || (!saved && prefersDark)) {
  document.documentElement.classList.add('dark')
}

createApp(App).mount('#app')
