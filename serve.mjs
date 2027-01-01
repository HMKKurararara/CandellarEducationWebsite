import http from 'node:http'
import { readFileSync,existsSync,statSync } from 'node:fs'
import { extname } from 'node:path'
const {redirects}=JSON.parse(readFileSync('vercel.json','utf8'))
const port=Number(process.env.PORT||4173)
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain','.ico':'image/x-icon'}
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
  res.end(readFileSync(file))
}).listen(port,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:'+port))
