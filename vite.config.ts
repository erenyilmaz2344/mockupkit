import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// GitHub Pages için:
// Projenin adresi https://KULLANICI_ADI.github.io/REPO-ADI/ olacaksa
// aşağıdaki BASE_PATH değerini '/REPO-ADI/' yap.
// Örn: '/mockupkit-main/'
const BASE_PATH = process.env.NODE_ENV === 'production' ? '/mockupkit-main/' : '/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
