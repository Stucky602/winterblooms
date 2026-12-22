'use strict'
// All coordinates belong to a single 768 x 512 room. Visible progress is
// evaluated per crop. Opening a different seed packet never fills a neighbour.
const Rooms=(()=>{
 const geometry=[
  [[215,254],[389,254],[564,254],[218,438],[550,438]],
  [[204,257],[386,257],[565,257],[207,438],[559,438]],
  [[195,254],[393,254],[588,254],[218,438],[556,438]],
  [[192,264],[389,264],[592,264],[209,438],[557,438]],
  [[184,245],[392,245],[589,245],[202,428],[559,428]],
  [[189,245],[380,245],[561,245],[211,428],[556,428]],
  [[197,280],[383,280],[574,280],[188,438],[619,438]]
 ]
 function counts(data,i){
  return Garden.crops[i].map((_,j)=>BOARDS['w'+i].slice(j*5,j*5+5).filter(b=>data.wins.includes(b.id)).length)
 }
 function sheet(i,phase){
  const key=i<4?['barea','younga','mida','first'][phase]:['bareb','youngb','midb','second'][phase]
  return 'background-image:var(--'+key+');background-position:'+(i%2?100:0)+'% '+(i%4<2?0:100)+'%;'
 }
 const position=(i,j)=>'left:'+geometry[i][j][0]/7.68+'%;top:'+geometry[i][j][1]/5.12+'%;'
 function starts(i,j){
  const tree=i===6&&j!==3
  // A single rooted cutting or sapling grows from one base.
  if(tree||(i===5&&j===0)){
   const id=i*5+j,point=tree?[[195,222],[383,222],[580,222],null,[618,392]][j]:[188,218]
   return '<span class="view planted" data-sprite="'+id+'" style="'+sheet(i,1)+'clip-path:url(#plant'+id+');transform-origin:'+point[0]/7.68+'% '+point[1]/5.12+'%;transform:scale('+(tree ? .56 : .51)+')"></span>'
  }
  const type=[[0,1,0,1,0],[2,1,2,1,2],[4,8,4,5,3],[3,1,3,4,1],[6,6,6,6,6],[8,4,8,4,7],[8,8,8,5,8]][i][j]
  const [x,y]=geometry[i][j],yg=y-(j<3?39:62)
  const home=j<3?[[-41,-3],[0,7],[41,-6]]:[[-68,-6],[0,13],[65,-13]]
  return home.map(([a,b],k)=>{
   const u=[203,607,1033][type%3],v=[190,589,982][Math.floor(type/3)]
   return '<span class="seedling" style="left:'+(x+a)/7.68+'%;top:'+(yg+b)/5.12+'%;width:'+(j<3?5.8:8.1)+'%;background-position:'+(u-199)/8.56+'% '+(v-191)/8.72+'%;transform:translate(-50%,-91%) scaleX('+(k===1?-1:1)+')"></span>'
  }).join('')
 }
 function render(i,q,active=-1,buttons=false){
  if(i===7)return '<span class="field"><span class="view" style="'+sheet(i,3)+'"></span></span>'
  let out='<span class="field" data-room="'+i+'" data-growth="'+q.join('')+'"><span class="view" style="'+sheet(i,0)+'"></span>'
  q.forEach((n,j)=>{
   // Keep the canopy airy. The crowns stay in the soil through the final harvest.
   if(i===2&&j===0&&n>=3){
    out+='<span class="carrotLeaves '+(n===3?'young':'full')+'" data-sprite="'+(n===3?45:80)+'"><i></i></span>'
    return
   }
   if(n===1)out+=starts(i,j)
   if(n>1){
    const k=Math.min(3,n-1),id=i*5+j+35*(k-1)
    out+='<span class="view planted" data-sprite="'+id+'" style="'+sheet(i,k)+'clip-path:url(#plant'+id+');"></span>'
   }
  })
  if(buttons)q.forEach((n,j)=>{
   const name=Garden.crops[i][j]
   out+='<button aria-label="'+name+', '+n+' of 5 trays" aria-pressed="'+(active===j)+'" onclick="chooseBed('+j+')" class="pin '+(n===5?'gathered ':'')+(active===j?'picked':'')+'" style="'+position(i,j)+'">'+(n===5?'✓':(j+1))+'<span class="pips">'+[1,2,3,4,5].map(k=>'<i class="'+(k<=n?'lit':'')+'"></i>').join('')+'</span></button>'
  })
  const shelf='<span class="shelf">'+q.map((n,j)=>n===5?produce(i*5+j):'<span class="place"></span>').join('')+'</span>'
  return '<span class="roomPicture">'+out+'</span>'+shelf+'</span>'
 }
 return {counts,render,sheet,geometry}
})()
function produce(id,extra='',style=''){
 const x=[116,321,525,729,931,1137][id%6],y=[110,311,513,716,916,1120][Math.floor(id/6)]
 const crop=Garden.crops[Math.floor(id/5)][id%5]
 return '<span class="produce '+extra+'" title="'+crop+'" role="img" aria-label="'+crop+'" style="'+style+'background-position:'+(x-100)/10.54+'% '+(y-100)/10.54+'%;"></span>'
}
if(typeof silhouettes!=='undefined'){
 const svg='<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+silhouettes.map((p,i)=>'<clipPath id="plant'+i+'" clipPathUnits="objectBoundingBox"><path transform="scale(0.001302083333 0.001953125)" d="'+p+'"/></clipPath>').join('')+'</defs></svg>'
 document.body.insertAdjacentHTML('beforeend',svg)
}
