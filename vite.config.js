import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const pages = ['about', 'performances', 'gallery', 'drum-kit', 'contact', 'christmas']

export default defineConfig({
  appType: 'mpa',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', ...pages.map((p) => `${p}/index.html`)],
    },
  },
})
