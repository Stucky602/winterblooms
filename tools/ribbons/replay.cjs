// Shared camera for the movie and the offline trajectory viewer.
const raster=require('./project.cjs')
function snapshot(run,f){
 if(f>=run.groups.ends.length*90)return run.end
 const i=Math.floor(f/90),j=f%90
 const ends=run.groups.ends,start=1617*(90*ends.slice(0,i).reduce((a,b)=>a+b,0)+j*ends[i])
 return Array.from({length:ends[i]},(_,id)=>Array.from({length:539},(_,v)=>{
  const k=start+id*1617+3*v
  return [run.data[k],run.data[k+1],run.data[k+2]]
 }))
}
function paint(c,piles,f,wood,view='side',angle=0,highlight=false,groups=null){
 const w=c.getContext('2d'),W=c.width,H=c.height,Q=W/580
 const a=view==='top'?.99998:view==='board'?.80:.53,r=Math.sqrt(1-a*a)
 const k=Q*(view==='top'?0.88:view==='board'?0.91:0.87),cx=W/2,cy=H*(view==='side'?.775:.52)
 const shift=view==='side'?0:1
 if(angle){
  let s=Math.sin(angle),co=Math.cos(angle)
  piles=piles.map(m=>m.map(([x,y,z])=>[920+co*(x-920)-s*(y-900),900+s*(x-920)+co*(y-900),z]))
 }
 w.fillStyle='#143238';w.fillRect(0,0,W,H)
 const line=shift?0:cy-258*k*a
 w.drawImage(wood,744,494,638,502,0,line,W,H-line)
 w.fillStyle='#1f100545';w.fillRect(0,line,W,H-line)
  const batch=Math.floor(f/90),first=groups&&batch?groups.ends[batch-1]:0
 if(highlight&&first)piles=piles.slice(0,first)
 for(const m of piles){
  w.beginPath()
  for(let i=0;i<528;i+=11)for(let j=0;j<10;j+=2){
   for(let h of [0,2,13,11]){
    const [x,y,z]=m[i+j+h],X=cx+(x-920+.07*z)*k,Y=cy+((y-900)*a+4+.04*z)*k
    if(!h)w.moveTo(X,Y);else w.lineTo(X,Y)
   }
   w.closePath()
  }
  w.shadowColor='#1a0803c9';w.shadowBlur=12*Q;w.shadowOffsetY=4*Q
  w.fillStyle='#1706018c';w.fill();w.shadowColor='transparent'
 }
 raster(c,piles,cx,cy,k,a)
 if(groups&&batch<groups.ends.length&&view==='side'&&(!highlight||!first))for(let id=first;id<piles.length;id++){
  if((f%90)*5>=300+groups.delays[id])continue
  const [x,y,z]=piles[id][5],u=cx+(x-920)*k,h=cy+k*(a*(y-900)-r*z)
  w.fillStyle='#ffdc8b';w.fillRect(u-Q,0,2*Q,h)
  w.beginPath();w.arc(u,h,5*Q,0,2*Math.PI);w.fill()
 }
}
module.exports={snapshot,paint}
