const start=require('./server.cjs'),assert=require('node:assert/strict'),{DatabaseSync}=require('node:sqlite'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
;(async()=>{
const file=path.join(os.tmpdir(),crypto.randomUUID()+'.sqlite')
const server=start(file)
await new Promise(r=>server.listen(0,'127.0.0.1',r))
try{
 const send=async(route,obj,expected=200)=>{
 let r=await fetch('http://127.0.0.1:'+server.address().port+'/api/'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(obj)})
 assert.equal(r.status,expected);return r.json()}
 const base='http://127.0.0.1:'+server.address().port
 let forwarded=await fetch(base+'/api/orders',{method:'POST',headers:{'content-type':'application/json','origin':base.replace('http:','https:'),'x-forwarded-proto':'https'},body:'{}'})
 assert.equal(forwarded.status,400)
 let foreign=await fetch(base+'/api/orders',{method:'POST',headers:{'content-type':'application/json','origin':'https://example.com','x-forwarded-proto':'https'},body:'{}'})
 assert.equal(foreign.status,403)
 let png=Buffer.alloc(64);png.write('89504e470d0a1a0a','hex');png.writeUInt32BE(1890,16);png.writeUInt32BE(1119,20);png.write('IEND',56)
 const item={key:crypto.randomUUID(),size:'M',garment:'深海蓝',user:'test',platform:'Codex',placement:'后背',color:'鸢尾紫',qty:2,amount:1,recipient:'测试',phone:'10000000000',address:'测试省测试市测试区',art:'data:image/png;base64,'+png.toString('base64')}
 await send('orders',{...item,garment:'bad'},400);const a=await send('orders',item)
 assert.equal(a.amount,139800);assert.equal(a.id,(await send('orders',item)).id)
 await send('orders',{...item,qty:7},400);await send('orders',{...item,qty:1},409)
 await send('checkout',{...a,token:'invalid',action:'pay'},404)
 for(const [action,status] of [['fail','pending'],['pay','test_paid'],['pay','test_paid'],['cancel','test_paid']])assert.equal((await send('checkout',{...a,action})).status,status)
 const b=await send('orders',{...item,key:crypto.randomUUID()})
 for(const action of ['cancel','pay'])assert.equal((await send('checkout',{...b,action})).status,'cancelled')
}finally{await new Promise(r=>server.close(r))}
let db=new DatabaseSync(file);assert.equal(db.prepare('SELECT count(*) AS n FROM orders').get().n,2);assert.equal(JSON.parse(db.prepare('SELECT details FROM orders LIMIT 1').get().details).garment,'深海蓝');db.close();fs.unlinkSync(file)
console.log('PASS pricing, validation, duplicate, token, retry, cancellation, persistence')
})().catch(e=>{console.error(e);process.exitCode=1})
