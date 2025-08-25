import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': new URL('./src', import.meta.url).pathname,
      '@app/liveness': new URL('./src/liveness/index.tsx', import.meta.url).pathname
    }
  },
  server: { port: 5173, host: true }
})