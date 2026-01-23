import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Fixes warning: "outDir ... is not inside project root and will not be emptied"
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('firebase')) return 'firebase';
            if (id.includes('@mui') || id.includes('@emotion')) return 'mui';
            if (id.includes('react')) return 'react-vendor';
            return 'vendor';
          }
        },
      },
    },
    // Increases the warning limit to 1000 kB to reduce noise
    chunkSizeWarningLimit: 1000,
  },
});