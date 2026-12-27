'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const derive=require('node:util').promisify(crypto.scrypt)
const port=Number(process.env.MC_PORT||4176)
const dir=process.env.MC_DATA||path.join(__dirname,'App_Data')
fs.mkdirSync(dir,{recursive:true})
const db=new (require('node:sqlite').DatabaseSync)(path.join(dir,'atelier.sqlite'))
db.exec("CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,pass TEXT,role TEXT,progress TEXT,version INTEGER DEFAULT 0);"+
 "CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);"+
 "CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY,uid INTEGER,admin INTEGER,body TEXT,created INTEGER,seen INTEGER DEFAULT 0);"+
 "CREATE INDEX IF NOT EXISTS thread ON messages(uid,id)")
const sql=q=>db.prepare(q)
const random=()=>crypto.randomBytes(32).toString('hex')
const digest=s=>crypto.createHash('sha256').update(s).digest('hex')
const hasAdmin=()=>!!sql("SELECT id FROM users WHERE role='admin'").get()
const setup=path.join(dir,'ativacao.txt')
if(!hasAdmin()&&!fs.existsSync(setup))fs.writeFileSync(setup,random(),{mode:0o600,flag:'wx'})
const assets='index.html style.css atelier.css icons.js aulas.js cursos.js consertos.js motion.js game.js formacao.js pratica.js bancada.js conta.js clara.png maos.png maquina.png corte.png'.split(' ')
const types={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png'}
let until=0,count=0
function fail(message,status=400){throw Object.assign(new Error(message),{status})}
function str(x,n){if(typeof x!=='string'||!x.trim()||x.length>n)fail('Confira os campos.');return x.trim()}
async function password(p,salt=random()){
 return salt+':'+(await derive(p,salt,64,{N:32768,r:8,p:3,maxmem:67108864})).toString('hex')
}
async function api(action,b,req,res){
 const token=digest(req.headers.cookie?.match(/(?:^|; *)mc=([a-f0-9]{64})\b/)?.[1]||'')
 const u=sql('SELECT users.* FROM users JOIN sessions ON uid=id WHERE hash=? AND expires>?').get(token,Date.now())
 const admin=u?.role==='admin'
 const view=v=>({name:v.name,email:v.email,admin:v.role==='admin',progress:JSON.parse(v.progress),version:v.version})
 const cookie=(v,age)=>res.setHeader('Set-Cookie','mc='+v+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+age+(req.headers.origin?.startsWith('https:')?'; Secure':''))
 if(action==='session')return {user:u?view(u):null,setup:!hasAdmin()}
 if(action==='logout'){sql('DELETE FROM sessions WHERE hash=?').run(token);cookie('',0);return {}}
 if(['register','login','setup'].includes(action)){
  const email=str(b.email,180).toLowerCase()
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof b.pass!=='string'||b.pass.length<10||b.pass.length>200)fail('Use e-mail válido e senha de 10 a 200 caracteres.')
  if(until<Date.now()){count=0;until=Date.now()+60000}
  if(++count>30)fail('Muitas tentativas. Aguarde um minuto.',429)
  const find=()=>sql('SELECT * FROM users WHERE email=?').get(email)
  if(action!=='login'){
   const name=str(b.name,60),hash=await password(b.pass)
   if(action==='setup'&&(hasAdmin()||b.code!==fs.readFileSync(setup,'utf8').trim()))fail('Código de ativação inválido.',403)
   if(find())fail('Endereço já cadastrado. Use Entrar.')
   sql('INSERT INTO users(name,email,pass,role) VALUES(?,?,?,?)').run(name,email,hash,action==='setup'?'admin':'pending')
   if(action==='setup')fs.unlinkSync(setup)
   return {pending:action==='register'}
  }
  const v=find(),hash=await password(b.pass,v?.pass.split(':')[0])
  if(!v||!crypto.timingSafeEqual(Buffer.from(hash),Buffer.from(v.pass)))fail('E-mail ou senha incorretos.',401)
  if(v.role==='pending')fail('Seu cadastro aguarda confirmação do administrador.',403)
  if(v.role==='blocked')fail('Conta desativada.',403)
  const session=random()
  sql('DELETE FROM sessions WHERE hash=? OR expires<=?').run(token,Date.now())
  sql('INSERT INTO sessions VALUES(?,?,?)').run(digest(session),v.id,Date.now()+604800000)
  cookie(session,604800)
  return {user:view(v)}
 }
 if(!u||!['admin','student'].includes(u.role))fail('Entre novamente na sua conta.',401)
 if(action==='save'){
  const p=b.progress
  if(b.email!==u.email||!p||!Number.isInteger(p.index)||p.index<0||p.index>999||!Array.isArray(p.best)||!Number.isInteger(b.version))fail('Recarregue para conferir sua conta.')
  if(!sql('UPDATE users SET progress=?,version=version+1 WHERE id=? AND version=?').run(JSON.stringify(p),u.id,b.version).changes)fail('Outra aba atualizou o progresso. Recarregue a página.',409)
  return {version:b.version+1}
 }
 if(action==='counts')return {unread:admin?sql('SELECT count(*) n FROM messages WHERE admin=0 AND seen=0').get().n:sql('SELECT count(*) n FROM messages WHERE admin=1 AND seen=0 AND uid=?').get(u.id).n,pending:admin?sql("SELECT count(*) n FROM users WHERE role='pending'").get().n:0}
 if(action==='users'&&admin)return {users:sql("SELECT id,name,email,role,(SELECT count(*) FROM messages WHERE uid=users.id AND admin=0 AND seen=0) unread FROM users WHERE role!='admin' ORDER BY role='pending' DESC,unread DESC,id DESC").all()}
 if(action==='approve'&&admin){
  if(!['student','blocked'].includes(b.role))fail('Ação inválida.')
  sql("UPDATE users SET role=? WHERE id=? AND role!='admin'").run(b.role,b.id)
  if(b.role==='blocked')sql("DELETE FROM sessions WHERE uid=? AND uid IN (SELECT id FROM users WHERE role='blocked')").run(b.id)
  return {}
 }
 if(action==='thread'||action==='send'){
  const uid=admin?b.id:u.id
  if(b.email!==u.email||!Number.isInteger(uid)||!sql("SELECT id FROM users WHERE id=? AND role='student'").get(uid))fail('Conversa indisponível.',403)
  if(action==='send')sql('INSERT INTO messages(uid,admin,body,created) VALUES(?,?,?,?)').run(uid,+admin,str(b.text,1500),Date.now())
  const messages=sql('SELECT id,admin,body,created FROM messages WHERE uid=? ORDER BY id DESC LIMIT 200').all(uid).reverse()
  sql('UPDATE messages SET seen=1 WHERE uid=? AND admin=? AND id<=?').run(uid,+!admin,messages.at(-1)?.id||0)
  return {messages}
 }
 fail('Operação não permitida.',403)
}
require('node:http').createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 try{
  const file=req.url.split('?')[0].slice(1)||'index.html'
  if(req.method==='GET'&&assets.includes(file)){
   const data=fs.readFileSync(path.join(__dirname,file))
   res.setHeader('Content-Type',types[file.split('.').pop()]+'; charset=utf-8')
   return res.end(data)
  }
  res.setHeader('Content-Type','application/json; charset=utf-8')
  res.setHeader('Cache-Control','no-store')
  if(!/^api\/[a-z]+$/.test(file)||req.method!=='POST')fail('Indisponível.',404)
  const origin=process.env.MC_ORIGIN
  if(!(origin?req.headers.origin===origin:['http://127.0.0.1:'+port,'http://localhost:'+port].includes(req.headers.origin))||req.headers['content-type']!=='application/json')fail('Origem inválida.',403)
  let raw=''
  req.setEncoding('utf8')
  for await(const part of req){raw+=part;if(raw.length>250000)fail('Dados muito grandes.',413)}
  let body
  try{body=JSON.parse(raw)}catch{fail('Dados inválidos.')}
  res.end(JSON.stringify(await api(file.slice(4),body,req,res)))
 }catch(e){res.statusCode=e.status||500;res.end(JSON.stringify({error:e.status?e.message:'Erro interno no servidor.'}))}
}).listen(port,'127.0.0.1',()=>{
 console.log('MasterCostura em http://127.0.0.1:'+port)
 if(!hasAdmin())console.log('Primeiro acesso administrativo: consulte '+setup)
 if(process.argv.includes('--abrir'))require('node:child_process').execFile('rundll32.exe',['url.dll,FileProtocolHandler','http://127.0.0.1:'+port])
})
