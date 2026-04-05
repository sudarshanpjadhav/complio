import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Default development server port
    host: '0.0.0.0', // Allow access from other devices on the network
    open: true, // Automatically open the app in the default browser
  },
  build: {
    outDir: 'build', // Output directory for the production build
    sourcemap: true, // Generate source maps for better debugging
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/styles/variables.scss";`, // Import global SCSS variables
      },
    },
  },
  resolve: {
    alias: {
      '@': '/src', // Alias for the 'src' directory
    },
  },
})
/**
 * Vite configuration for the Complio project.
 *
 * This configuration sets up the development and production build settings for the Complio application.
 *
 * @module vite.config.js
 */