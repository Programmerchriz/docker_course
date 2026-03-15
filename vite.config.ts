import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,
    watch: {
      usePolling: true
    },
    hmr: { clientPort: 5173 },
    port: 5173
  },
  
  plugins: [react()]
})
