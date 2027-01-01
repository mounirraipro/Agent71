import { randomUUID } from 'node:crypto'
import { mkdir, writeFile, rename } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import nodemailer from 'nodemailer'
import { plans } from '../src/plans.js'
import { options } from '../src/contactOptions.js'
import { pages, groups } from '../src/routes.js'

const to = 'contact@agent71.ma'
const priorities = [...Object.keys(groups),'cabinet']
const limits = { name:80, company:100, email:150, phone:40, message:600 }
function validate(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.website) return
  const record = {}
  for(const [key,max] of Object.entries(limits)) {
    const value = data[key] ?? ''
    if (typeof value!=='string' || value.length>max || (key!=='message' && /[\r\n\0]/.test(value))) return
    record[key]=value.trim()
  }
  if(!record.name || !record.company || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(record.email)) return
  if(record.phone && !/^(?=.*\d)[+\d(). -]{6,40}$/.test(record.phone)) return
  for(const key of ['users','sites']) {
    if (data[key] && (typeof data[key]!=='string' || !/^[1-9]\d{0,5}$/.test(data[key]))) return
    record[key]=data[key]?Number(data[key]):null
  }
  for (const [key,choices] of Object.entries({...options, areas:priorities, family:priorities, plan:Object.keys(plans), billing:['month','year']})) {
    if(key==='areas'||key==='tools') {
      const items=data[key]??[]
      if(!Array.isArray(items)||items.some(value=>!choices.includes(value))) return
      record[key]=[...new Set(items)]
    } else {
      if(data[key] && !choices.includes(data[key])) return
      record[key]=data[key]||''
    }
  }
  if(!['fr','en','ar'].includes(data.language)||!['demo','quote'].includes(data.type)) return
  record.language=data.language
  record.type=data.type
  record.origin=typeof data.origin==='string' && Object.hasOwn(pages,data.origin)?data.origin:'/contact'
  record.migration=record.tools.some(tool=>['sage','odoo','custom'].includes(tool))
  record.cabinet=record.areas.includes('cabinet')||record.segment==='cabinet'
  return record
}

export function smtpTransport() {
  const {SMTP_HOST:host, SMTP_PORT:port='587', SMTP_USER:user, SMTP_PASS:pass} = process.env
  if(!host || !user || !pass) return null
  return nodemailer.createTransport({
    host,port:Number(port),secure:port==='465',requireTLS:true,auth:{user,pass},
    connectionTimeout:8000,greetingTimeout:8000,socketTimeout:15000,
    disableFileAccess:true,disableUrlAccess:true
  })
}

export function contactHandler({
  directory=process.env.CONTACT_DATA_DIR||'.contact-data',
  mail=smtpTransport(), from=process.env.SMTP_FROM||to
}={}) {
  const attempts=new Map()
  const dir=resolve(directory)
  if([resolve('public'),resolve('dist')].some(root=>dir.startsWith(root))) throw Error('Use private contact storage')
  return async function handle(req,res) {
    const reply=status=>res.writeHead(status,{'Cache-Control':'no-store','Content-Type':'application/json'}).end(JSON.stringify({ok:status===201}))
    // Choose a delivery method before the visitor shares any data.
    if(req.method==='GET') {
      return res.writeHead(200,{'Cache-Control':'no-store','Content-Type':'application/json'})
        .end(JSON.stringify({delivery:mail?'direct':'draft'}))
    }
    if(req.method!=='POST') return reply(405)
    if(!/^application\/json\b/i.test(req.headers['content-type']||'')) return reply(415)
    if(req.headers['sec-fetch-site']==='cross-site') return reply(403)
    const ip=process.env.TRUST_CLOUDFLARE==='1' && req.headers['cf-connecting-ip'] || req.socket.remoteAddress
    const now=Date.now()
    for(const [key,entry] of attempts) if(now>entry.reset) attempts.delete(key)
    const entry=attempts.get(ip)||{count:0,reset:now+60000}
    attempts.set(ip,entry)
    if(++entry.count>12) return reply(429)
    let input
    try {
      let body=''
      req.setEncoding('utf8')
      for await (const part of req) {
        body+=part
        if (Buffer.byteLength(body)>12000) return reply(413)
      }
      input=JSON.parse(body)
    } catch { return reply(400) }
    const fields=validate(input)
    if(!fields) return reply(422)
    const id=randomUUID()
    const record={id,createdAt:new Date().toISOString(),...fields}
    const pending=join(dir,id+'.pending.json')
    try {
      await mkdir(dir,{recursive:true,mode:0o700})
      await writeFile(pending,JSON.stringify(record,null,2),{flag:'wx',mode:0o600})
      if(!mail) return reply(503)
      await mail.sendMail({
        to,from,replyTo:record.email,subject:'Agent71 · '+(record.type==='demo'?'Démo':'Devis')+' · '+record.language,
        text:Object.entries(record).map(([key,value])=>key+' — '+(value??'')).join('\n')
      })
      await rename(pending,join(dir,id+'.sent.json'))
      return reply(201)
    } catch {
      console.error('Contact delivery failed',id)
      return reply(503)
    }
  }
}
export const contact=contactHandler()
