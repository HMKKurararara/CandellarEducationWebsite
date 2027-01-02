import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import { programmes,classes,contact } from './content.mjs'
const read=file=>readFileSync('dist/'+file,'utf8')
const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]))
const paths=new Set(urls.map(u=>u.pathname))
const titles=new Set(),descriptions=new Set()
assert.equal(paths.size,(programmes.length+classes.length+3)*2+2)
const page=p=>read((p==='/'?'index':p.slice(1))+'.html')
for(const {href,pathname:p} of urls) {
  assert.equal(new URL(href).origin,'https://www.candellarsg.com')
  const doc=page(p)
  assert.equal(doc.includes('noindex,follow'),process.env.VERCEL_ENV==='preview')
  if(p.endsWith('/student-stories')){
    assert.equal(doc.match(/class="story"/g)?.length,9)
    assert(doc.includes('preload="none"'))
  }
  if(p.includes('/sec-4-')) assert(doc.includes('Singapore-Cambridge SEC'))
  assert.equal(doc.match(/<h1>/g)?.length,1,p)
  assert(doc.includes(`<link rel="canonical" href="${href}">`),p)
  assert(doc.includes(`<html lang="${p.startsWith('/my')?'my':'en'}">`))
  assert(!/undefined|NaN|cdn\.sanity|localhost|lorem ipsum/i.test(doc),p)
  JSON.parse(doc.match(/application\/ld\+json">(.+?)<\/script>/)[1])
  for(const [set,regex] of [[titles,/<title>(.+?)<\/title>/],[descriptions,/<meta name="description" content="([^"]+)"/]]){
    const value=doc.match(regex)?.[1]
    assert(value&&!set.has(value),'Missing or duplicate metadata '+p)
    set.add(value)
  }
  for(const [,ref] of doc.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
    if(!/^[#/]/.test(ref)) continue
    const [file,id]=ref.split('#')
    if(file) assert(paths.has(file)||existsSync('dist'+file),p+' → '+file)
    if(id) assert(page(file||p).includes(`id="${id}"`),ref)
  }
  if(!['/privacy','/data-deletion'].includes(p)){
    for(const tag of ['en','my','x-default']){
      const url=new URL(doc.split(`hreflang="${tag}" href="`)[1].split('"')[0])
      assert(paths.has(url.pathname))
      assert(page(url.pathname).includes(`hreflang="${p.startsWith('/my')?'my':'en'}" href="${href}"`))
    }
    const item=[...programmes,...classes].find(c=>p.endsWith('/'+c.slug))
    const code=item?.code||item?.id?.toUpperCase()||'CLASS'
    assert(doc.includes('https://m.me/'+contact.messenger+'?ref='+code))
    assert(doc.includes('https://wa.me/'+contact.whatsapp+'?text='+code))
    assert(doc.includes('mailto:'+contact.email+'?subject='+code))
  }
}
assert(!existsSync('dist/studio')&&!existsSync('dist/api'))
console.log('Passed metadata, schema parsing, language pairs, contact links, local assets and anchor checks for',paths.size,'pages.')
