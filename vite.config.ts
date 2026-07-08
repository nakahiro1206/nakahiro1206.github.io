import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // wasm(), topLevelAwait(),
    react(),
    vanillaExtractPlugin()
  ],
  base: "/",
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@a2a': path.resolve(__dirname, './a2a'),
    },
  }
})
