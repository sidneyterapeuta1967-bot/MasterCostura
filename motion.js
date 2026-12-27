const hands=new Image()
hands.onload=()=>draw()
hands.src='maos.png'

// Vista de cima, em coordenadas de 1200 × 800.
function renderPractice(c,cut,bend,progress,deviation=()=>0){
 const tau=2*Math.PI
 function gradient(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
 }
 function shape(path,fill,stroke,width=1){
  const p=typeof path==='string'?new Path2D(path):path
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
 }
 function oval(x,y,w,h,...style){
  const p=new Path2D()
  p.ellipse(x,y,w,h,0,0,tau)
  shape(p,...style)
 }
 function box(x,y,w,h,r,...style){
  const p=new Path2D()
  p.roundRect(x,y,w,h,r)
  shape(p,...style)
 }
 function shadow(blur=0){
  c.shadowColor='#421b2066'
  c.shadowOffsetY=blur*.45
  c.shadowBlur=blur
 }
 const steel=gradient(-20,0,20,0,'#514b48','#fffdfa','#aaa39d','#514948')
 function hand(x,y,angle,mirror){
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(mirror*.68,.68)
  shadow(17)
  c.drawImage(hands,0,0,440,1024,-182,-344,440,1024)
  c.restore()
 }
 function shears(gap){
  c.save()
  c.scale(.51,.51)
  c.translate(-854,-513)
  // A base do polegar fica atrás do aro durante a abertura.
  shape('M1050 464 Q1125 368 1165 313 L1220 340 L1210 455 L1090 495Z',
   gradient(1110,420,1180,467,'#814632','#b97452','#dfa374'))
  shadow(12)
  for(const side of [-1,1]){
   c.save()
   c.translate(854,513)
   c.rotate(side*(.015+gap*.155))
   shape('M-400 0 Q-366 -24 -44 -34 L0 -28 L0 7Z',
    gradient(0,-34,0,7,'#514c49','#d5cebf','#8b8884','#f9f5ea'),'#49423c',2)
   c.restore()
  }
  shadow()
  // O polegar acompanha o aro superior em torno do parafuso.
  const grip=new Path2D('M813 474L881 460L920 505L1000 473L1050 442L1175 421L1195 310L1260 280H1536V720H813Z')
  c.save()
  c.clip(grip)
  c.drawImage(hands,813,250,723,470,813,250,723,470)
  c.restore()
  c.save()
  c.translate(854,513)
  c.rotate(.075-gap*.16)
  c.translate(-854,-513)
  c.clip(new Path2D('M886 469L936 508L1014 443L1145 442L1198 402L1197 340L1174 299L1100 247L945 280Z'))
  c.drawImage(hands,880,240,340,280,880,240,340,280)
  c.restore()
  const sleeve=gradient(0,316,0,650,'#443537','#996773','#774553','#4d2a38','#301d27')
  shadow(12)
  shape('M1440 352 Q1510 300 1620 318 L3100 246 V799 L1640 666 Q1520 668 1440 592Z',sleeve)
  shape('M1395 346 Q1370 453 1397 588 L1528 618 Q1501 471 1530 325Z',sleeve,'#4b2737',3)
  shadow()
  c.setLineDash([5,6])
  shape('M1406 348 Q1381 453 1408 587 M1518 329 Q1489 471 1516 613',null,'#c69793',2)
  c.setLineDash([])
  oval(1460,394,19,19,'#432731','#ceab91',3)
  oval(1455,393,3,3,'#dec3b4')
  oval(1465,394,3,3,'#dec3b4')
  c.restore()
 }
 function fabric(){
  box(-1200,-1600,3600,3200,0,gradient(0,0,1150,550,'#99465b','#d68389','#c36a79','#e89a9b','#b7576b'))
  c.fillStyle=renderPractice.weave
  c.fillRect(-1200,-1600,3600,3200)
 }
 if(!renderPractice.weave){
  const swatch=document.createElement('canvas')
  swatch.width=swatch.height=8
  const s=swatch.getContext('2d')
  s.fillStyle='#58253425'
  s.fillRect(0,0,2,8)
  s.fillRect(4,0,2,8)
  s.fillStyle='#fff4dd29'
  s.fillRect(0,0,8,2)
  s.fillRect(0,4,8,2)
  renderPractice.weave=c.createPattern(swatch,'repeat')
 }
 const curve=t=>Math.abs(bend)<2?bend*86*Math.sin(Math.PI*t):bend*24*Math.sin(tau*t)
 function slope(t){return Math.atan((curve(t+.001)-curve(t-.001))/1.44)}
 function trace(end,xy,color,width,dashes=[]){
  const path=new Path2D()
  for(let i=0;i<=240;i++)path.lineTo(...xy(end*i/240))
  c.setLineDash(dashes)
  shape(path,null,color,width)
  c.setLineDash([])
 }
 c.save()
 c.lineCap='round'
 c.lineJoin='round'
 if(cut){
  box(0,0,1200,800,0,gradient(0,0,0,800,'#ca9773','#f6d3a7','#b77952'))
  for(let y=0;y<800;y+=22)shape('M0 '+y+' q300 -10 590 0 t610 0',null,'#82523232',3)
  c.save()
  shadow(20)
  box(105,-10,720,830,0,'#995163')
  shadow()
  c.beginPath()
  c.rect(105,-10,720,830)
  c.clip()
  fabric()
  const guide=t=>[825-720*t,350+curve(t)]
  const point=t=>[825-720*t,350+curve(t)+deviation(t)]
  const phase=progress*9
  const cycle=Math.min(8,Math.floor(phase)),f=phase-cycle
  const ease=x=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))))/2
  const closing=ease(f/.6),opening=cycle===8?0:ease((f-.6)/.4)
  const t=(cycle+closing)/9
  trace(1,guide,'#fff8df',5,[11,8])
  trace(t,point,'#672e3b',10)
  trace(t,point,'#e5b78d',5)
  c.restore()
  const [x,y]=point(t)
  hand(250+Math.max(0,x-360)*.55,728+curve(t)*.45,-.36,1)
  c.save()
  c.translate(x,y)
  c.rotate(-slope(t))
  c.translate(122+80*(closing-opening),0)
  const gap=1-closing+opening
  shears(gap)
  c.restore()
 }else drawMachine()
 c.restore()
 function drawMachine(){
  const phase=progress*60,part=phase%1
  const t=(Math.floor(phase)+Math.min(1,part*2))/60
  const angle=-slope(t)
  c.save()
  c.translate(560,319)
  c.rotate(angle)
  c.translate(-curve(t)-deviation(t),-720*t)
  fabric()
  const point=u=>[curve(u)+deviation(u),720*u]
  trace(1,u=>[curve(u),720*u],'#fff8df',5,[11,8])
  trace(t,point,'#773547',6)
  trace(t,point,'#fff3d2',4,[8,4])
  c.restore()
  const rock=Math.sin(t*tau*4)
  hand(278+angle*100,596+rock*24,.13+angle*.4,1)
  hand(848+angle*100,602+rock*24,-.13+angle*.4,-1)
  const enamel=gradient(0,0,0,212,'#d2c7bf','#fffdf7','#f1ebe2','#beb3a8')
  shadow(19)
  box(425,-154,980,274,52,enamel,'#a99891',3)
  box(398,-162,320,285,48,enamel,'#aa9c90',3)
  shadow()
  box(399,79,318,11,4,'#973e56')
  box(780,41,288,63,14,'#d7ccc2')
  shape('M800 74h52m20 0 12 -15 24 30 24 -30 12 15m24 0h72',null,'#756960',4)
  c.save()
  c.translate(560,319)
  shadow(7)
  box(-60,-198,30,201,6,gradient(-60,0,-30,0,'#625956','#fff','#655955'))
  shape('M-55 -25H41V52Q15 69 10 48V-5H-10V48Q-28 72 -47 52Z',steel,'#594f4b',3)
  shadow()
  const lift=24*Math.sin(part*tau)
  box(-4,-96,8,95-lift,3,'#eae8e0','#504847',2)
  box(-17,-198,34,130-lift,6,steel)
  box(-21,-84-lift,52,21,5,steel,'#655d58',2)
  shape('M-8 -151 L-8 -58 L0 '+(-lift),null,'#ffeac9',2)
  c.restore()
 }
}
