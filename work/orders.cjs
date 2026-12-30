const {DatabaseSync}=require('node:sqlite'),path=require('node:path'),fs=require('node:fs')
const dir=path.join(process.env.LOCALAPPDATA||require('node:os').homedir(),'TokenRidge-Test')
const db=new DatabaseSync(path.join(dir,'test.sqlite'),{readOnly:true})
for(let row of db.prepare('SELECT created,id,status,amount,details FROM orders ORDER BY created DESC').all()){
 let {user,garment="霜岩灰",placement,size,qty}=JSON.parse(row.details)
 console.log(row.created,row.id,row.status,'CNY',row.amount/100,user,garment,placement,size,qty)
}
if(process.argv[2]){
 let row=db.prepare('SELECT * FROM orders WHERE id=?').get(process.argv[2])
 if(row){fs.writeFileSync(path.join(dir,row.id+'.png'),row.artwork);fs.writeFileSync(path.join(dir,row.id+'.json'),JSON.stringify({...JSON.parse(row.details),status:row.status,amountFen:row.amount},null,2));console.log(dir)}
}
db.close()
