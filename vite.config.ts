import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function preloadPrimaryFont(): Plugin {
  return {
    name: 'preload-primary-font',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html

      const interLatinFont = Object.keys(ctx.bundle).find((fileName) =>
        /^assets\/inter-latin-wght-normal-.*\.woff2$/.test(fileName),
      )

      if (!interLatinFont) return html

      return {
        html,
        tags: [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              href: `/${interLatinFont}`,
              crossorigin: '',
            },
            injectTo: 'head',
          },
        ],
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), preloadPrimaryFont()],
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
