import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Подключает React-плагин Vite для сборки приложения и Fast Refresh. */
export default defineConfig({
  plugins: [react()],
})
