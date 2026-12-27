'use strict'
const $=id=>document.getElementById(id)
const canvas=$('canvas'), ctx=canvas.getContext('2d'), key='mastercostura.v1'
const fresh=()=>({index:0,best:[],sound:true,motion:{},studies:{},labs:{},notes:{},tasks:{}})
let state=fresh(),member=null,mode=false
try {state=JSON.parse(localStorage.getItem(key))||state} catch {}
let lesson,animation=0,audio,toastTimer,elapsed=0,duration
state={...fresh(),...state}
if(!lessons[state.index])state.index=0
state.motion??={}
state.studies??={}
const pointsFor=i=>i<assemblyCount?state.best[i]:state.studies[i]
const completed=group=>group.ids.filter(pointsFor).length
const groupFor=i=>courses.find(group=>group.ids.includes(i))
const totalDone=()=>courses.reduce((sum,g)=>sum+completed(g),0)
const levelIndex=()=>Math.floor(totalDone()*(ranks.length-1)/lessons.length)
let study,group,repair
const durationFor=i=>lessons[i][10]?.repair?20000:lessons[i][2]?10800:10000
const unit=()=>Math.floor(state.index/3)
function toast(message){
 $('toast').textContent=message
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('toast').textContent='',3200)
}
function save(manual=false){
 if(mode)state.labs[state.index].elapsed=elapsed
 else state.motion[state.index]=elapsed
 if(member)return sync(manual)
 try {localStorage.setItem(key,JSON.stringify(state))
 if(manual) toast('Progresso salvo neste navegador.')} catch {toast('Não foi possível salvar. Permita o armazenamento local.')}
}
function soundButton(){
 $('sound').innerHTML=icon(state.sound?'voice':'mute')
 $('sound').setAttribute('aria-pressed',state.sound)
 $('sound').title=state.sound?'Desativar som da prática':'Ativar som da prática'
}
function tick(hz=150){
 if(!state.sound||!window.AudioContext)return
 audio??=new AudioContext()
 const osc=audio.createOscillator(), gain=audio.createGain(),t=audio.currentTime
 osc.frequency.value=hz
 gain.gain.setValueAtTime(.09,t)
 gain.gain.exponentialRampToValueAtTime(.0001,t+.085)
 osc.connect(gain).connect(audio.destination)
 osc.start();osc.stop(t+.09)
}
function rank(){
 $('level').textContent=ranks[levelIndex()]
 $('xp').textContent=lessons.reduce((sum,_,i)=>sum+(pointsFor(i)||0),0)+' XP'
}
function load(index){
 if(lesson)stopDemo()
 window.speechSynthesis?.cancel()
 state.index=index
 lesson=lessons[index]
 study=lesson[10]
 mode=!study&&!!state.labs[index]?.active
 group=groupFor(index)
 $('outline').textContent=group.name+' ›'
 $('workshop').hidden=!study
 $('practice').hidden=!!study
 $('instructions').textContent=practiceNotes[index]||''
 repair=study?.repair
 const readingOnly=!!study&&!repair
 document.querySelector('.board').classList.toggle('repair',!!repair)
 $('repairQuiz').hidden=!repair
 $('scene').hidden=readingOnly
 $('reset').hidden=readingOnly
 $('sound').hidden=!!study
 document.querySelector('.metric').hidden=readingOnly
 $('demo').classList.toggle('wide',readingOnly)
 $('hint').textContent=study?'Como conferir o resultado':'Pedir uma dica'
 $('listen').title=study?'Ouvir a aula':'Ouvir orientação'
 $('listen').setAttribute('aria-label',$('listen').title)
 if(study){
  $('workshop').innerHTML='<div class="kicker">Na bancada</div><p>'+study.materials+'</p><h2>Passo a passo</h2><ol>'+study.steps.map(step=>'<li>'+step+'</li>').join('')+'</ol><div class="check"><strong>Confira seu trabalho</strong><p>'+lesson[5]+'</p></div>'
 }
 duration=durationFor(index)
 elapsed=mode?state.labs[index].elapsed:state.motion[index]??0
 setupLab()
 $('canvas').setAttribute('aria-label',lesson[2]?'Uma mão apoia o tecido enquanto a outra abre e fecha a tesoura.':'As mãos orientam o tecido sob o calcador enquanto a agulha forma os pontos.')
 $('chapter').textContent='Aula '+String(index+1).padStart(2,'0')+'  •  '+units[unit()]
 if(study)$('chapter').textContent='Aula '+(group.ids.indexOf(index)+1)+' de '+group.ids.length
 $('title').textContent=lesson[0]
 $('pattern').hidden=!!study||index<3
 $('work').textContent=repair?'Exemplo':lesson[2]?'Corte':'Costura'
 if(repair)$('canvas').setAttribute('aria-label',lesson[0]+'. '+repair.tips.join(' '))
 showTip()
 rank();soundButton();update();save()
}
function draw(){
 if(repair)return renderRepair(ctx,repair,elapsed/duration)
 if(study)return
 renderPractice(ctx,lesson[2],lesson[1],elapsed/duration,mode?deviation:undefined)
}
function showTip(){
 if(mode){$('caption').hidden=true; $('talk').textContent=lesson[4];return}
 const active=(!study||repair)&&(!!animation||elapsed>0&&elapsed<duration)
 const tips=repair?.tips||dicas[state.index]
 const stage=active?Math.floor(elapsed/duration*tips.length):-1
 const text=active?tips[stage]:lesson[4]
 if(repair)document.querySelectorAll('#workshop li').forEach((li,i)=>li.classList.toggle('current',active&&i===[0,1,1,2][stage]))
 $('caption').hidden=!active
 $('talk').classList.toggle('live',active)
 $('talk').textContent=text
 $('cue').textContent=active?text:''
}
function updateProgress(){
 const percent=Math.floor(100*elapsed/duration)
 $('percent').textContent=percent+'%'
 $('bar').value=percent
 if(mode)refreshDrive()
 draw()
}
function update(){
 const done=study?!!pointsFor(state.index):elapsed>=duration
 const goals=[[lesson[3],study?!!state.tasks[state.index]||done:done||mode&&state.motion[state.index]>=duration],[study?'Resolver o desafio':'Alcançar '+targetScore()+'% na prática',!!state.tasks[state.index]],['Acertar a questão final',!!pointsFor(state.index)]]
 goals.forEach(([text,ok],i)=>{
  const el=$('goal'+(i+1))
  el.className=ok?'done':''
  el.innerHTML='<i>'+icon(ok?'check':'circle')+'</i>'+text
 })
 $('demo').innerHTML=animation?'Pausar':done?'Responder questão':icon('play')+(elapsed?'Continuar':lesson[2]?'Iniciar corte':'Iniciar costura')
 if(study)$('demo').textContent=done?'Rever questão':'Responder questão'
 if(repair){
  $('demo').textContent=animation?'Pausar':elapsed>=duration?'Rever exemplo':elapsed?'Continuar':'Ver exemplo'
  $('repairQuiz').textContent=done?'Rever questão':'Responder questão'
 }
 $('mode').textContent=animation?'Em movimento':elapsed>=duration?'Concluído':elapsed?'Em pausa':'Demonstração'
 if(study){
   const label=done?'Rever questão':state.tasks[state.index]?'Responder questão':'Resolver desafio'
   $(repair?'repairQuiz':'demo').textContent=label
 }else{
   if(mode){
    $('mode').textContent='Prática • Meta '+targetScore()+'%'
    $('demo').textContent=animation?'Pausar':done?(accuracy()>=targetScore()?'Responder questão':'Tentar de novo'):elapsed?'Continuar':'Começar'
   }else if(done)$('demo').textContent='Praticar agora'
 }
 updateProgress()
}
function stopDemo(){
 cancelAnimationFrame(animation)
 animation=0
 window.speechSynthesis?.cancel()
 showTip()
 save()
}
$('reset').onclick=()=>{
 if(mode)clearDrive()
 elapsed=0
 stopDemo()
 update()
}
$('repairQuiz').onclick=challenge
$('demo').onclick=()=>{
 if(animation){stopDemo();update();return}
 if(repair&&elapsed>=duration)elapsed=0
 if(study&&!repair)return challenge()
 if(!study&&elapsed>=duration){
  if(!mode)return switchMode(true)
  if(accuracy()>=targetScore())return review()
  $('reset').click()
 }
 let last=performance.now()
 function frame(now){
  const prev=elapsed
  elapsed=Math.min(duration,elapsed+Math.max(0,Math.min(100,now-last))*(study?1:Number($('speed').value)))
  if(mode)captureDrive()
  if(Math.floor(elapsed/2000)!==Math.floor(prev/2000))save()
  last=now
  const step=lesson[2]?1200:500
  if(!repair&&Math.floor(prev/step)!==Math.floor(elapsed/step))tick(lesson[2]?260:135)
  if(elapsed>=duration){stopDemo();update();return}
  const count=(repair?.tips||dicas[state.index]).length
  if(Math.floor(prev/duration*count)!==Math.floor(elapsed/duration*count))showTip()
  animation=requestAnimationFrame(frame)
  updateProgress()
 }
 animation=requestAnimationFrame(frame)
 window.speechSynthesis?.cancel()
 showTip()
 update()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&animation){stopDemo();update()}
})
function popup(title,body){
 stopDemo();update()
 $('content').innerHTML='<h2>'+title+'</h2>'+body
 if(!$('modal').open)$('modal').showModal()
 $('modal').scrollTop=0
}
function review(){
 const answers=[7,8,9], first=Math.floor(Math.random()*3)
 answers.push(...answers.splice(0,first))
 popup('Questão final','<p>'+lesson[6]+'</p>'+answers.map(i=>'<button data-answer="'+i+'">'+lesson[i]+'</button>').join('')+'<p id="correction" role="status"></p>')
 document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
  if(b.dataset.answer!=='7'){
   b.disabled=true;$('correction').textContent='Clara • '+lesson[5];return
  }
  const i=state.index,previous=pointsFor(i)||0,points=Math.max(previous,study?100:accuracy())
  if(study)state.studies[i]=points
  else state.best[i]=points
  update()
  rank();trail();save();tick(880)
  const last=i===group.ids.at(-1)
  popup(completed(group)===group.ids.length?'Curso concluído!':'Aula concluída!','<div class="kicker">+'+(points-previous)+' XP</div><p>'+lesson[5]+'</p>'+(completed(group)===group.ids.length?'<p>Você concluiu todas as aulas de '+group.name+'.</p>':'')+'<button class="primary" id="next">'+(last?'Ver cursos':'Próxima aula • '+lessons[i+1][0])+'</button>')
  $('next').onclick=()=>{
   if(last)return $('road').click()
   $('modal').close();load(i+1);window.scrollTo(0,0)
  }
 })
}
function showCourse(g){
 let html='<button id="backCourses">‹ Todos os cursos</button><p>'+g.summary+'</p>'
 g.ids.forEach((id,n)=>{
  const score=pointsFor(id)
  const progress=Math.floor(100*(state.motion[id]||0)/durationFor(id))
  const status=score?score+' XP':progress?progress+'%':'Abrir'
  html+='<button class="row" data-id="'+id+'">'+(n+1)+'. '+lessons[id][0]+'<b>'+status+'</b></button>'
 })
 popup(g.name,html)
 $('backCourses').onclick=showCourses
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{
  $('modal').close()
  load(+b.dataset.id)
  window.scrollTo(0,0)
 })
}
function showCourses(){
 popup('Cursos','<div class="kicker">'+courses.length+' cursos • '+lessons.length+' aulas</div><input id="search" placeholder="Buscar tema ou aula" aria-label="Buscar tema ou aula"><div id="results"></div><div id="list">'+courses.map((g,i)=>
  '<button class="course" data-course="'+i+'"><strong>'+g.name+'</strong><b>'+completed(g)+'/'+g.ids.length+'</b><small>'+g.summary+'</small></button>').join('')+'</div>')
 catalogSearch()
 document.querySelectorAll('[data-course]').forEach(b=>b.onclick=()=>showCourse(courses[b.dataset.course]))
}
$('catalog').onclick=$('road').onclick=showCourses
$('outline').onclick=()=>showCourse(group)
$('stats').onclick=()=>{
 const count=totalDone()
 popup('Meu progresso','<p>'+count+' de '+lessons.length+' aulas concluídas</p><progress max="'+lessons.length+'" value="'+count+'"></progress>'+
 courses.map((g,i)=>'<button class="row" data-progress="'+i+'">'+g.name+'<b>'+completed(g)+'/'+g.ids.length+'</b></button>').join('')+
 '<p>Cada aula vale até 100 XP. Você alcança MasterCostura ao concluir toda a formação. Progresso salvo '+(member?'na conta':'neste navegador')+'.</p>')
 document.querySelectorAll('[data-progress]').forEach(b=>b.onclick=()=>showCourse(courses[b.dataset.progress]))
}
$('home').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
$('hint').onclick=()=>{
 window.speechSynthesis?.cancel()
 if(animation){stopDemo();update()}
 if($('talk').textContent===lesson[5])return showTip()
 $('talk').classList.remove('live')
 $('caption').hidden=true
 $('talk').textContent=lesson[5]
}
$('listen').onclick=()=>{
 if(!window.speechSynthesis)return toast('Leitura de voz indisponível neste navegador.')
 if(speechSynthesis.speaking){speechSynthesis.cancel();return}
 const text=$('talk').textContent
 const reading=study?[lesson[4],study.materials,...study.steps,lesson[5]]:[lesson[4],practiceNotes[state.index]]
 const msg=new SpeechSynthesisUtterance(text===lesson[4]?reading.join(' '):text)
 msg.lang='pt-BR';msg.rate=.95
 msg.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')toast('Voz indisponível neste dispositivo.')}
 speechSynthesis.speak(msg)
}
$('save').onclick=()=>save(true)
$('sound').onclick=()=>{state.sound=!state.sound;soundButton();save();tick(540)}
$('expand').onclick=()=>{document.querySelector('.grid').classList.toggle('zoom');draw()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').open)document.querySelector('.grid').classList.remove('zoom')})
window.onresize=()=>draw()
load(state.index)

const princess='M79 50Q110 54 100 107L82 222M161 50Q130 54 140 107L158 222'
const outlines=[
 'M84 26Q120 32 156 26L198 200Q120 222 42 200Z',
 'M95 20Q120 63 145 20L178 32Q158 63 170 92L175 205Q120 214 65 205L70 92Q82 63 62 32Z M62 32Q46 35 24 84L57 104L70 92Q82 63 62 32 M178 32Q194 35 216 84L183 104L170 92Q158 63 178 32',
 'M99 12Q120 54 141 12L164 21Q153 54 169 65L154 106Q178 148 202 214Q120 237 38 214Q62 148 86 106L71 65Q87 54 76 21Z'
]
const marks=[
 'M84 26L42 200M156 26L198 200',
 'M90 30L49 197M150 30L191 197',
 'M45 193Q120 215 195 193',
 'M62 32Q82 63 70 92',
 'M62 32Q82 63 70 92M178 32Q158 63 170 92',
 'M95 20Q120 63 145 20',
 princess,
 princess+'M86 106Q120 110 154 106',
 'M94 15Q120 64 146 15'
]
$('pattern').onclick=()=>{
 popup(units[unit()],'<svg id="drawing" viewBox="0 0 240 240" role="img" aria-label="Vista frontal da peça"><path d="'+outlines[unit()-1]+'"/>'+(unit()===3?'<path fill="none" d="'+princess+'"/>':'')+'<path class="mark" d="'+marks[state.index-3]+'"/></svg><div class="kicker">Trecho em destaque</div><p><strong>'+lesson[3]+'</strong></p><p>'+lesson[4]+'</p><small>Esquema didático sem escala. A prática amplia um trecho da peça.</small><button class="primary" id="back">Voltar à prática</button>')
 $('back').onclick=()=>$('modal').close()
}

