import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const option=(flag,fallback)=>process.argv.includes(flag)?process.argv[process.argv.indexOf(flag)+1]:fallback
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf','.woff2':'font/woff2','.webp':'image/webp','.jpeg':'image/jpeg','.jpg':'image/jpeg','.png':'image/png'}
createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file=['/','/sign-in'].includes(path)?'index.html':path.slice(1)
 try{
  if(file!=='index.html'&&!/^assets\/[\w.-]+$/.test(file)) throw Error()
  const data=await readFile(file)
  res.writeHead(200,{'Content-Type':types[extname(file)]})
  res.end(data)
 }catch{res.writeHead(404).end()}
}).listen(Number(option('--port',4173)),option('--host','127.0.0.1'))
