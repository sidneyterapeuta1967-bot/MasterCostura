'use strict'
function bancada(modelagem=false){
 const fields=modelagem?
 [['Cintura pronta',60,110,76],['Quadril pronto',86,145,104],['Altura do quadril',15,28,21],['Comprimento',35,90,60],['Pence',0,5,3,.5]]:
 [['Comprimento do ponto',1,5,2.5,.5],['Largura do zigue-zague',0,6,0,.5],['Tensão superior',1,9,4]]
 const unit=modelagem?'cm':'mm'
 popup(modelagem?'Base de saia':'Laboratório de pontos',
 '<div class="modes"><button id="stitches">Pontos</button><button id="skirt">Molde de saia</button></div><p>'+
 (modelagem?'Ajuste as medidas já com folga. Observe um quarto da saia sem margens.':'Observe uma amostra de 30 mm no direito e no avesso. Ajuste os controles para centralizar o encontro dos fios.')+
 '</p><svg id="sample" viewBox="0 0 360 240" role="img" aria-label="Amostra didática"></svg>'+
 fields.map(([label,min,max,value,step],i)=>'<label>'+label+' <output id="v'+i+'"></output><input id="param'+i+'" type="range" min="'+min+'" max="'+max+'" value="'+value+'" step="'+(step||1)+'"></label>').join('')+
 '<div class="check" id="diagnosis" role="status"></div><small>'+(modelagem?'Modelo simétrico simplificado para estudo. Faça uma prova antes do corte definitivo.':'Escala ilustrativa de tensão. A referência e os limites dependem da máquina e do tecido.')+'</small><button id="lessonLink">Estudar esta técnica</button>')
 $('stitches').onclick=()=>bancada(false)
 $('skirt').onclick=()=>bancada(true)
 $('lessonLink').onclick=()=>{$('modal').close();load(modelagem?31:20);window.scrollTo(0,0)}
 function render(){
  const values=fields.map((_,i)=>{
   const input=$('param'+i)
   input.oninput=render
   $('v'+i).textContent=input.value.replace('.',',')+(modelagem||i!==2?' '+unit:'')
   return +input.value
  })
  const label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="#55333c" font-size="12" stroke="none">'+s+'</text>'
  const line=(d,color='#95354e',w=1.7)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>'
  let svg='',hint=''
  if(modelagem){
   const [waist,hip,h,length,dart]=values
   const wide=hip/4,reduce=wide-waist/4-dart,scale=188/length
   const side=80+wide*scale,top=side-reduce*scale,y=26+h*scale,middle=80+(top-80)*.48,half=dart*scale/2
   svg='<path d="M80 26H'+top+' Q'+side+' '+(26+h*scale*.44)+' '+side+' '+y+' V214H80Z" fill="#f1cdca" stroke="#8e4458"/>'+
    line('M'+(middle-half)+' 26L'+middle+' '+(26+h*scale*.65)+' L'+(middle+half)+' 26')+
    line('M64 '+y+'H'+(side+5),'#8c5d55',1)+label(9,30,'Cintura')+label(9,y+4,'Quadril')+label(9,216,'Barra')+label(80,16,'Topo aberto • '+(waist/4+dart)+' cm')+label(side+8,y+4,wide+' cm')+label(80,232,'Centro na dobra')
   hint=reduce<0?'A pence consome mais que a diferença disponível. Reduza a pence ou reveja as medidas.':'Neste quarto, retire '+reduce+' cm na lateral e '+dart+' cm na pence. A cintura fechada fica com '+waist/4+' cm.'
  }else{
   const [len,width,tension]=values
   const count=Math.floor(30/len)
   for(const back of [false,true]){
    const y=back?177:67,thread=back?'#267968':'#8f2445',other=back?'#8f2445':'#267968'
    svg+='<rect x="10" y="'+(y-34)+'" width="340" height="68" rx="6" fill="#ead8bf"/>'+label(12,y-41,back?'Avesso • bobina verde':'Direito • linha superior vinho')
    let path=''
    for(let n=0;n<=count;n++){
     const x=30+n*len*10,py=y+(n%2?1:-1)*width*5
     path+=(n?'L':'M')+x+' '+py
     const off=back?4-tension:tension-4
     if(off>0)svg+=line('M'+x+' '+py+'q'+(off*3)+' '+(off*7)+' '+(-off*2)+' 0',other,2)
     svg+='<circle cx="'+x+'" cy="'+py+'" r="2.5" fill="#5e4035"/>'
    }
    svg+=line(path,thread,2.5)
   }
   svg+=label(12,232,count+' pontos completos em 3 cm')
   hint=tension===4?'Encontro equilibrado nesta amostra. Experimente mudar só o comprimento e compare a quantidade de pontos.':tension>4?'A linha da bobina aparece por cima. Diminua a tensão superior na simulação.':'Há laçadas no avesso. Confira a passagem da linha e aumente a tensão superior na simulação.'
  }
  $('sample').innerHTML=svg
  $('diagnosis').textContent=hint
 }
 render()
}
$('bench').onclick=()=>bancada(state.index>=27&&state.index<=34)
