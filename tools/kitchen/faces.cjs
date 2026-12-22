const {profiles,wave,norm,boundary,rim}=require('./knife.cjs')
const rad=Math.PI/180
const mix=(a,b,k)=>a.map((v,i)=>v*(1-k)+b[i]*k)
const sat=n=>Math.max(0,Math.min(1,n))
module.exports=function faces({start,end,R,p,h,turn},sample,texture,top){
 const strips=[]
 for(const [b,dir] of [[start,-1],[end,1]]){
  const pressure=require("./pressure.cjs")(b),deg=norm(b),profile=profiles[deg],edges=profile[0],phi=(b+turn)*rad
  if(dir*Math.cos(phi)<=0)continue
  const line=[]
  for(let i=0;i<=1400;i++){
   let t=i/1400,a=boundary(b,t)+turn
   line.push([Math.abs(t*Math.cos(a*rad)),t*Math.sin(a*rad),t])
  }
  function column(u){
   if(u*Math.cos(phi)<0)return
   let f=Math.abs(u),l=0,r=line.length-1
   if(f>line[r][0])return
   while(r-l>1){let j=(l+r)>>1;if(line[j][0]<f)l=j;else r=j}
   let t=line[l][2],v=line[l][1]
   return input=>{
    let q=(input-v)*p*R/h
    if(q<-.09||q>1.09)return
    const noise=wave(t,deg),jitter=.005*wave(t*1.8+q*.022,deg*.35)+.003*wave(t*4+q*.33,deg)
    let d=t+q*(noise*.007+.008*Math.sin(8*t+deg))+.004*q*wave(t+q*.13,deg)+jitter*q
    if(d<-.003||d>1+.008*noise)return
    const relax=sat((q-.35)*1.6)
    let z=q+relax*(v-u*Math.tan(phi))*p*R/h*.87+.012*wave(t*2.2+q*.062,deg)+.012*noise*(1-relax)+.009*wave(t*4+q*.02,deg)
    if(z>1)return
    // Invert the displaced layer coordinates, dragging curds and red sauce
    // down individual knife tracks. A few strands stick to the blade.
    const drag=pressure.pick(t,0)
    let smear=Math.max(0,wave(t*2.71+q*.014,deg+dir)*.61+.34*wave(t*5.3,deg)-.30)
    z=pressure.depth(t,z)-smear*.115*sat((q-.27)*4)*sat((1-q)*6)
    z=Math.max(-.05,z)
    d+=drag*.085*Math.sin(deg+15*t)*sat(z*4)+.009*wave(t+z*.21,deg+dir)*sat(z*2)
    let s=1000*d,ix=0
    while(ix<edges.length-1&&edges[ix+1]<s)ix++
    let color
    if(ix===edges.length-1){
      let tx=1474+(s-edges[ix])*.46
      color=sample(texture,tx+12,314+470*z)
    }else{
      const [,x0,x1,lean]=profile[1+ix],k=sat((s-edges[ix])/(edges[ix+1]-edges[ix]))
      let y=341+412*z+sat((z-.60)/.4)*42+8*noise*(1-relax),xt=x0+k*(x1-x0)
      xt+=lean*sat(z/.66)+6*Math.sin(9*z+ix)*z+3*wave(d+z*.05,ix)*z
      let veg=sample(texture,xt,Math.max(323,y))
      let bed=sample(texture,88+d*1410+45*Math.sin(deg),Math.max(333,y+3*Math.sin(s*.032)))
      color=mix(veg,bed,sat((z-.60)*8))
      const uv=Math.max(0,t-.28*drag*h/(p*R)*Math.sin(phi)),factor=turn?1:.94
      const crown=top(boundary(b,t)-dir*drag*(3+3*wave(t*.57,start)),uv).map(ch=>ch*factor)
      if(z>.51&&z<.84&&Math.sin(347*t+q*7+deg)*wave(t*3+q*.14,deg)>.69)color=mix(color,bed,.28)
      color=mix(crown,color,sat(q*4.6+.055*wave(t*3+q*.2,deg)+.12))
    }
    const shade=(turn===0?(dir===1?.94:1.02):1.06)*(1-.085*z)*(.85+.15*sat(d*10))*(.98+.066*Math.sin(59*t+z*2)+.035*wave(t*2+z*.11,deg))
    return {color,shade}
   }
  }
  strips.push(column)
 }
 return u=>strips.map(s=>s(u)).filter(Boolean)
}
