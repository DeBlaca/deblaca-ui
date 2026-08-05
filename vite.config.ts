/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { resolve } from 'node:path'

// Library build: emits ESM + CJS bundles and rolled-up .d.ts.
// All runtime deps (react, radix, cva, etc.) are externalized so consumers
// dedupe them. Component CSS is compiled separately via `npm run build:css`
// (Tailwind CLI) because components ship Tailwind classes, not imported CSS.
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src'],
      exclude: ['src/**/*.stories.tsx'],
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rollupOptions: {
      external: (id) =>
        /^react($|\/)/.test(id) ||
        /^react-dom($|\/)/.test(id) ||
        /^@radix-ui\//.test(id) ||
        ['class-variance-authority', 'clsx', 'tailwind-merge', 'lucide-react', 'sonner'].some(
          (d) => id === d || id.startsWith(d + '/'),
        ),
      output: {
        globals: { react: 'React', 'react-dom': 'ReactDOM' },
      },
    },
    sourcemap: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.stories.tsx',
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/test/**',
        'src/index.ts',
      ],
    },
  },
})
