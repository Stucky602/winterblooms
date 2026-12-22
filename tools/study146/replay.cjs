// Shared camera for the movie and the offline trajectory viewer.
const raster=require('./project.cjs')
function snapshot(run,f){
 const i=Math.min(5,Math.floor(f/90)),j=f%90
 if(f>=540)return run.end
 let out=run.locked?run.end.slice(0,i):[]
 let x=1617*(run.locked?f:45*i*(i+1)+j*(i+1))
 for(let k=out.length;k<=i;k++){
  const m=[]
  for(let v=0;v<539;v++){m.push([run.data[x],run.data[x+1],run.data[x+2]]);x+=3}
  out.push(m)
 }
 return out
}
function paint(c,piles,f,wood,view='side',angle=0,highlight=false){
 const w=c.getContext('2d'),W=c.width,H=c.height,Q=W/580
 const a=view==='top'?.99998:view==='board'?.80:.53,r=Math.sqrt(1-a*a)
 const k=Q*(view==='top'?1.42:view==='board'?1.29:1),cx=W/2,cy=H*(view==='side'?.775:.52)
 const shift=view==='side'?0:1
 if(angle){
  let s=Math.sin(angle),co=Math.cos(angle)
  piles=piles.map(m=>m.map(([x,y,z])=>[805+co*(x-805)-s*(y-900),900+s*(x-805)+co*(y-900),z]))
 }
 w.fillStyle='#143238';w.fillRect(0,0,W,H)
 const line=shift?0:cy-258*k*a
 w.drawImage(wood,744,494,638,502,0,line,W,H-line)
 w.fillStyle='#1f100545';w.fillRect(0,line,W,H-line)
 if(highlight&&piles.length>1)piles=piles.slice(0,-1)
 for(const m of piles){
  w.beginPath()
  for(let i=0;i<528;i+=11)for(let j=0;j<10;j+=2){
   for(let h of [0,2,13,11]){
    const [x,y,z]=m[i+j+h],X=cx+(x-805+.07*z)*k,Y=cy+((y-900)*a+4+.04*z)*k
    if(!h)w.moveTo(X,Y);else w.lineTo(X,Y)
   }
   w.closePath()
  }
  w.shadowColor='#1a0803c9';w.shadowBlur=12*Q;w.shadowOffsetY=4*Q
  w.fillStyle='#1706018c';w.fill();w.shadowColor='transparent'
 }
 raster(c,piles,cx,cy,k,a)
 if(f<540&&f%90<60&&view==='side'&&(!highlight||f<90)){
  const [x,y,z]=piles[piles.length-1][5],u=cx+(x-805)*k,h=cy+k*(a*(y-900)-r*z)
  w.fillStyle='#ffdc8b';w.fillRect(u-Q,0,2*Q,h)
  w.beginPath();w.arc(u,h,5*Q,0,2*Math.PI);w.fill()
 }
}
module.exports={snapshot,paint}
