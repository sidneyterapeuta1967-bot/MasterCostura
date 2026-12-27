const repairs=[
 {draw:sewButton,tips:['Centralize o botão na marca da camisa.','Passe a linha sobre o palito três vezes.','Repita no outro par e retire o palito.','Enrole a linha sob o botão para formar a haste.']},
 {draw:closeSeam,tips:['Pelo avesso, aproxime as margens.','Comece sobre os pontos que ainda estão firmes.','Volte um ponto e avance por baixo do pano.','Sobreponha o trecho firme e arremate.']},
 {draw:mendTear,tips:['Pelo avesso, aproxime as bordas sem franzir.','Cubra o rasgo até alcançar tecido firme.','Prenda o contorno do remendo.','Faça fileiras de reforço sobre a área gasta.']}
]
const repairCourse=courses.find(g=>g.name==='Pequenos consertos')
repairCourse.ids.forEach((id,i)=>{lessons[id][10].repair=repairs[i]})

function renderRepair(c,repair,progress){
 const clamp=x=>Math.max(0,Math.min(x,1))
 const ease=x=>(1-Math.cos(Math.PI*clamp(x)))/2
 function gradient(y,h,...colors){
  const g=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
 }
 function path(p,fill,stroke,w=1){
  if(typeof p==='string')p=new Path2D(p)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 }
 function oval(x,y,r,fill,stroke,w){
  const p=new Path2D()
  p.arc(x,y,r,0,Math.PI*2)
  path(p,fill,stroke,w)
 }
 function box(x,y,w,h,r,fill,stroke,width){
  const p=new Path2D()
  p.roundRect(x,y,w,h,r)
  path(p,fill,stroke,width)
 }
 function fabric(x,y,w,h,r,light,dark){
  box(x,y,w,h,r,gradient(y,h,light,dark))
  if(!renderRepair.pattern){
   const tile=document.createElement('canvas')
   tile.width=tile.height=12
   const t=tile.getContext('2d')
   t.fillStyle='#ffffff24'
   t.fillRect(0,0,12,2)
   t.fillRect(0,6,12,2)
   t.fillStyle='#2b10252b'
   t.fillRect(0,0,2,12)
   t.fillRect(6,0,2,12)
   renderRepair.pattern=c.createPattern(tile,'repeat')
  }
  box(x,y,w,h,r,renderRepair.pattern)
 }
 function thread(d,color='#ffdd96'){
  path(d,null,'#38202b77',13)
  path(d,null,color,8)
 }
 function needle(x,y,a=-.75,length=162){
  c.save()
  c.translate(x,y)
  c.rotate(a)
  c.scale(length/162,1)
  path('M0 0 L147 -7 Q169 0 147 7Z',gradient(-7,14,'#655d5b','#fff','#958986'),'#443d3b',2)
  path('M135 0H148',null,'#48362e',4)
  c.restore()
 }
 function stitches(points,n,back=false){
  const count=points.length-1
  const pos=clamp(n)*count
  for(let i=0;i<Math.min(count,Math.ceil(pos));i++){
   const [x,y]=points[i+(back?1:0)],[u,v]=points[i+(back?0:1)]
   const f=clamp(pos-i)
   const a=x+(u-x)*f,b=y+(v-y)*f
   thread('M'+x+' '+y+'Q'+(x+a)/2+' '+((y+b)/2-26*Math.sin(f*Math.PI))+' '+a+' '+b)
   if(f<1)needle(a,b,back?-1.03:-.72,90+75*Math.sin(f*Math.PI))
  }
 }
 c.save()
 c.lineCap='round'
 c.lineJoin='round'
 repair.draw({c,clamp,ease,gradient,path,oval,box,fabric,needle,thread,stitches},progress*4)
 c.restore()
}

function sewButton({c,clamp,ease,gradient,path,oval,box,fabric,needle,thread},t){
 fabric(0,0,1200,800,0,'#edc5ac','#bc786c')
 fabric(283,-5,634,810,0,'#ffdfbc','#d99783')
 c.setLineDash([18,14])
 path('M310 0V800 M890 0V800',null,'#fff0ce',5)
 c.setLineDash([])
 if(t>=3){
  const f=t-3
  box(0,0,1200,485,0,'#fff3e2')
  c.fillStyle='#73384a'
  c.font='600 34px Segoe UI'
  c.fillText('Vista lateral',490,163)
  box(550,312,100,178,16,'#9c3856')
  box(348,230,504,102,48,gradient(230,102,'#63958b','#2c6664','#163f47'))
  for(let i=0;i<5;i++){
   const k=clamp(f*6-i)
   if(!k)break
   const x=540+120*k,y=355+i*25
   thread('M540 '+y+'L'+x+' '+(y+8))
   if(k<1)needle(x,y+8,-.23)
  }
  return
 }
 path('M569 389H631 M600 358V420',null,'#9c3856',8)
 c.translate(600+370*(1-ease(t*1.6)),389)
 oval(0,12,237,'#56342d77')
 oval(0,0,234,gradient(-230,460,'#a9d1bd','#326c6a','#194548'),'#203f46',4)
 oval(0,0,194,gradient(-194,388,'#26595c','#6ea599'),'#bee1ce',6)
 for(const x of [-79,79])for(const y of [-70,70])oval(x,y,25,'#142c32','#b6deca',4)
 const stick=740*(1-ease((t-.55)/.45)+ease((t-2.8)/.2))
 box(-16,stick-276,32,567,16,gradient(-276,567,'#be7c36','#ffe198','#d98b43'),'#87522c',3)
 for(let i=0;i<6;i++){
  const k=clamp((t-1)*3.75-(i>=3?.75:0)-i)
  if(!k)break
  const y=(i<3?-70:70)+(i%3-1)*10
  const x=-79+158*k
  thread('M-79 '+y+' Q0 '+(y-65*Math.sin(k*Math.PI))+' '+x+' '+y,'#ffe4b8')
  if(k<1)needle(x,y,-.9)
 }
}

function closeSeam({c,ease,clamp,path,oval,fabric,thread,needle,stitches},t){
 const gap=102*(1-ease(t))
 fabric(0,0,1200,800,0,'#b47468','#6b383d')
 for(const side of [-1,1]){
  c.save()
  if(side>0){c.translate(0,800);c.scale(1,-1)}
  const edge='M0 400H280 Q600 '+(400-gap*2)+' 920 400H1200'
  c.clip(new Path2D(edge+'V0H0Z'))
  fabric(0,0,1200,400,0,'#c47980','#8d405b')
  path(edge,null,'#52263a',13)
  path(edge,null,'#f0a99e',5)
  c.restore()
 }
 for(let i=0;i<20;i++){
  const x=i*60
  if(i<5||i>=15)thread('M'+x+' 400h54','#ecc8b2')
  else if(!gap)oval(x,400,5,'#55253b')
 }
 const points=Array.from({length:15},(_,i)=>[180+i*60,400])
 if(t>=1){
  const n=t<2?(t-1)*3:t<3?3+(t-2)*8:11+(t-3)*4
  stitches(points,n/14,true)
  if(n<14){
   const x=240+60*Math.floor(n)
   c.setLineDash([10,10])
   path('M'+(x-60)+' 422q60 142 120 0',null,'#ffdd96',5)
   c.setLineDash([])
   c.fillStyle='#fff4de'
   c.font='600 30px Segoe UI'
   c.fillText('Por baixo',x-65,548)
  }else{
   const k=clamp(n-14)
   thread('M1020 400q-32 -55 -53 0t53 0')
   if(k<1)needle(1020,400,-.8,155*(1-k))
  }
 }
}

function mendTear({c,clamp,ease,path,box,fabric,stitches},t){
 fabric(0,0,1200,800,0,'#577a99','#233e5b')
 c.setLineDash([22,12])
 path('M90 0V800M116 0V800',null,'#dfa96e',5)
 c.setLineDash([])
 const gap=52*(1-ease(t))
 const tear=new Path2D()
 for(let i=0;i<=20;i++){
  const x=405+i*19,y=400+Math.sin(i*2)*13
  tear.lineTo(x,y-gap*Math.sin(i*Math.PI/20))
 }
 for(let i=20;i>=0;i--)tear.lineTo(405+i*19,405+Math.sin(i*2)*13+gap*Math.sin(i*Math.PI/20))
 path(tear,'#142636','#98b2c0',6)
 const x=265+1000*(1-ease(t-1))
 box(x+5,201,670,416,58,'#0b243d66')
 fabric(x,192,670,416,58,'#719caf','#406985')
 if(t<2)return
 const border=[]
 for(const [a,b,u,v,n] of [[310,235,890,235,12],[890,235,890,565,7],[890,565,310,565,12],[310,565,310,235,7]]){
  for(let j=0;j<n;j++)border.push([a+(u-a)*j/n,b+(v-b)*j/n])
 }
 border.push(border[0])
 stitches(border,t-2)
 for(let i=0;i<5;i++){
  const k=clamp((t-3)*5-i)
  if(!k)break
  const row=Array.from({length:11},(_,j)=>[355+j*49+(i%2)*18,326+i*36])
  stitches(i%2?row.reverse():row,k)
 }
}
