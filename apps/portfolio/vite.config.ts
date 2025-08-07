import path from 'path';
import { defineConfig } from 'vite';
import Fonts from 'unplugin-fonts/vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [
    react(),

    Fonts({
      google: {
        display: 'swap',
        preconnect: false,
        injectTo: 'head-prepend',
        preconnectUrl: 'https://fonts.gstatic.com',
        families: [
          {
            name: 'Geist',
            defer: true,
            styles: 'ital,wght@0,100..900;1,100..900',
          },
          {
            name: 'Geist Mono',
            defer: true,
            styles: 'ital,wght@0,100..900;1,100..900',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
