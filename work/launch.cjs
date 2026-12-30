'use strict'
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..')
const dir=path.join(process.env.LOCALAPPDATA||require('node:os').homedir(),'TokenRidge-Test')
const host='127.0.0.1'
const uid=crypto.createHash('sha256').update(root+'|'+dir).digest('hex')
const record=path.join(dir,uid+'.port')
function open(url){
 console.log('\n  '+url+'\n')
 if(process.argv.includes('--no-open'))return
 const cmd=path.join(process.env.SystemRoot,'System32','cmd.exe')
 require('node:child_process').execFile(cmd,['/d','/c','start','',url],{windowsHide:true},err=>{
 if(err)console.warn('浏览器未自动打开，请复制上面的网址。')
 })
}
function running(port){
 return new Promise(resolve=>{
 if(!Number.isInteger(port)||port<1||port>65535)return resolve(false)
 const req=http.get({host,port,path:'/api/local-instance',agent:false},res=>{
 res.resume();resolve(res.headers['x-tokenridge']===uid)
 })
 req.on('error',()=>resolve(false));req.setTimeout(1200,()=>req.destroy())
 })
}
async function main(){
 fs.mkdirSync(dir,{recursive:true})
 const initial=Number(process.env.PORT||4173)
 const prev=fs.existsSync(record)?Number(fs.readFileSync(record,'utf8')):initial
 if(await running(prev)){console.log('测试商城已启动，正在重新打开。');open('http://'+host+':'+prev+'/');return}
 const server=require('./server.cjs')(path.join(dir,'test.sqlite'))
 server.prependListener('request',(req,res)=>{if(req.url==='/api/local-instance')res.setHeader('X-TokenRidge',uid)})
 let fallback=false
 server.on('error',err=>{
 if(!fallback&&['EADDRINUSE','EACCES'].includes(err.code)){
 fallback=true;console.log('默认端口不可用，正在选择空闲端口…');server.listen(0,host)
 }else throw err
 })
 server.once('listening',()=>{
 let port=server.address().port
 fs.writeFileSync(record,String(port))
 console.log('TOKEN RIDGE 测试商城已就绪，请保持此窗口开启。\n如浏览器未自动打开，请直接访问以下地址。')
 open('http://'+host+':'+port+'/')
 })
 server.listen(initial,host)
}
process.on('uncaughtException',err=>{
 console.error('启动失败',err.message)
 try{fs.writeFileSync(path.join(dir,'startup.log'),new Date().toISOString()+'\n'+err.stack)}catch{}
 process.exit(1)
})
main().catch(e=>{throw e})
