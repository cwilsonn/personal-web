// Zero-dependency static server for the generated site (.output/public), used by the Playwright a11y run.
// Resolves /path to /path/index.html or /path.html, and serves 404.html with status 404 otherwise.
// Usage: node scripts/serve-static.mjs [dir] [port]
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.output/public')
const port = Number(process.argv[3] ?? process.env.PORT ?? 4173)

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)
  const base = join(root, normalize(pathname))
  if (!base.startsWith(root)) {
    res.writeHead(403).end()
    return
  }
  for (const file of [base, join(base, 'index.html'), `${base}.html`]) {
    if (await isFile(file)) {
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
      res.end(await readFile(file))
      return
    }
  }
  const notFound = join(root, '404.html')
  res.writeHead(404, { 'content-type': TYPES['.html'] })
  res.end(await isFile(notFound) ? await readFile(notFound) : 'Not found')
}).listen(port, '127.0.0.1', () => console.log(`Serving ${root} on http://127.0.0.1:${port}`))
