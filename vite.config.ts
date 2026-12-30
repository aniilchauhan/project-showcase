import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { pages } from './plugins/pages';

export default defineConfig({
  plugins: [react(), tailwindcss(), pages()],
});
