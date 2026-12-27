'use strict'
let online=false,firstSetup=false,queue=Promise.resolve(),lastSaved='',syncError=false
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function api(action,data={}){
 const res=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const result=await res.json()
 if(!res.ok)throw Error(result.error||'Servidor indisponível.')
 return result
}
function report(error){
 const msg=error instanceof TypeError?'Falha na conexão com o servidor.':error.message
 if($('modal').open&&$('error'))$('error').textContent=msg
 else toast(msg)
}
function sync(manual){
 const raw=JSON.stringify(state),owner=member
 queue=queue.then(async()=>{
  if(owner!==member)return
  if(raw!==lastSaved){
   const saved=await api('save',{email:owner.email,progress:JSON.parse(raw),version:owner.version})
   owner.version=saved.version
   lastSaved=raw
  }
  syncError=false
  if(manual)toast('Progresso salvo na conta.')
 }).catch(e=>{syncError=true;report(e)})
 return queue
}
function enter(user){
 if(animation)stopDemo()
 lesson=null
 member=user
 state={...fresh(),...user.progress}
 lastSaved=JSON.stringify(state)
 $('account').textContent=user.name.split(' ')[0]
 $('account').title='Minha conta'
 $('modal').close()
 load(lessons[state.index]?state.index:0)
 counts()
}
const errorBox='<p id="error" role="alert"></p>'
const field=(id,label,type='text',extra='')=>'<label>'+label+'<input required id="'+id+'" type="'+type+'" '+extra+'></label>'
function auth(action='login'){
 if(!online)return popup('Acesso às contas','<p>Abra <b>Iniciar.cmd</b> na pasta do jogo e use o endereço local exibido. O modo visitante funciona mesmo sem servidor.</p>')
 const login=action==='login',setup=action==='setup'
 popup(login?'Entrar':setup?'Ativar administrador':'Criar conta',
 '<form class="entry" id="entry">'+(setup?'<p>Copie o código privado de App_Data/ativacao.txt, na pasta do servidor.</p>'+field('code','Código de ativação','password'):'')+
 (login?'':field('person','Nome','text','maxlength="60" autocomplete="name"'))+
 field('email','E-mail','email','maxlength="180" autocomplete="username"')+field('pass','Senha • mínimo de 10 caracteres','password','minlength="10" maxlength="200" autocomplete="'+(login?'current':'new')+'-password"')+
 (login?'':field('confirm','Confirme a senha','password','autocomplete="new-password"'))+
 (action==='register'?'<p>O administrador confirma o cadastro antes do primeiro acesso.</p>':'')+errorBox+
 '<button class="primary">'+(login?'Entrar':setup?'Ativar conta':'Solicitar cadastro')+'</button></form>'+
 '<button id="toggle">'+(login?'Criar conta':'Já tenho conta')+'</button>'+(login&&firstSetup?'<button id="setup">Primeiro administrador</button>':''))
 $('toggle').onclick=()=>auth(login?'register':'login')
 if($('setup'))$('setup').onclick=()=>auth('setup')
 $('entry').onsubmit=async e=>{
  e.preventDefault()
  const button=e.target.querySelector('button')
  button.disabled=true
  try{
   if(!login&&$('pass').value!==$('confirm').value)throw Error('As senhas precisam ser iguais.')
   const result=await api(action,{name:$('person')?.value,email:$('email').value,pass:$('pass').value,code:$('code')?.value.trim()})
   if(login)return enter(result.user)
   if(setup)firstSetup=false
   popup(result.pending?'Cadastro enviado':'Administrador ativado','<p>'+(result.pending?'Aguarde a confirmação pelo administrador. Depois entre com seu e-mail e senha.':'Entre para confirmar cadastros e responder às mensagens.')+'</p><button id="signin">Entrar</button>')
   $('signin').onclick=()=>auth()
  }catch(err){report(err)}finally{button.disabled=false}
 }
}
$('account').onclick=()=>{
 if(!member)return auth()
 popup('Minha conta','<p>'+escapeText(member.name)+'<br>'+escapeText(member.email)+'</p><p>'+(member.admin?'Administrador':'Cadastro confirmado')+' • '+totalDone()+' aulas concluídas</p>'+errorBox+'<button id="inbox">'+(member.admin?'Cadastros e mensagens':'Falar com o administrador')+'</button><button id="exit">Sair da conta</button>')
 $('inbox').onclick=openMail
 $('exit').onclick=async()=>{
  try{
   await save()
   if(syncError&&!confirm('Há alterações sem sincronizar. Sair mesmo assim?'))return
   await api('logout')
   location.reload()
  }catch(e){report(e)}
 }
}
async function counts(){
 if(!member)return
 try{
  const r=await api('counts')
  $('mail').textContent=(member.admin?'Admin':'Mensagens')+(r.unread+r.pending?' ('+(r.unread+r.pending)+')':'')
 }catch(e){$('mail').textContent='Reconectar'}
}
async function openMail(){
 if(!member)return auth()
 if(!member.admin)return thread(null,'Administrador')
 try{
  const {users}=await api('users')
  popup('Administração',errorBox+'<p>'+users.filter(u=>u.role==='pending').length+' cadastros pendentes • '+users.length+' alunos</p>'+users.map(u=>
   '<section class="person"><strong>'+escapeText(u.name)+'</strong><small>'+escapeText(u.email)+'</small>'+
   (u.role==='student'?'<button data-chat="'+u.id+'">Conversa • '+u.unread+' novas</button>':'')+
   '<button data-role="'+u.id+'">'+(u.role==='student'?'Desativar acesso':u.role==='blocked'?'Reativar':'Confirmar cadastro')+'</button></section>').join(''))
  const find=id=>users.find(u=>u.id===+id)
  document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>{const u=find(b.dataset.chat);thread(u.id,u.name)})
  document.querySelectorAll('[data-role]').forEach(b=>b.onclick=async()=>{
   const u=find(b.dataset.role),block=u.role==='student'
   if(block&&!confirm('Desativar acesso de '+u.name+'?'))return
   try{await api('approve',{id:u.id,role:block?'blocked':'student'});counts();openMail()}catch(e){report(e)}
  })
 }catch(e){report(e)}
}
function thread(id,name){
 popup('Mensagens','<p>Conversa privada com <b>'+escapeText(name)+'</b></p><div id="thread" aria-live="polite"></div><form class="entry" id="compose"><textarea id="text" placeholder="Escreva sua mensagem" rows="3" maxlength="1500" required></textarea>'+errorBox+'<button class="primary">Enviar</button></form>'+(member.admin?'<button id="return">Voltar aos alunos</button>':'<button id="attach">Incluir título da aula</button>'))
 const box=$('thread')
 let latest=-1
 async function refresh(text){
  try{
   const {messages}=await api(text?'send':'thread',{id,text,email:member.email})
   if(!box.isConnected)return
   if(text)$('text').value=''
   const n=messages.at(-1)?.id||0
   if(n<=latest)return
   latest=n
   box.innerHTML=messages.map(m=>'<div class="bubble '+(!!m.admin===member.admin?'mine':'')+'">'+escapeText(m.body)+'<small>'+new Date(m.created).toLocaleString('pt-BR')+'</small></div>').join('')||'<small>Inicie uma conversa.</small>'
   box.scrollTop=box.scrollHeight
   counts()
  }catch(e){report(e)}
 }
 refresh()
 const timer=setInterval(()=>{if(!box.isConnected||!$('modal').open)clearInterval(timer);else if(!document.hidden)refresh()},4000)
 if(member.admin)$('return').onclick=openMail
 else $('attach').onclick=()=>$('text').value=('Aula • '+lesson[0]+'\n'+$('text').value).slice(0,1500)
 $('compose').onsubmit=async e=>{
  e.preventDefault()
  if(!$('text').value.trim())return
  const btn=e.target.querySelector('button')
  btn.disabled=true;await refresh($('text').value);btn.disabled=false
 }
}
$('mail').onclick=openMail
if(location.protocol!=='file:')api('session').then(r=>{
 online=true;firstSetup=r.setup
 if(r.user)enter(r.user)
 setInterval(()=>{if(!document.hidden)counts()},12000)
}).catch(()=>{online=false})
window.addEventListener('pagehide',()=>save())
