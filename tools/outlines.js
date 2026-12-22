// Authoring helper. Trace foliage occupancy from the illustrated sheets without
// rewriting them. The shipped cut lines work offline, pngjs is only needed here.
const fs=require('fs'),{PNG}=require('pngjs')
const ranges=[
 [[138,54,307,242],[307,6,475,242],[475,46,640,242],[78,249,335,411],[411,258,675,411]],
 [[109,24,297,243],[303,78,478,242],[478,28,678,242],[82,293,342,416],[416,268,715,416]],
 [[108,102,289,235],[299,89,490,235],[490,45,690,235],[62,259,368,417],[421,300,677,416]],
 [[80,132,295,251],[296,75,490,241],[490,126,692,250],[89,330,333,420],[407,282,703,418]],
 [[85,36,288,225],[288,68,490,225],[490,61,680,231],[58,235,341,418],[431,236,709,418]],
 [[32,0,360,227],[296,141,468,227],[468,102,671,238],[68,271,335,432],[395,235,707,397]],
 [[90,83,297,251],[297,78,473,249],[470,72,710,255],[15,263,338,419],[482,251,733,419]]
]
const results=[]
function scan(im,i,j,k){
 const [l,t,r,b]=ranges[i][j],W=768,H=512,ox=i%2*W,oy=Math.floor(i%4/2)*H
 const mask=new Uint8Array(W*H),pixels=im.data,id=i*5+j
 for(let y=t;y<b;y++)for(let x=l;x<r;x++){
  const z=(x+ox+(y+oy)*1536)*4,R=pixels[z],G=pixels[z+1],B=pixels[z+2],p=y*W+x
  let v=G>R*.83&&G>B*1.19&&G>32&&G-B>10
  if(i===0&&k!==2){
   let [xl,xr,yt]=[[154,287,76],[336,446,16],[493,621,78],[114,301,259],[445,649,261]][j]
   if(k===0)yt=[113,110,113,268,269][j]
   if(y>=yt-7&&x>xl-7&&x<xr+7&&R>B*1.4&&R>95&&G>B*1.15&&G>50)v=true
  }
  if(id===20&&x>96&&x<277&&y>21&&R>110&&R>B*1.6&&G>B*1.35)v=true
  if([5,7,9].includes(id)&&x>l+20&&x<r-10&&y>(id===9?282:96)&&R>100&&G>55&&B*1.6<R&&G>1.3*B)v=true
  if(i===6&&j!==3&&Math.abs(x-[196,384,580,187,618][j])<11&&y>b-45)v=true
  if([13,33].includes(id)&&R>75&&G<.52*R&&B>G*.58&&y>t+23)v=true
  if(k===2){
   if(id===6&&x>346&&x<453&&y>140&&y<227&&R>99&&B<80)v=true
   if(id===7&&x>520&&x<641&&y>128&&y<211&&B>G*1.4)v=true
   if((id===15||id===17||id===5||id===3)&&R>100&&G<.49*R&&B<.5*R)v=true
   if([9,22,23,24,30,31,34].includes(id)&&R>155&&G>50&&G<R*.94&&B<G*.47&&y>t+20&&y<b-4)v=true
   if(id===27&&x>496&&x<650&&y>138&&G>R*.8&&G>B*1.06)v=true
  }
  if(id===25&&x>287&&y>119+(360-x)*1.33)v=false
  if(id===26&&x<355&&y<119+(360-x)*1.33)v=false
  if(id===25&&k!==2&&(x<118||x>277))v=false
  if(id===25&&k===2&&(x<65&&y>127||x<103&&y>191||x>278&&y<16))v=false
  if(id===28&&x<85&&y<302)v=false
  if(id===32&&y>251||id===34&&y<260&&x<561)v=false
  if(id===23&&x<90&&y<270)v=false
  if(id===13&&x<125&&y>374)v=false
  if(id===14&&x<430&&y<325)v=false
  if(id===10&&y<117||id===11&&y<94||id===12&&y<56)v=false
  if(id===25&&k===2&&y>=115&&y<=223&&Math.abs(x-182)<11+(223-y)*.52)v=true
  if(id===25&&k<2&&y>=172&&y<=223&&Math.abs(x-188)<6+(223-y)*.7)v=true
  if(id===18&&k===0&&y<342)v=false
  if(id===33&&k===2&&x<285&&x>48&&y>298&&y<408)v=true
  if(id===20&&x>114&&x<264&&y>27&&y<205&&([124,165,211,253].some(p=>Math.abs(p-x)<3)||[32,68,106,145].some(p=>Math.abs(p-y)<3)))v=true
  if(k===0&&((id===8&&y<331)||(id===13&&y<327)||(id===19&&y<339)))v=false
  if(id===8&&k===2&&y>=314&&y<412&&((x>115&&x<193)||(x>237&&x<308)))v=true
  if(id===0&&k===2&&y>=80&&y<233&&x>150&&x<295&&(x<163||x>279||y<90))v=true
  if(id===1&&k===2&&y>=16&&y<235&&x>332&&x<451&&(x<345||x>437||y<34))v=true
  if(id===2&&k===2&&y>=74&&y<232&&x>490&&x<627&&(x<504||x>614||y<89))v=true
  if(id===3&&k===2&&y>=252&&y<363&&x>108&&x<311&&y<277)v=true
  if(id===4&&k===2&&y>=267&&y<405&&x>438&&x<654&&(y<291||x>640))v=true
  if(v)mask[p]=1
 }
 // Remove isolated flecks on the window trim and bridge the small gaps
 // in leaves and flowers. Keep empty spaces between supports.
 const seen=new Set(),row=[],list=[]
 for(let y=t;y<b;y++)for(let x=l;x<r;x++){
  let p=y*W+x
  if(!mask[p]||seen.has(p))continue
  let todo=[p];seen.add(p)
  for(let a=0;a<todo.length;a++){
   const z=todo[a]
   for(const nb of [z-1,z+1,z-W,z+W])if(mask[nb]&&!seen.has(nb)){seen.add(nb);todo.push(nb)}
  }
  if(todo.length<32)continue
  if(todo.length<120&&Math.floor(Math.max(...todo)/W)<t+20)continue
  for(let z of todo)list.push(z)
 }
 const grid=new Uint8Array(W*H)
 for(const z of list){
  let y=Math.floor(z/W),x=z%W
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(x+dx>=l&&x+dx<r&&y+dy>=t&&y+dy<b)grid[z+dy*W+dx]=1
 }
 const reach=k===2?20:8
 for(let y=t;y<b;y++){
  let start=-999
  for(let x=l;x<r;x++)if(grid[y*W+x]){
   if(x-start<=reach)grid.fill(1,y*W+start,y*W+x)
   start=x
  }
 }
 for(let x=l;x<r;x++){
  let start=-999
  for(let y=t;y<b;y++)if(grid[y*W+x]){
   if(y-start<=reach)for(let v=start;v<y;v++)grid[v*W+x]=1
   start=y
  }
 }
 // Connect boundary edges and simplify collinear points.
 const edges=new Map()
 const edge=(a,b)=>{if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b)}
 const stride=W+1
 for(let y=t;y<b;y++)for(let x=l;x<r;x++){
  const p=y*W+x,a=y*stride+x
  if(!grid[p])continue
  if(!grid[p-W])edge(a,a+1)
  if(!grid[p+1])edge(a+1,a+1+stride)
  if(!grid[p+W])edge(a+stride+1,a+stride)
  if(!grid[p-1])edge(a+stride,a)
 }
 function simplify(poly){
  if(poly.length<3)return poly
  const [x,y]=poly[0],[xx,yy]=poly[poly.length-1]
  let a=xx-x,b=yy-y,lim=1.2*Math.hypot(a,b),best=-1
  poly.forEach(([u,v],z)=>{let dist=Math.abs((u-x)*b-(v-y)*a);if(dist>lim){lim=dist;best=z}})
  return best===-1?[poly[0],poly.at(-1)]:[...simplify(poly.slice(0,best+1)).slice(0,-1),...simplify(poly.slice(best))]
 }
 let path=''
 while(edges.size){
  let start=edges.keys().next().value,pts=[],v=start
  do{
   pts.push([v%stride,Math.floor(v/stride)])
   const targets=edges.get(v),next=targets.pop()
   if(!targets.length)edges.delete(v)
   v=next
  }while(v!==start)
  if(pts.length<22)continue
  const split=Math.floor(pts.length/2)
  path+='M'+[...simplify(pts.slice(0,split+1)).slice(0,-1),...simplify(pts.slice(split))].map(p=>p.join(',')).join(' ')+'Z'
 }
 if(!path)throw Error('no art '+id+' '+k)
 return path
}
for(let k=0;k<3;k++)for(let half=0;half<2;half++){
 const sheet=[['younga','youngb'],['mida','midb'],['first','second']][k][half],im=PNG.sync.read(fs.readFileSync('masters/'+sheet+'.png'))
 for(let i=half*4;i<Math.min(7,4+half*4);i++)for(let j=0;j<5;j++)results.push(scan(im,i,j,k))
}
fs.writeFileSync('outlines.js','const silhouettes='+JSON.stringify(results)+'\n')
