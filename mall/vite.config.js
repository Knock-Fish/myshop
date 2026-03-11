import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'
import path from "path"
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
  svgLoader({
    defaultImport: 'component'
  }),
  ],
  server: {
    host: '0.0.0.0',
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@styles/variables.scss" as *;`
      }
    }
  },
  resolve: {
    alias: {
      "@": resovePath("src"),
      "@views": resovePath("src/views"),
      "@comps": resovePath("src/components"),
      "@imgs": resovePath("src/assets/imgs"),
      "@utils": resovePath("src/utils"),
      "@styles": resovePath("src/assets/styles"),
      "@api": resovePath("src/api")
    }
  }
})
function resovePath(paths) {
  return path.resolve(__dirname, paths)
}
