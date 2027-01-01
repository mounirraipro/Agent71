const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {once}=require('node:events')
const fs=require('node:fs')
const digits=str=>Number(str.replace(/\D/g,''))
const errors=[]

async function verify(browser,base,lang,phone) {
  const t=require('../src/'+lang+'.json')
  const c=require('../src/scenarios.json')[lang]
  const width=phone?390:1440
  const page=await browser.newPage({viewport:{width,height:phone?844:960},hasTouch:phone,isMobile:phone,reducedMotion:'reduce'})
  page.setDefaultTimeout(9000)
  page.on('pageerror',err=>errors.push(String(err)))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await page.addInitScript(l=>localStorage.setItem('agent71-language',l),lang)
  const get=selector=>page.locator(selector)
  const go=async path=>{
    await page.goto(base+path)
    await page.waitForFunction(l=>document.documentElement.lang===l,lang)
    await page.evaluate(()=>document.fonts.ready)
  }
  const select=async l=>phone?l.tap():l.press('Enter')
  const check=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url()+' '+lang+' '+width)
  const shot=async(label,selector)=>{
    if(lang!=='fr' && !(lang==='ar'&&phone))return
    if(selector)await get(selector).first().evaluate(el=>el.scrollIntoView({block:'center'}))
    await page.screenshot({path:'qa/evidence/walk-'+label+'-'+lang+'-'+width+'.jpg',quality:91})
  }
  await go('/network')
  await get('.coast img').evaluate(i=>i.decode())
  if(phone)assert(await get('.coast i').evaluateAll(nodes=>nodes.every(n=>n.getBoundingClientRect().left>=0 && n.getBoundingClientRect().right<=innerWidth)))
  await shot('network')
  await select(get('.coast-lead a[href="#exchange"]'))
  await page.waitForURL(base+'/network#exchange')
  const next=get('.exchange-script .action-link')
  const at=async index=>{
    assert.equal(await get('.exchange-steps button').nth(index).getAttribute('aria-pressed'),'true')
    await check()
  }
  const qty=async()=>digits(await get('.trade-file dd').first().textContent())
  const total=async()=>digits(await get('.trade-file dd').last().textContent())
  await at(0)
  assert(await get('.back-stage').isDisabled())
  for(const [index,n] of [12,18,30].entries()){
    await select(next)
    await at(1)
    await select(get('.exchange-qty button').nth(index))
    assert.equal(await qty(),24)
    assert.equal(await total(),2400)
    assert.equal(digits(await get('.exchange-qty output').textContent()),n*100)
    await select(next)
    await at(2)
    assert.equal(await qty(),n)
    assert.equal(await total(),n*100)
    assert.equal(digits(await get('.trade-file dd').nth(2).textContent()),2400)
    if(index===0){
      await select(get('.back-stage'))
      await at(1)
      assert.equal(await get('.exchange-qty [aria-pressed=true]').textContent(),'12')
      await select(next)
      await shot('revision','.exchange-desk')
    }
    await select(next)
    await at(3)
    assert.equal(await get('.trade-orders').count(),0)
    await select(next)
    await at(4)
    const orders=await get('.trade-orders span').allTextContents()
    assert.equal(orders.length,2)
    assert(orders.every(line=>line.startsWith(n+' ×')))
    if(index===0)await shot('orders','.exchange-desk')
    await select(next)
    await at(0)
  }
  for(const i of [1,3,0]) {
    await select(get('.exchange-steps button').nth(i))
    await at(i)
    if(i===1)assert.equal(await get('.exchange-qty [aria-pressed=true]').textContent(),'18')
  }
  const views=['network','partnerActions','partnerChat']
  for(const [i,view] of views.entries()){
    await select(get('.partner-step>button').nth(i))
    assert.equal(await get('.partner-display picture img').getAttribute('src'),'/studio/'+view+'.webp')
    await get('.partner-display picture img').evaluate(i=>i.decode())
    if(phone)await page.waitForFunction(()=>{
      const rect=document.querySelector('.partner-display').getBoundingClientRect()
      return rect.top>=0 && rect.top<innerHeight*.8
    })
    await select(get('.partner-display .studio-shot>button'))
    await get('.partner-display dialog[open] img').evaluate(i=>i.decode())
    await page.keyboard.press('Escape')
    await get('.partner-display dialog').waitFor({state:'hidden'})
    if(i===2)await shot('chat','.partner-display')
    await check()
  }
  for(const node of (await get('.partner-privacy summary').all()).slice(1))await select(node)
  assert.equal(await get('.partner-privacy details[open]').count(),4)
  await select(get('.network-invite a'))
  await get('input[value=partners]:checked').waitFor()
  const msg=get('textarea[name=message]')
  await page.waitForFunction(s=>document.querySelector('textarea[name=message]').value.includes(s),t.catalog.network[0])
  await msg.fill('example')
  await select(get('.request-type button').last())
  assert.equal(await msg.inputValue(),'example')
  await go('/contact?family=partners&topic=tax')
  assert.equal(await msg.inputValue(),'')
  await go('/solutions')
  const {teamIds,groups}=await import('../src/routes.js')
  for(const [i,id] of teamIds.entries()){
    await select(get('.team-pick button').nth(i))
    assert.equal(await get('.business-example h2').textContent(),c[id][0])
    assert.equal(await get('.team-demo a').getAttribute('href'),'/contact?family='+id)
    assert.equal(await get('.business-example a').getAttribute('href'),'/teams/'+id)
    await check()
  }
  assert.equal(await get('.industries article').count(),6)
  for(const id of Object.keys(groups)){
    await go('/areas/'+id)
    const options=get('.decision-board button')
    const outputs={commercial:[8,4,2,0],operations:[30,20,10,0],finance:[1440,960,480,0],people:[3,2,1,0],partners:[3,2,1,0],workspace:[c.workspace[6],c.workspace[6],c.workspace[7]]}
    const expected=outputs[id]
    for(const [i,value] of expected.entries()){
      await select(options.nth(i))
      assert.equal(await options.nth(i).getAttribute('aria-pressed'),'true')
      const actual=await get('.decision-total strong').textContent()
      assert.equal(id==='workspace'?actual:digits(actual),value)
      assert.equal(await get('.decision-board p').textContent(),c[id][i===expected.length-1?5:4])
      await check()
    }
  }
  await go('/features/reports')
  await shot('canvas','.canvas-example')
  for(const [client,item,lines,full] of [[0,0,5400,5400],[0,1,2400,2400],[1,0,2700,3900],[1,1,4800,7500]]){
    for(const [i,v] of [client,item].entries())await select(get('.canvas-filters fieldset').nth(i).locator('button').nth(v))
    const amounts=await get('.canvas-totals strong').allTextContents()
    assert.deepEqual(amounts.map(digits),[lines,full])
    await check()
  }
  await page.close()
  console.log(lang,width,'Network exchange, real screens, contact topic, four teams, six cases and Data Canvas passed')
}

async function run(){
  fs.mkdirSync('qa/evidence',{recursive:true})
  const {website}=await import('../server.js')
  const {contact}=await import('../server/contact.js')
  const server=website({production:false,handleContact:(req,res)=>{
    assert.equal(req.method,'GET','Only the contact delivery check is expected')
    return contact(req,res)
  }})
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const browser=await chromium.launch({channel:'chrome'})
  try{
    for(const lang of ['fr','en','ar'])for(const phone of [false,true])await verify(browser,'http://127.0.0.1:'+server.address().port,lang,phone)
    assert.deepEqual(errors,[])
  }finally{await browser.close();server.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
