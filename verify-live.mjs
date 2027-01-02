import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
const origin='https://www.candellarsg.com'
async function get(path,marker,headers={}) {
  const url=new URL(path,origin)
  url.searchParams.set('check',String(Date.now()))
  const r=await fetch(url,{headers,signal:AbortSignal.timeout(12000)})
  assert(r.ok,path+' HTTP '+r.status)
  assert.equal(new URL(r.url).origin,origin)
  if(marker){
    const html=await r.text()
    assert(html.includes(marker),path+' expected '+marker)
    if(!path.includes('.')){
      assert(!/noindex/i.test((r.headers.get('x-robots-tag')||'')+html),path+' indexing disabled')
      assert(html.includes(`rel="canonical" href="${origin}${path}"`),path+' canonical')
    }
  }else{
    await r.body.cancel()
    assert(r.headers.get('content-type')?.startsWith(headers.Range?'video/mp4':'image/jpeg'),path)
    if(headers.Range) assert.equal(r.status,206)
  }
  console.log(r.status,path)
}
for(let i=0;;i++){
  try{
    await get('/','/media/students.mp4')
    await Promise.all([
      get('/my','/media/students.mp4'),
      ...['','/my'].flatMap(prefix=>[
        get(prefix+'/sec-4-chemistry','Singapore-Cambridge SEC'),
        get(prefix+'/sec-4-biology','Singapore-Cambridge SEC'),
        get(prefix+'/student-stories','/media/students.mp4')
      ]),
      get('/robots.txt',origin+'/sitemap.xml'),
      get('/sitemap.xml',origin+'/my/student-stories'),
      get('/media/writing.jpg'),get('/media/students.mp4',null,{Range:'bytes=0-64'})
    ])
    break
  }catch(e){
    if(i>=11) throw e
    console.log(e.message)
    await wait(10000)
  }
}
