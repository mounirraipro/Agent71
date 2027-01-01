import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { pipeline } from 'node:stream'
import { createGzip } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { pages } from './src/routes.js'
import { redirect } from './src/routeRedirects.js'
import { contact } from './server/contact.js'

const dist = fileURLToPath(new URL('./dist/',import.meta.url))
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.woff2':'font/woff2', '.woff':'font/woff', '.png':'image/png', '.webp':'image/webp',
  '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.xml':'application/xml', '.txt':'text/plain'
}

export function website({production=true, handleContact=contact}={}) {
  return createServer((req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
    const path = req.url.split('?')[0]
    if(path==='/api/contact') return handleContact(req,res)
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (redirect(req,res,production)) return
    const route = Object.hasOwn(pages,path)
    const name = route ? (path==='/'?'/index':path)+'.html' : path
    const ext = extname(name)
    // Serve only public assets and the HTML in the route table. Never browse directories.
    if(!types[ext] || (!route && ext==='.html') || !/^\/[\w./-]+$/.test(name) || name.includes('..'))
      return res.writeHead(404).end('404')
    const file = join(dist,name)
    const stat = statSync(file,{throwIfNoEntry:false})
    if (!stat?.isFile()) return res.writeHead(404).end('404')
    const compressed = /\bgzip\b/.test(req.headers['accept-encoding']||'') && /\.(html|css|js|xml|svg)$/.test(name)
    res.setHeader('Cache-Control', path.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache')
    res.setHeader('Content-Type',types[ext])
    res.setHeader('Vary','Accept-Encoding')
    if(compressed) res.setHeader('Content-Encoding','gzip')
    else res.setHeader('Content-Length',stat.size)
    if(req.method==='HEAD') return res.end()
    pipeline(createReadStream(file), ...compressed ? [createGzip()] : [], res, err=>{ if(err) res.destroy() })
  })
}

if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const preview=process.argv.includes('--preview')
  const arg=key=>process.argv.includes(key)?process.argv[process.argv.indexOf(key)+1]:null
  const port=Number(arg('--port')||process.env.PORT||(preview?4173:80))
  const host=arg('--host')||(preview?'127.0.0.1':'0.0.0.0')
  website({production:!preview}).listen(port,host,()=>console.log('Agent71 http://'+host+':'+port))
}
