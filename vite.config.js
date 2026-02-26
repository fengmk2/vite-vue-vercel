import { defineConfig } from 'vite-plus'
import vue from '@vitejs/plugin-vue'
import { playwright } from 'vite-plus/test/browser-playwright'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    exclude: ['playwright', 'playwright-core', 'fsevents'],
  },
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
  },
})
