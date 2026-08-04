import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.js.org/config/
export default defineConfig({
  base: '/neuroclarity-ai/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  css: {
    postcss: {
      plugins: []
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
