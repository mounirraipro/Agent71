const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const url = 'http://127.0.0.1:4173'
const phase = process.argv[2] === 'before' ? 'before' : 'after'
const dir = 'qa/evidence'
fs.mkdirSync(dir, { recursive:true })

async function run() {
  const browser = await chromium.launch({ channel:'chrome', headless:true })
  try {
    const errors = []
    const context = await browser.newContext({ reducedMotion:'reduce' })
    await context.route('**/*', route => {
      if (new URL(route.request().url()).origin === url && route.request().method() === 'GET') return route.continue()
      return route.abort()
    })
    const page = await context.newPage()
    page.setDefaultTimeout(7000)
    page.on('pageerror', e => errors.push(String(e)))
    page.on('response', r => { if (r.status()>=400) errors.push(r.url()) })
    const goto = async path => {
      await page.goto(url+path)
      await page.locator('h1').waitFor()
      await page.waitForFunction(()=>document.documentElement.lang===(localStorage.getItem('agent71-language')||'fr'))
      await page.evaluate(()=>document.fonts.ready)
    }
    const shot = async label => page.screenshot({path:dir+'/'+phase+'-'+label+'.jpg', quality:92, animations:'disabled'})
    const sizes = { desktop:{width:1440,height:960}, phone:{width:390,height:844} }
    for (const [name, size] of Object.entries(sizes)) {
      await page.setViewportSize(size)
      await goto('/')
      await shot(name)
      await goto('/simulation')
      await shot('sale-'+name)
    }
    if (phase==='after') await require('./flows.cjs')({goto,shot,page,sizes,assert,dir,url})
    assert.deepEqual(errors, [])
    console.log('PASS',phase)
  } finally { await browser.close() }
}
run().catch(error=>{console.error(error); process.exitCode=1})
