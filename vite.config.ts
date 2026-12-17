import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'Vue3DraggableResizable',
      formats: ['es', 'umd'],
      fileName: (format) =>
        format === 'es'
          ? 'vue3-draggable-resizable.js'
          : 'vue3-draggable-resizable.umd.cjs'
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' },
        exports: 'named',
        // keep the css filename existing users import from README
        assetFileNames: 'Vue3DraggableResizable.[ext]'
      }
    }
  }
})
