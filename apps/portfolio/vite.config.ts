import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import Fonts from 'unplugin-fonts/vite';

// https://vite.dev/config/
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
});
