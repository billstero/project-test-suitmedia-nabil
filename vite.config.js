import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API requests to avoid CORS
      '/api': {
        target: 'https://suitmedia-backend.suitdev.com',
        changeOrigin: true,
        secure: false,
      },
      // Proxy image assets to avoid ERR_BLOCKED_BY_ORB
      '/storage': {
        target: 'https://assets.suitdev.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});