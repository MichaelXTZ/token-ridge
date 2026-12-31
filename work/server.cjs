'use strict'
const {createServer}=require('node:http'),{DatabaseSync}=require('node:sqlite'),{createHash,randomUUID}=require('node:crypto'),{isIP}=require('node:net'),fs=require('node:fs'),path=require('node:path')
const catalog={mode:'test',price:69900,sizes:['S','M','L','XL','XXL'],shipping:0}
const hash=s=>createHash('sha256').update(s).digest('hex')
const allowedOrigins=new Set(['https://michaelxtz.github.io'])
const orderRequests=new Map(),orderLimit=30,orderWindow=60_000
function takeOrderToken(req){
 const forwarded=req.headers['x-forwarded-for'],candidate=typeof forwarded==='string'?forwarded.split(',')[0].trim():''
 const key=isIP(candidate)?candidate:req.socket.remoteAddress||'unknown',now=Date.now()
 let record=orderRequests.get(key)
 if(!record||record.until<=now)record={count:0,until:now+orderWindow}
 if(record.count>=orderLimit)return Math.max(1,Math.ceil((record.until-now)/1000))
 record.count++;orderRequests.set(key,record)
 if(orderRequests.size>10_000){
  for(const [ip,entry] of orderRequests)if(entry.until<=now)orderRequests.delete(ip)
  while(orderRequests.size>10_000)orderRequests.delete(orderRequests.keys().next().value)
 }
 return 0
}
function start(file){
 const db=new DatabaseSync(file)
 db.exec(`PRAGMA busy_timeout=3000;CREATE TABLE IF NOT EXISTS orders(
 id TEXT PRIMARY KEY, digest TEXT UNIQUE NOT NULL, fingerprint TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP,
 amount INTEGER NOT NULL, status TEXT NOT NULL, details TEXT NOT NULL, artwork BLOB NOT NULL, attempts INTEGER DEFAULT 0);`)
 const home=fs.readFileSync(path.join(__dirname,'../outputs/index.html'))
 const staticFiles=new Map([
  ['/favicon.svg',{body:fs.readFileSync(path.join(__dirname,'../outputs/favicon.svg')),type:'image/svg+xml;charset=utf-8'}],
  ['/app.js',{body:fs.readFileSync(path.join(__dirname,'../outputs/app.js')),type:'text/javascript;charset=utf-8'}],
  ['/vendor/three-r160.min.js',{body:fs.readFileSync(path.join(__dirname,'../outputs/vendor/three-r160.min.js')),type:'text/javascript;charset=utf-8'}]
 ])
 const server=createServer(async(req,res)=>{
 const send=(status,data)=>{res.writeHead(status,{'content-type':'application/json;charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))}
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()')
 try{
 const route=req.url.split('?')[0]
 const forwardedProto=req.headers['x-forwarded-proto'],protocol=typeof forwardedProto==='string'?forwardedProto.split(',')[0].trim():'http',origin=req.headers.origin
 const sameOrigin=origin===protocol+'://'+req.headers.host
 if(origin&&!allowedOrigins.has(origin)&&!sameOrigin)return send(403,{error:'请求来源错误'})
 if(origin&&allowedOrigins.has(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin')}
 if(req.method==='OPTIONS'&&['/api/orders','/api/checkout'].includes(route)){
  if(!origin||!allowedOrigins.has(origin))return send(403,{error:'请求来源错误'})
  if(req.headers['access-control-request-method']!=='POST')return send(405,{error:'不支持的请求方法'})
  res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','content-type');res.setHeader('Access-Control-Max-Age','600')
  res.writeHead(204);res.end();return
 }
 if(req.method==='GET'&&['/','/index.html'].includes(route)){res.writeHead(200,{'content-type':'text/html;charset=utf-8','cache-control':'no-cache'});res.end(home);return}
 if(req.method==='GET'&&staticFiles.has(route)){const asset=staticFiles.get(route);res.writeHead(200,{'content-type':asset.type,'content-length':asset.body.length,'cache-control':'public, max-age=3600'});res.end(asset.body);return}
 if(req.method==='GET'&&route==='/api/catalog')return send(200,catalog)
 if(req.method!=='POST'||!['/api/orders','/api/checkout'].includes(route))return send(404,{error:'无此接口'})
 if(req.headers['content-type']!=='application/json')return send(415,{error:'需要 JSON'})
 if(route==='/api/orders'){
  const retryAfter=takeOrderToken(req)
  if(retryAfter){res.setHeader('Retry-After',String(retryAfter));return send(429,{error:'提交过于频繁，请稍后重试'})}
 }
 let bytes=0,chunks=[]
 for await(let chunk of req){bytes+=chunk.length;if(bytes>3500000)return send(413,{error:'印花过大，请更换头像'});chunks.push(chunk)}
 let body=JSON.parse(Buffer.concat(chunks).toString())
 const bad=()=>send(400,{error:'请检查定制内容及收货资料'})
 if(!body||typeof body!=='object')return bad()
 if(route==='/api/orders'){
 let {key,user,platform,size,garment="霜岩灰",placement,color,qty,recipient,address,phone,art,sample}=body
 if(![key,user,platform,size,placement,color,recipient,address,phone,art].every(v=>typeof v==='string'&&v.trim()&&!/[\u0000-\u001f]/u.test(v)))return bad()
 if(!/^[a-f0-9-]{36}$/.test(key)||user.length>18||platform.length>16||!catalog.sizes.includes(size)||!['霜岩灰','曜石黑','深海蓝','苔原绿','沙丘米','熔岩红'].includes(garment)||!['后背','前胸','右臂','后腰'].includes(placement)||!['鸢尾紫','熔岩橙','石墨黑','冰川蓝','松石绿','暮光粉'].includes(color)||!Number.isInteger(qty)||qty<1||qty>5||recipient.length>32||address.trim().length<8||address.length>140||!/^1\d{10}$/.test(phone)||!art.startsWith('data:image/png;base64,'))return bad()
 const png=Buffer.from(art.slice(22),'base64')
 if(png.length<50||png.toString('hex',0,8)!=='89504e470d0a1a0a'||png.readUInt32BE(16)!==1890||png.readUInt32BE(20)!==1119||png.toString('ascii',png.length-8,png.length-4)!=='IEND')return bad()
 const details=JSON.stringify({product:'TR-01',user,platform,size,garment,placement,color,qty,recipient,address,phone,sample:sample===true})
 const digest=hash(key),fp=hash(details+hash(png))
 db.prepare("INSERT OR IGNORE INTO orders(id,digest,fingerprint,amount,status,details,artwork) VALUES(?,?,?,?,'pending',?,?)").run('TR-'+randomUUID(),digest,fp,catalog.price*qty+catalog.shipping,details,png)
 let row=db.prepare('SELECT id,status,amount,fingerprint FROM orders WHERE digest=?').get(digest)
 if(row.fingerprint!==fp)return send(409,{error:'订单内容已变更，请重新确认'})
 return send(200,{id:row.id,amount:row.amount,status:row.status,token:key})
 }
 const {id,token,action}=body
 if(typeof id!=='string'||typeof token!=='string'||!['pay','cancel','fail','status'].includes(action))return bad()
 const digest=hash(token)
 if(action!=='status')db.prepare("UPDATE orders SET status=?,attempts=attempts+1 WHERE id=? AND digest=? AND status='pending'").run(action==='pay'?'test_paid':action==='cancel'?'cancelled':'pending',id,digest)
 const row=db.prepare('SELECT id,status,amount FROM orders WHERE id=? AND digest=?').get(id,digest)
 return row?send(200,{...row,token}):send(404,{error:'找不到订单'})
 }catch(e){return send(e instanceof SyntaxError?400:500,{error:'请求未完成，请重试'})}
 })
 server.on('close',()=>db.close())
 return server
}
module.exports=start
if(require.main===module){
 const dir=path.join(process.env.LOCALAPPDATA||require('node:os').homedir(),'TokenRidge-Test')
 fs.mkdirSync(dir,{recursive:true,mode:0o700})
 const port=Number(process.env.PORT||4173)
 const host=process.env.HOST||'127.0.0.1'
 start(path.join(dir,'test.sqlite')).listen(port,host,()=>{const url='http://'+host+':'+port;console.log('TEST '+url);if(process.argv.includes('--open')&&process.platform==='win32')require('node:child_process').spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true})})
}
