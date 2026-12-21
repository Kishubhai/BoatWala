import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const nativeApps = ['rider', 'captain']

export default defineConfig(({ mode }) => {
  const native = nativeApps.includes(mode)
  return {
    plugins: [react(), tailwindcss()],
    define: native ? { 'import.meta.env.VITE_APP': JSON.stringify(mode) } : {},
    base: native ? './' : '/',
    server: { watch: { ignored: ['**/mobile/**'] } },
    build: { outDir: native ? `mobile/${mode}/www` : 'dist' },
  }
})
