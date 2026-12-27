'use strict'
const currentLab=()=>state.labs[state.index]
const targetScore=()=>70+6*unit()
const accuracy=()=>{
 const a=currentLab().samples
 return a.length?Math.round(a.reduce((s,x)=>s+Math.max(0,100-Math.max(0,Math.abs(x)-7)*2.6),0)/a.length):0
}
const targetAt=t=>Math.round((lesson[1]||1.15)*18*Math.sin((Math.abs(lesson[1])>=2?2:1)*Math.PI*t)+32*Math.sin(4*Math.PI*t))
function deviation(t){
 const a=currentLab().samples
 return a[Math.min(a.length-1,Math.floor(t*100))]||0
}
function captureDrive(){
 const a=currentLab().samples
 while(a.length<Math.floor(100*elapsed/duration))a.push(currentLab().position-targetAt((a.length+1)/100))
}
function refreshDrive(){
 const target=targetAt(elapsed/duration),d=currentLab().position-target
 $('aim').style.left='calc('+((target+100)/2)+'% + '+(-target*.11)+'px)'
 $('precision').textContent=accuracy()+'% de precisão'
 const complete=elapsed>=duration
 const status=complete?(accuracy()>=targetScore()?'Meta alcançada!':'Refaça em ritmo lento'):Math.abs(d)<9?'Alinhado':d>0?'Mova à esquerda':'Mova à direita'
 $('coach').textContent=status
 $('rail').classList.toggle('off',Math.abs(d)>=9)
 if(complete&&accuracy()>=targetScore()&&!state.tasks[state.index]){
  state.tasks[state.index]=true
  $('goal2').className='done'
  $('goal2').querySelector('i').innerHTML=icon('check')
  save()
 }
 if(elapsed){
  const a=currentLab().samples
  const worst=a.reduce((j,x,i)=>Math.abs(x)>Math.abs(a[j])?i:j,0)
  const tip=complete?accuracy()>=targetScore()?'Você atingiu a meta. Agora vamos avaliar a técnica.':'O maior desvio ocorreu em '+(worst+1)+'% do percurso. Nesse trecho mova mais para a '+(a[worst]>0?'esquerda':'direita')+'.':status==='Alinhado'?'Isso! Acompanhe a faixa verde com movimentos curtos.':status+' para corrigir o desvio.'
  if($('talk').textContent!==tip)$('talk').textContent=tip
 }
}
function clearDrive(){
 state.labs[state.index]={position:0,samples:[],elapsed:0,active:mode}
 $('wheel').value=0
}
function switchMode(active){
 if(active===mode)return
 stopDemo()
 currentLab().active=active
 mode=active
 elapsed=active?currentLab().elapsed:state.motion[state.index]||0
 setupLab();showTip();update();save()
}
function setupLab(){
 trail()
 $('lab').hidden=!!study
 if(study)return
 if(!currentLab())clearDrive()
 $('wheel').value=currentLab().position
 $('manual').hidden=!mode
 $('watch').classList.toggle('selected',!mode)
 $('drive').classList.toggle('selected',mode)
 $('watch').onclick=()=>switchMode(false)
 $('drive').onclick=()=>switchMode(true)
 $('wheel').oninput=()=>{currentLab().position=+$('wheel').value;refreshDrive()}
 $('notebook').title='Guardar observações desta aula'
}
window.addEventListener('keydown',e=>{
 if(!mode||$('modal').open||!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.tagName==='SELECT')return
 e.preventDefault()
 $('wheel').value=+$('wheel').value+(e.key==='ArrowRight'?4:-4)
 $('wheel').oninput()
})
function trail(){
 const next=courses.flatMap(g=>g.ids).find(i=>!pointsFor(i))
 $('trail').innerHTML='<span>'+totalDone()+' de '+lessons.length+' aulas</span><progress max="'+lessons.length+'" value="'+totalDone()+'"></progress><button id="recommend">'+(next===undefined?'MasterCostura ✓':'Próxima pendente • '+lessons[next][0])+'</button>'
 $('recommend').onclick=()=>next===undefined?$('stats').click():load(next)
}
function catalogSearch(){
 const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 $('search').oninput=()=>{
  const q=norm($('search').value.trim())
  $('list').hidden=!!q
  $('results').innerHTML=q?lessons.map((l,i)=>norm([l[0],groupFor(i).name,l[4],l[10]?.steps].join(' ')).includes(q)?'<button data-find="'+i+'">'+l[0]+'</button>':'').join('')||'<p>Nenhuma aula encontrada.</p>':''
  document.querySelectorAll('[data-find]').forEach(b=>b.onclick=()=>{$('modal').close();load(+b.dataset.find);window.scrollTo(0,0)})
 }
}
function challenge(){
 if(state.tasks[state.index]||pointsFor(state.index))return review()
 const calc=study.calc
 const order=study.steps.map((_,i)=>i)
 order.push(...order.splice(0,1+Math.floor(Math.random()*(order.length-1))))
 popup('Desafio da aula','<p>'+ (calc?calc[0]:'Selecione as operações na ordem em que você as executaria.')+'</p>'+
 (calc?'<input id="number" inputmode="decimal" placeholder="Sua resposta numérica"><button id="verify" class="primary">Conferir cálculo</button>':order.map(i=>'<button class="operation" data-step="'+i+'">'+study.steps[i]+'</button>').join(''))+'<p id="feedback" role="status"></p>')
 function solved(){
  state.tasks[state.index]=true
  update();save()
  popup('Desafio resolvido','<p>'+(calc?calc[2]+' Resultado correto • '+String(calc[1]).replace('.',','):lesson[5])+'</p><button id="quiz" class="primary">Responder questão final</button>')
  $('quiz').onclick=review
 }
 if(calc){
  $('verify').onclick=()=>{
   const raw=$('number').value.trim().replace(',','.')
   if(raw&&Math.abs(Number(raw)-calc[1])<.001)return solved()
   $('feedback').textContent='Clara • '+calc[2]
  }
 }else{
  let next=0
  document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.step!==next){
    $('feedback').textContent='Clara • Antes disso, procure a etapa que começa com “'+study.steps[next].split(' ').slice(0,4).join(' ')+'…”'
    return
   }
   b.disabled=true;b.textContent=(++next)+' ✓ '+b.textContent
   $('feedback').textContent='Etapa correta. Continue!'
   if(next===order.length)solved()
  })
 }
}
document.getElementById('notebook').onclick=()=>{
 popup('Caderno da aula','<p>'+lesson[0]+'</p><textarea id="memo" rows="7" maxlength="1500" placeholder="Anote tecido, medidas, regulagens e ajustes para a próxima prova."></textarea><button class="primary" id="storeNote">Guardar anotação</button>')
 $('memo').value=state.notes[state.index]||''
 $('storeNote').onclick=()=>{state.notes[state.index]=$('memo').value;$('modal').close();save(true)}
}
