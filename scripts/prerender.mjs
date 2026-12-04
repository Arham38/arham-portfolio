import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

async function prerender() {
  const templatePath = path.join(distDir, 'index.html')
  const template = await fs.readFile(templatePath, 'utf-8')
  const serverEntry = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
  const routes = serverEntry.prerenderRoutes ?? ['/']

  for (const route of routes) {
    const { html, head } = serverEntry.render(route)
    const cleanHead = head.replace(/\sdata-rh="true"/g, '')
    const rendered = template
      .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, cleanHead)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

    const outPath =
      route === '/'
        ? templatePath
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html')

    await fs.mkdir(path.dirname(outPath), { recursive: true })
    await fs.writeFile(outPath, rendered, 'utf-8')
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outPath)}`)
  }

  await fs.rm(ssrDir, { recursive: true, force: true })
}

prerender().catch((error) => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
