import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  base: '/KPE2027/',
  build: { outDir: 'dist' }
})
