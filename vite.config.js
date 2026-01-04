import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    proxy: {
      // Proxy API requests to Cashfree to bypass CORS locally
      '/api/cashfree': {
        target: 'https://api.cashfree.com/pg',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/cashfree/, ''),
        secure: true
      }
    }
  }
})