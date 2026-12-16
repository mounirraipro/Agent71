import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { pages, pageMeta } from './src/routes.js'
import fr from './src/fr.json' with { type: 'json' }

// Keep one shell per React entry while emitting independently loadable HTML files.
const shell = page => page.kind==='team' ? 'solutions.html' : 'start.html'
function marketingPages() {
  return {
    name:'agent71-pages',
    enforce:'post',
    configureServer(server) {
      server.middlewares.use((req,res,next)=>{
        const [path,query]=req.url.split('?')
        if(Object.hasOwn(pages,path)) req.url='/'+shell(pages[path])+(query?'?'+query:'')
        next()
      })
    },
    generateBundle: {
      order:'post',
      handler(_,bundle) {
        const escape = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
        for(const [path,route] of Object.entries(pages)) {
          const [title,description] = pageMeta(route,fr)
          const source = bundle[shell(route)].source.toString()
            .replace(/<title>.*?<\/title>/,'<title>'+escape(title)+' | Agent71</title>')
            .replace(/name="description" content="[^"]*"/,'name="description" content="'+escape(description)+'"')
          this.emitFile({type:'asset',fileName:path.slice(1),source})
        }
      }
    }
  }
}

export default defineConfig({
  plugins: [react(),marketingPages()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        contact: fileURLToPath(new URL('./contact.html', import.meta.url)),
        solutions: fileURLToPath(new URL('./solutions.html', import.meta.url)),
        network: fileURLToPath(new URL('./network.html', import.meta.url)),
        pricing: fileURLToPath(new URL('./pricing.html', import.meta.url)),
        start: fileURLToPath(new URL('./start.html', import.meta.url)),
        einvoicing: fileURLToPath(new URL('./einvoicing.html', import.meta.url)),
        terms: fileURLToPath(new URL('./terms.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy.html', import.meta.url)),
      },
    },
  },
})
