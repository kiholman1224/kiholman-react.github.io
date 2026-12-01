import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths so the build works inside a subfolder of the github.io site.
  base: './',
  build: { chunkSizeWarningLimit: 700 },
  plugins: [react()],
})
