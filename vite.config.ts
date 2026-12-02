import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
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

/**
 * `virtual:image-manifest` lists every file in public/images, so the site can
 * hide photo and video slots whose file has not been added yet. Adding or
 * removing a file while `npm run dev` is running reloads the page.
 */
const imageManifest = (): Plugin => {
  const id = 'virtual:image-manifest'
  const resolved = '\0' + id
  const dir = resolve(__dirname, 'public/images')
  const list = (d: string): string[] =>
    existsSync(d)
      ? readdirSync(d).flatMap((f) => {
          const p = join(d, f)
          if (statSync(p).isDirectory()) return list(p)
          return /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(f) ? ['/images/' + relative(dir, p).split('\\').join('/')] : []
        })
      : []
  return {
    name: 'image-manifest',
    resolveId: (s) => (s === id ? resolved : undefined),
    load: (s) => (s === resolved ? `export default ${JSON.stringify(list(dir))}` : undefined),
    configureServer(server) {
      server.watcher.add(dir)
      const refresh = (file: string) => {
        if (!file.startsWith(dir)) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), previewPrerendered(), imageManifest()],
})
