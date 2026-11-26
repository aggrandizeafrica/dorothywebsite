import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * `vite preview` falls back to the home page for /about instead of serving the
 * prerendered /about/index.html. Static hosts (Netlify, Vercel, Cloudflare
 * Pages…) serve the directory index, so mirror that behaviour locally.
 */
const previewPrerendered = (): Plugin => ({
  name: 'preview-prerendered-routes',
  configurePreviewServer(server) {
    const dist = resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, _res, next) => {
      const [path, query = ''] = (req.url ?? '/').split('?')
      if (!path.endsWith('/') && !path.includes('.')) {
        if (existsSync(resolve(dist, `.${path}/index.html`))) req.url = `${path}/index.html${query && `?${query}`}`
        else req.url = `/404.html`
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), previewPrerendered()],
})
