import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  // Build for older phones too (iPhone 6s/7 on iOS 15, older Android Chrome)
  build: { chunkSizeWarningLimit: 1000, target: ['es2019', 'safari13', 'chrome80'], cssTarget: ['safari13', 'chrome80'] },
});
