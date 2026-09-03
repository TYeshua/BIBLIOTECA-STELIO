import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Servido em https://tyeshua.github.io/BIBLIOTECA-STELIO/
// https://vite.dev/config/
export default defineConfig({
  base: '/BIBLIOTECA-STELIO/',
  plugins: [react()],
})
