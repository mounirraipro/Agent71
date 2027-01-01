const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
let server
async function run(){
 const {website}=await import('../server.js')
 server=website({production:false})
 const {pages}=await import('../src/routes.js')
 const docs=Object.keys(pages)
 const inventory=require('../src/capabilities.json')
 const features=Object.values(inventory).flatMap(Object.values)
 const files=new Set([...docs,...fs.readdirSync('dist',{recursive:true}).map(x=>'/'+x.split(path.sep).join('/'))])
 fs.mkdirSync('qa/evidence',{recursive:true})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+server.address().port
 const browser=await chromium.launch({channel:'chrome'})
 const errors=[]
 try {
 await Promise.all(['fr','en','ar'].map(async lang=>{
   const page=await browser.newPage({reducedMotion:'reduce'})
   await page.addInitScript(l=>localStorage.setItem('agent71-language',l),lang)
   page.setDefaultTimeout(12000)
   page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
   page.on('pageerror',e=>errors.push(String(e)))
   page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
   for(const doc of docs){
     await page.goto(base+doc)
     await page.waitForFunction(l=>document.documentElement.lang===l,lang)
     await page.locator('h1').first().waitFor()
     await page.evaluate(()=>document.fonts.ready)
     const data=await page.evaluate(()=>({
       lang:document.documentElement.lang,dir:document.documentElement.dir,
       heads:document.querySelectorAll('h1').length,
       links:[...document.links].filter(a=>a.origin===location.origin).map(a=>a.pathname),
       sample:document.querySelector('.case p:not(.kicker)')?.innerText,
       count:document.querySelectorAll('.directory .route-links a').length
     }))
     assert.equal(data.lang,lang)
     assert.equal(data.dir,lang==='ar'?'rtl':'ltr')
     assert.equal(data.heads,1,doc)
     for(const dest of data.links) if(dest!=='/'&&!files.has(dest))errors.push(doc+' -> '+dest)
     const route=pages[doc]
     if(route.kind==='feature'){
       assert(data.sample?.length>15,doc+' '+lang)
       const steps=await page.locator('.case-steps li').allTextContents()
       assert.equal(steps.length,3,doc+' '+lang)
       assert(steps.every(s=>s.length>15))
       const actions=Object.values(inventory[route.id]).map(item=>item[lang])
       if(actions.length>1)assert.deepEqual(await page.locator('.topic-actions li').allTextContents(),actions)
       assert.equal(await page.locator('.topic-spread a.action-link').getAttribute('href'),'/contact?family='+route.area+'&topic='+route.id)
     }
     if(route.kind==='area')assert(await page.locator('.example-'+route.area).isVisible())
     if(route.kind==='team')assert.equal(await page.locator('.team-review summary').count(),3)
     if(doc==='/start')assert.equal(await page.locator('.screen-story .story-script .studio-tabs button').count(),5)
     if(doc==='/features'){
       assert.equal(data.count,Object.keys(inventory).length)
       const names=await page.locator('.directory-item li').allTextContents()
       assert.equal(new Set(names).size,features.length)
       assert.deepEqual(names.sort(),features.map(item=>item[lang]).sort())
     }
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
 const logo=p.locator('.brand-home .brand-fold')
 assert.equal(await logo.evaluate(el=>getComputedStyle(el).animationName),'fold-settle')
 await p.emulateMedia({reducedMotion:'reduce'})
 assert.equal(await logo.evaluate(el=>getComputedStyle(el).animationName),'none')
 for(const name of ['erp','teams','resources','lang']){
   const button=p.locator('.drop-'+name+'>button')
   await button.press('ArrowDown')
   await p.waitForSelector('#menu-'+name+' :focus')
   const urls=await p.locator('#menu-'+name+' a').evaluateAll(nodes=>nodes.map(a=>a.pathname))
   for(const href of urls)assert(docs.includes(href),href)
   await p.keyboard.press('Escape')
   assert.equal(await button.getAttribute('aria-expanded'),'false')
   assert(await button.evaluate(el=>el===document.activeElement))
 }
 await p.emulateMedia({reducedMotion:'no-preference'})
 await p.locator('.public-nav .nav-page').first().click()
 assert.equal(p.url(),base+'/start')
 await p.locator('.public-nav .drop>button').first().click()
 const links=await p.locator('.public-nav .drop-list a').evaluateAll(ns=>ns.map(a=>a.pathname+a.hash))
 assert.equal(links.length,new Set(links).size)
 for(const link of links)assert(docs.includes(link),link)
 await p.locator('.public-nav .drop-list a[href="/features/scanner"]').click()
 assert.equal(p.url(),base+'/features/scanner')
 await p.goto(base+'/features')
 await p.locator('input[type=search]').fill('fabrication')
 assert(await p.locator('.route-links a[href="/features/manufacturing"]').isVisible())
 for(const width of [390,1440]){
   await p.setViewportSize({width,height:900})
   for(const dest of ['/livraison-partielle-reste-a-livrer','/suivi-encaissements-clients','/ecart-de-caisse','/erp-distributeurs-maroc']){
     await p.goto(base+dest)
     const control=p.locator('.example-stages button')
     for (const i of [0,2,1]){
       await control.nth(i).click()
       assert.equal(await control.nth(i).getAttribute('aria-pressed'),'true')
       assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
     }
   }
 }
 await p.goto(base+'/start.html#try')
 await p.waitForURL(base+'/simulation')
 await p.goto(base)
 await p.locator('.connection').scrollIntoViewIfNeeded()
 const position=()=>p.locator('.paper-plane').getAttribute('transform')
 const start=await position()
 await p.waitForTimeout(700)
 assert.notEqual(await position(),start)
 const pause=p.locator('.crossing-control')
 await pause.click()
 await p.waitForTimeout(100)
 const frozen=await position()
 await p.waitForTimeout(350)
 assert.equal(await position(),frozen)
 const accepted=p.locator('.exchange-player [aria-pressed]').nth(1)
 await accepted.focus()
 await p.keyboard.press('Enter')
 assert.equal(await accepted.getAttribute('aria-pressed'),'true')
 const returning=await position()
 await pause.click()
 await p.waitForTimeout(800)
 assert.notEqual(await position(),returning)
 await p.locator('.connection:not(.accepted)').waitFor({timeout:7000})
 await p.screenshot({path:'qa/evidence/exchange-motion.jpg',quality:92})
 console.log('PASS',docs.length*6,'layouts, routes, feature answers, search, animation and previous simulation URL')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server?.close())
