import http from 'node:http'
import { createReadStream,readFileSync,existsSync,statSync } from 'node:fs'
import { extname } from 'node:path'
const {redirects}=JSON.parse(readFileSync('vercel.json','utf8'))
const port=Number(process.env.PORT||4173)
const mime={'.mp4':'video/mp4','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain','.ico':'image/x-icon'}
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost')
  const p=url.pathname.replace(/\/+$/,'')||'/'
  const route=redirects.find(({source})=>{
    const base=source.split('/:')[0]
    return p===base || (source.endsWith(':path*') && p.startsWith(base+'/'))
  })
  if(route) {
    const target=new URL(route.destination,'http://localhost')
    res.writeHead(308,{Location:target.pathname+url.search+target.hash})
    return res.end()
  }
  let file='dist'+(p==='/'?'/index.html':extname(p)?p:p+'.html')
  if(!/^\/[a-zA-Z0-9_./-]*$/.test(p)||p.includes('..')||!existsSync(file)||!statSync(file).isFile()){
    file='dist/404.html'
    res.statusCode=404
  }
  res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream')
  const size=statSync(file).size
  const match=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
  res.setHeader('Accept-Ranges','bytes')
  const start=match?Number(match[1]):0
  const end=match?.[2]?Math.min(Number(match[2]),size-1):size-1
  if(start>end) {
    res.writeHead(416,{'Content-Range':'bytes */'+size})
    return res.end()
  }
  if(match){
    res.statusCode=206
    res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
  }
  res.setHeader('Content-Length',end-start+1)
  if(req.method==='HEAD') return res.end()
  createReadStream(file,{start,end}).pipe(res)
}).listen(port,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:'+port))
