const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {mkdtemp,rm,readFile,readdir}=require('node:fs/promises')
const {join}=require('node:path')
const {tmpdir}=require('node:os')

async function run(){
  const {website}=await import('../server.js')
  const {contactHandler}=await import('../server/contact.js')
  const directory=await mkdtemp(join(tmpdir(),'agent71-form-'))
  let captured
  const local=contactHandler({directory,mail:{sendMail:async email=>{captured=email}}})
  const offline=contactHandler({directory,mail:null})
  let draftMode=false
  const failing=contactHandler({directory,mail:{sendMail:async()=>{throw Error('Local test refusal')}}})
  const server=website({production:false,handleContact:(req,res)=>(draftMode?offline:captured?failing:local)(req,res)})
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'})
    page.setDefaultTimeout(9000)
    const errors=[]
    page.on('pageerror',error=>errors.push(String(error)))
    async function switchTo(lang){
      await page.locator('.header-end .drop>button').tap()
      await page.locator('.language-switcher [lang="'+lang+'"]').tap()
      await page.waitForFunction(l=>document.documentElement.lang===l,lang)
      await page.keyboard.press('Escape')
    }
    for (const path of ['/','/faq','/features','/terms']) {
      await page.goto(url+path)
      for (const [lang,beta] of [['en','closed beta'],['ar','تجريبية مغلقة'],['fr','bêta fermée']]) {
        await switchTo(lang)
        assert((await page.locator('main').textContent()).toLowerCase().includes(beta),path+' '+lang)
        assert.equal(await page.locator('html').getAttribute('dir'),lang==='ar'?'rtl':'ltr')
      }
    }
    for(const [lang,width] of [['fr',1440],['ar',390],['en',1024],['fr',390]]) {
      await page.setViewportSize({width,height:900})
      await page.goto(url+'/pricing')
      await switchTo(lang)
      assert.equal(await page.locator('.plan-card').count(),5)
      const visibleNumbers=async selector=>page.locator(selector).evaluateAll(ns=>ns.map(n=>n.innerText.replace(/\D/g,'')))
      assert.deepEqual(await visibleNumbers('.plan-amount strong'),['','300','900','2000',''])
      assert.deepEqual(await visibleNumbers('.plan-amount .savings'),['1200','3600','12000'])
      assert.equal(await page.locator('.plan-users').first().innerText(),require('../src/'+lang+'.json').singleUser)
      assert.deepEqual((await visibleNumbers('.plan-users')).slice(1),['3','5','10',''])
      await page.locator('.billing-switch button').first().tap()
      assert.deepEqual(await visibleNumbers('.plan-amount strong'),['','400','1200','3000',''])
      assert.deepEqual(await visibleNumbers('.plan-amount .bill-total'),['400480','12001440','30003600'])
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      await page.locator('.billing-switch button').last().tap()
      assert.deepEqual(await visibleNumbers('.plan-amount .bill-total'),['36004320','1080012960','2400028800'])
      await page.locator('details.price-comparison summary').tap()
      assert(await page.locator('.prices').isVisible())
      await page.locator('.plan-card').nth(3).locator('a').tap()
      await page.locator('.chosen-plan').waitFor()
      assert((await page.locator('.chosen-plan').innerText()).includes('Apex'))
      assert.equal(new URL(page.url()).searchParams.get('billing'),'year')
    }
    console.log('PASS plan seats, monthly and yearly amounts, VAT, savings, expanded prices and Apex handoff')
    await page.goto(url+'/cabinets')
    await page.locator('.guide-top .action-link').tap()
    await page.waitForURL(url+'/contact?family=cabinet')
    await page.locator('input[value=cabinet]').waitFor()
    assert(await page.locator('input[value=cabinet]').isChecked())
    await switchTo('ar')
    const fill=async()=>{
      for (const [name,value] of Object.entries({name:'QA',company:'Local',email:'test@example.invalid',phone:'+212 600 000 000',message:'اختبار',users:'3',sites:'1'}))
        await page.locator('[name="'+name+'"]').fill(value)
    }
    await fill()
    await page.locator('form summary').tap()
    await page.locator('select[name=segment]').selectOption('cabinet')
    await page.locator('input[value=sage]').check()
    await page.locator('input[value=both]').check()
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    const submit=page.locator('form button[type=submit].action-link')
    await submit.tap()
    await page.locator('form [role=status]').waitFor()
    assert(captured.text.includes('+212 600 000 000') && captured.text.includes('اختبار'))
    assert.equal(captured.to,'contact@agent71.ma')
    const file=(await readdir(directory))[0]
    const record=JSON.parse(await readFile(join(directory,file),'utf8'))
    assert(record.language==='ar' && record.cabinet && record.migration && record.origin==='/cabinets')
    await page.goto(url+'/contact?type=quote&users=3&sites=1')
    assert.equal(await page.locator('form [aria-pressed=true]').innerText(),require('../src/ar.json').contactFields[1])
    await fill()
    await submit.tap()
    await page.locator('form [role=alert]').waitFor()
    assert.equal(await page.locator('form [name=phone]').inputValue(),'+212 600 000 000')
    await page.locator('form button[value=copy]').tap()
    await page.locator('form textarea[readonly],form button[value=copy] .lucide-check').first().waitFor()
    draftMode=true
    await page.goto(url+'/contact?family=partners&topic=network')
    const t=require('../src/ar.json')
    await page.getByRole('button',{name:t.draftAction}).waitFor()
    assert((await page.locator('form').innerText()).includes(t.draftNote))
    assert((await page.locator('[name=message]').inputValue()).includes(t.catalog.network[0]))
    assert.deepEqual(errors,[])
    console.log('PASS language switching, cabinet preselection, optional fields, local-only POST, receipt, message, storage, failure and copy')
  }finally{
    await browser.close()
    server.close()
    await rm(directory,{recursive:true,force:true})
  }
}
run().catch(error=>{console.error(error);process.exitCode=1})
