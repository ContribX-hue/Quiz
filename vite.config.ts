import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'], // Optional: only keep if lucide-react causes issues in dev
  },
  build: {
    sourcemap: true, // Helpful for debugging production builds
  },
  server: {
    open: true, // Automatically opens in the browser when you run `vite`
    port: 5173, // Default port — can be changed
  },
});
