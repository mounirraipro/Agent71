const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const http=require('node:http')
const root=path.resolve('dist')
const types={html:'text/html; charset=utf-8',css:'text/css',js:'application/javascript',woff2:'font/woff2',svg:'image/svg+xml',webp:'image/webp',png:'image/png'}
const files=new Set(fs.readdirSync(root,{recursive:true}).map(x=>'/'+x.split(path.sep).join('/')))
const docs=[...files].filter(name=>name.endsWith('.html'))
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost')
  const file=url.pathname==='/'?'/index.html':url.pathname
  const type=types[file.split('.').pop()]
  if(!files.has(file)||!type){ res.writeHead(404).end(); return }
  res.setHeader('Content-Type',type)
  fs.createReadStream(path.join(root,file)).pipe(res)
})
async function run(){
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+server.address().port
 const browser=await chromium.launch({channel:'chrome'})
 const errors=[]
 try {
 await Promise.all(['fr','en','ar'].map(async lang=>{
   const page=await browser.newPage({reducedMotion:'reduce'})
   await page.addInitScript(l=>localStorage.setItem('agent71-language',l),lang)
   page.setDefaultTimeout(7000)
   page.on('pageerror',e=>errors.push(String(e)))
   page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
   for(const doc of docs){
     await page.goto(base+doc)
     await page.locator('h1').first().waitFor()
     await page.evaluate(()=>document.fonts.ready)
     const data=await page.evaluate(()=>({
       lang:document.documentElement.lang,dir:document.documentElement.dir,
       heads:document.querySelectorAll('h1').length,
       links:[...document.links].filter(a=>a.origin===location.origin).map(a=>a.pathname),
       sample:document.querySelector('.case p:last-child')?.innerText,
       count:document.querySelectorAll('.directory .route-links a').length
     }))
     assert.equal(data.lang,lang)
     assert.equal(data.dir,lang==='ar'?'rtl':'ltr')
     assert.equal(data.heads,1,doc)
     for(const dest of data.links) if(dest!=='/'&&!files.has(dest))errors.push(doc+' -> '+dest)
     if(doc.startsWith('/features/'))assert(data.sample?.length>15,doc+' '+lang)
     if(doc==='/features.html')assert.equal(data.count,38)
     for(const width of [1440,390]){
       await page.setViewportSize({width,height:width===390?844:960})
       const extra=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
       if(extra>1)errors.push([doc,lang,width,extra])
     }
   }
   console.log(lang,docs.length,'pages checked')
 }))
 assert.deepEqual(errors,[])
 const p=await browser.newPage({viewport:{width:1440,height:960}})
 await p.goto(base)
 await p.locator('.public-nav .nav-page').first().click()
 assert.equal(p.url(),base+'/start.html')
 await p.locator('.public-nav .drop>button').first().click()
 const links=await p.locator('.public-nav .drop-list a').evaluateAll(ns=>ns.map(a=>a.pathname+a.hash))
 assert.equal(links.length,new Set(links).size)
 for(const link of links)assert(docs.includes(link),link)
 await p.locator('.public-nav .drop-list a[href="/features/scanner.html"]').click()
 assert.equal(p.url(),base+'/features/scanner.html')
 await p.goto(base+'/features.html')
 await p.locator('input[type=search]').fill('fabrication')
 assert(await p.locator('.route-links a[href="/features/manufacturing.html"]').isVisible())
 await p.goto(base+'/start.html#try')
 await p.waitForURL(base+'/simulation.html')
 await p.goto(base)
 await p.locator('.connection').scrollIntoViewIfNeeded()
 const packet=p.locator('.outward')
 const x=await packet.evaluate(el=>el.getBoundingClientRect().left)
 await p.waitForTimeout(1300)
 assert(Math.abs(await packet.evaluate(el=>el.getBoundingClientRect().left)-x)>5)
 await p.locator('.crossing-control').click()
 assert.equal(await packet.evaluate(el=>getComputedStyle(el).animationPlayState),'paused')
 await p.screenshot({path:'qa/evidence/exchange-motion.jpg',quality:92})
 console.log('PASS',docs.length*6,'layouts, routes, feature answers, search, animation and previous simulation URL')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
