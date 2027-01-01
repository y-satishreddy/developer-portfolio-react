import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',  // Specify the base URL if needed (e.g., '/your-subdirectory/')
})
