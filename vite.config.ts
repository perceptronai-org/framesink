import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config aligns with Tauri's expectations for dev server port and host.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    host: true
  }
});
