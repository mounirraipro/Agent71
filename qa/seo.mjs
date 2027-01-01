import assert from 'node:assert/strict'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { website } from '../server.js'
import { contactHandler } from '../server/contact.js'
import { guidePaths, pages } from '../src/routes.js'
import { plans, withVat } from '../src/plans.js'
import nodemailer from 'nodemailer'

const directory=await mkdtemp(join(tmpdir(),'agent71-qa-'))
const mail=nodemailer.createTransport({jsonTransport:true})
let message
const transport={sendMail:async options=>{message=JSON.parse((await mail.sendMail(options)).message)}}
const ok=contactHandler({mail:transport,directory})
const fail=contactHandler({mail:null,directory})
let delivery=true
const server=website({handleContact:(req,res)=>(delivery?ok:fail)(req,res)})
server.listen(0,'127.0.0.1')
await once(server,'listening')
const base='http://127.0.0.1:'+server.address().port
const domain='https://agent71.ma'
const get=(path,opts={})=>fetch(base+path,{redirect:'manual',...opts})
const raw=async path=>{
  const res=await get(path)
  assert.equal(res.status,200,path)
  assert.doesNotMatch(res.headers.get('X-Robots-Tag')||'',/noindex/i)
  return res.text()
}
const forbidden=/CNDP|en développement|in development|قيد التطوير|développement du produit|au lancement|becomes available|عند توفر المنتج|export structuré|structured export|ملف منظم|Préparer la facture électronique|pas encore déployée|contact@hikaritech\.ma|\[à compl[ée]ter|\[à confirmer|fiche SEO|note pour le relecteur|noindex|@prices/i
try {
  const sitemap=await raw('/sitemap.xml')
  const urls=[...sitemap.matchAll(/<loc>https:\/\/agent71\.ma(\/[^<]*)<\/loc><lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)].map(m=>m[1])
  assert.equal(urls.length,69)
  assert.deepEqual(urls.sort(),Object.keys(pages).sort())
  assert.equal((await raw('/robots.txt')).trim(),'User-agent: *\nAllow: /\n\nSitemap: https://agent71.ma/sitemap.xml')
  const html={}, titles=new Set(), descriptions=new Set(), assets=new Set()
  const reachable=new Set(['/']), graph={}
  let links=0,redirects=0,minWords=Infinity,minLinks=Infinity
  for(const path of urls) {
    const page=html[path]=await raw(path)
    assert(!forbidden.test(page),path+' '+page.match(forbidden)?.[0])
    assert.equal(page.match(/<h1\b/g)?.length,1,path)
    assert(page.includes('<html lang="fr" dir="ltr">'))
    assert(page.includes('<link rel="canonical" href="'+domain+path+'">'))
    const title=page.match(/<title>(.+)<\/title>/)[1]
    const description=page.match(/<meta name="description" content="([^"]+)"/)[1]
    assert(title.length<60 && description.length<155,path)
    titles.add(title)
    descriptions.add(description)
    const image=page.match(/property="og:image" content="https:\/\/agent71.ma([^"]+)"/)[1]
    assets.add(image)
    const shared={title,description,image:domain+image}
    for (const [key,val] of Object.entries({...shared,url:domain+path,type:'website',site_name:'Agent71',locale:'fr_MA'}))
      assert(page.includes('property="og:'+key+'" content="'+val+'"'),path+' '+key)
    for (const [key,val] of Object.entries({...shared,card:'summary_large_image'}))
      assert(page.includes('name="twitter:'+key+'" content="'+val+'"'),path+' '+key)
    for (const [,attr,file] of page.matchAll(/(src|srcSet|href)="(\/(?:assets|studio|art)\/[^"]+|\/agent71-icon.png)"/gi)) {
      if(attr.toLowerCase()==='srcset'){
        for(const entry of file.split(',')) assets.add(entry.trim().split(/\s+/)[0])
      } else assets.add(file)
    }
    const main=page.split('<main')[1].split('</main>')[0].replace(/<dialog\b.*?<\/dialog>/gs,'').replace(/<[^>]*>/g,' ')
    const words=main.trim().split(/\s+/).length
    minWords=Math.min(words,minWords)
    assert(words>50,path+' only '+words+' words')
    const anchors=[...page.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)].map(m=>m[1].split(/[?#]/)[0])
    minLinks=Math.min(minLinks,anchors.length)
    graph[path]=anchors.filter(h=>!h.startsWith('/studio/'))
    for(const href of graph[path]) {assert(urls.includes(href),path+' -> '+href);links++}
    if(guidePaths.includes(path)) {
      const article=JSON.parse(await readFile('src/guides'+path+'.json','utf8'))
      assert(page.includes('<h1>'+article.heading.replaceAll("'",'&#x27;')+'</h1>'),path)
      assert.equal((page.match(/<details/g)||[]).length,4)
      assert(!main.includes('**') && !main.includes('](/'),path)
    }
    if(path!=='/') assert(!page.includes('application/ld+json'))
  }
  for(const file of assets) assert.equal((await get(file,{method:'HEAD'})).status,200,file)
  for(const path of reachable) for(const link of graph[path]) reachable.add(link)
  assert.equal(reachable.size,69)
  assert.equal(titles.size,69)
  assert.equal(descriptions.size,69)
  assert(minLinks>3)
  const ld=JSON.parse(html['/'].match(/application\/ld\+json">([^<]*)</)[1])
  assert.deepEqual(ld['@graph'].map(item=>item['@type']),['Organization','SoftwareApplication'])
  assert.doesNotMatch(JSON.stringify(ld),/"(price|priceCurrency|offers|aggregateRating|rating|review)":/i)
  for (const path of urls) {
    const old=path==='/'?['/index.html']:[path+'.html',path+'/']
    if(path==='/features') old.push('/areas','/areas/','/teams','/teams/')
    for (const alias of old) {
      const res=await get(alias,{method:'HEAD'})
      assert.equal(res.status,301,alias)
      assert.equal(res.headers.get('location'),domain+path,alias)
      redirects++
    }
  }
  assert.equal((await get('/contact.html?family=cabinet')).headers.get('location'),domain+'/contact?family=cabinet')
  for(const path of ['/does-not-exist','/missing.html','/foo/','/features/unknown','/.contact-data','/server.js.bak'])
    assert.equal((await get(path)).status,404)
  console.log('69/69 unique, reachable, static FR pages. Minimum main words',minWords,'minimum internal anchors',minLinks)
  console.log('Checked',links,'internal links,',assets.size,'assets,',redirects,'single HTTPS redirects, 404s, robots, sitemap, social tags and JSON-LD')
  for(const lang of ['fr','en','ar']) {
    const copy=await readFile('src/'+lang+'.json','utf8')
    assert(!forbidden.test(copy.replace('"@prices"','')),lang)
    assert.equal(JSON.parse(copy).answers.length,12)
  }
  assert(html['/einvoicing'].includes('ne propose pas actuellement la facturation électronique DGI'))
  assert(html['/privacy'].includes('09-08'))
  assert(!html['/contact'].split('<form')[1].split('</form>')[0].includes('mailto:'))
  assert.deepEqual(Object.values(plans).map(p=>p.users),[1,3,5,10,null])
  assert.deepEqual(['Pro','Business','Apex'].map(k=>[plans[k].month,withVat(plans[k].month),plans[k].year,withVat(plans[k].year),plans[k].year/12]),[[400,480,3600,4320,300],[1200,1440,10800,12960,900],[3000,3600,24000,28800,2000]])
  const data={name:'Test',company:'QA',email:'qa@example.invalid',phone:'+212 600 000 000',family:'cabinet',type:'demo',origin:'/cabinets',language:'ar',users:'5',sites:'2',plan:'Apex',billing:'year',tools:['sage'],areas:['cabinet']}
  const post=async fields=>(await get('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,...fields})})).status
  for(const invalid of [{phone:'abc'},{email:'bad'},{name:' '},{website:'spam'},{users:'-1'},{tools:['invalid']},{billing:'invalid'},{plan:'invalid'}]) assert.equal(await post(invalid),422)
  assert.equal(await post({}),201)
  assert.equal(message.to[0].address,'contact@agent71.ma')
  assert(message.text.includes(data.phone))
  const [file]=await readdir(directory)
  const record=JSON.parse(await readFile(join(directory,file),'utf8'))
  assert(file.endsWith('.sent.json') && record.cabinet && record.migration && record.createdAt && record.language==='ar' && record.users===5 && record.plan==='Apex' && record.billing==='year' && record.origin==='/cabinets')
  delivery=false
  assert.equal(await post({type:'quote'}),503)
  assert((await readdir(directory)).some(file=>file.endsWith('.pending.json')))
  console.log('Copy, VAT, caps, contact validation, honeypot, private storage, offline mail capture and failed delivery passed')
} finally {
  server.close()
  await rm(directory,{recursive:true,force:true})
}
