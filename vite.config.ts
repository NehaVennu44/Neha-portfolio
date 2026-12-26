import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(({ mode }) => {
  // `npm run build:single` bundles everything into one HTML file for quick sharing.
  const single = mode === 'single';

  return {
    // Relative, so the shared file finds the resume next to it
    base: single ? './' : '/',
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: { outDir: single ? 'dist-single' : 'dist', chunkSizeWarningLimit: 700 },
  };
});
