import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/ShopEase_REACT/',
  plugins: [react()],
  test: {
    // Vitest config for unit/integration testing
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.js',
  },
})
