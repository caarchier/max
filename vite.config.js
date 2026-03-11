import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    // Allow sw.js to be served correctly
    headers: {
      'Service-Worker-Allowed': '/',
    },
  },
  build: {
    outDir: 'dist',
    // Ensure sw.js and manifest.json are not processed
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
})
