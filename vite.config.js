import { defineConfig, createLogger } from 'vite'
import react from '@vitejs/plugin-react'

const logger = createLogger()
const originalWarn = logger.warn
logger.warn = (msg, options) => {
  if (typeof msg === 'string' && msg.includes('Failed to load source map')) return
  originalWarn(msg, options)
}

export default defineConfig({
  plugins: [react()],
  customLogger: logger,
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    chunkSizeWarningLimit: 1300,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) return 'three'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('react')) return 'react-vendor'
          }
        },
      },
    },
  },
})
