import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pages } from './src/routes.js'
import { redirect } from './src/routeRedirects.js'

export default defineConfig(({isSsrBuild}) => ({
  server:{fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.contact-data/**','**/*.pending.json','**/*.sent.json']}},
  appType: 'mpa',
  plugins: [react(), {
    name: 'agent71-routes',
    configureServer(server) {
      server.middlewares.use(async (req,res,next) => {
        if (redirect(req,res,false)) return
        const path = req.url.split('?')[0]
        if(path === '/api/contact') {
          const { contact } = await import('./server/contact.js')
          return contact(req,res)
        }
        if(Object.hasOwn(pages,path)) req.url = '/index.html'
        next()
      })
    }
  }],
  build: isSsrBuild ? { copyPublicDir:false, emptyOutDir:true } : {},
}))
