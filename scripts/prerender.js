import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages } from '../src/routes.js'
import { render } from '../.vite/ssr/render.js'

const base = 'https://agent71.ma'
const template = await readFile('dist/index.html','utf8')
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const publisher = {
  '@type':'Organization', '@id':'https://hikaritech.ma/fr#organization',
  name:'HikariTech', url:'https://hikaritech.ma/fr', email:'contact@agent71.ma',
  logo:'https://hikaritech.ma/images/hikaritech-logo-color-transparent.png'
}
const graph = {
  '@context':'https://schema.org', '@graph':[publisher, {
    '@type':'SoftwareApplication', name:'Agent71', url:base+'/', applicationCategory:'BusinessApplication',
    operatingSystem:'Web', inLanguage:'fr', image:base+'/agent71-icon.png', publisher:{'@id':publisher['@id']}
  }]
}
function head(path,title,description) {
  const url = base+path
  const image = base+'/art/casablanca.webp'
  const tags = [
    '<title>'+escape(title)+'</title>',
    '<meta name="description" content="'+escape(description)+'">',
    '<link rel="canonical" href="'+url+'">',
  ]
  const shared = {title, description, image}
  const openGraph = {...shared, url, type:'website', site_name:'Agent71', locale:'fr_MA'}
  for (const [key,value] of Object.entries(openGraph))
    tags.push('<meta property="og:'+key+'" content="'+escape(value)+'">')
  for (const [key,value] of Object.entries({...shared,card:'summary_large_image'}))
    tags.push('<meta name="twitter:'+key+'" content="'+escape(value)+'">')
  if (path==='/') tags.push('<script type="application/ld+json">'+JSON.stringify(graph)+'</script>')
  return tags.join('\n    ')
}

// Last site-wide copy and navigation update. Individual articles can override this date.
const siteUpdated = '2027-01-01'
const urls = [], titles = new Set(), descriptions = new Set()
for (const path of Object.keys(pages)) {
  const {html,meta:[title,description]} = await render(path)
  if (!title || !description || title.length>=60 || description.length>=155 ||
      titles.has(title) || descriptions.has(description)) throw Error('Invalid or duplicate metadata '+path+' '+title+' / '+description)
  titles.add(title)
  descriptions.add(description)
  if (html.match(/<h1\b/g)?.length!==1) throw Error('Expected a single h1 at '+path)
  const page = template.replace(/<meta name="description"[^>]*>/,'')
    .replace(/<title>.*?<\/title>/,()=>head(path,title,description))
    .replace('<div id="root"></div>',()=>'<div id="root">'+html+'</div>')
  const out = 'dist'+(path==='/'?'/index':path)+'.html'
  await mkdir(dirname(out),{recursive:true})
  await writeFile(out,page)
  urls.push('  <url><loc>'+base+path+'</loc><lastmod>'+(pages[path].lastmod ?? siteUpdated)+'</lastmod></url>')
}
await writeFile('dist/sitemap.xml',[
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,'</urlset>',''
].join('\n'))
console.log('Prerendered',urls.length,'French pages and generated sitemap.xml')
