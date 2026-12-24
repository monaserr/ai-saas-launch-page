import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the built app portable (works from any static sub-path).
export default defineConfig({
  base: './',
  plugins: [react()],
});
