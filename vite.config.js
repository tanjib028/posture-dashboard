import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths so the build also works under a GitHub Pages subfolder.
  base: './',
  plugins: [react()],
})
