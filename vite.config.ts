import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/kodelab/' : '/',
  plugins: [react()],
  resolve: {
    preserveSymlinks: true,
  },
})
