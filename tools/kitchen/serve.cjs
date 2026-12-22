// Run from this directory with @napi-rs/canvas. Angles measured clockwise in the tart plane.
// The hand-traced 15-degree samples follow the top lip of the front tart in sides.png.
// Inverse sampling straightens the oblique oven artwork before the cuts.
const {createCanvas,loadImage}=require('@napi-rs/canvas'), fs=require('fs'),assert=require('node:assert')
const rad=Math.PI/180,points=[[618,241],[621,277],[599,319],[559,355],[503,385],[444,402],[375,407],[307,400],[244,383],[192,355],[151,316],[132,277],[131,241],[150,207],[178,179],[221,156],[271,138],[325,126],[377,122],[431,127],[484,137],[530,156],[572,182],[601,210]]
function lip(deg){
 let t=(deg+360)%360/15,j=Math.floor(t),f=t-j
 return [0,1].map(i=>{
 let [a,b,c,d]=[-1,0,1,2].map(k=>points[(j+k+24)%24][i])
 return b+.5*f*((c-a)+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
 })
}
function sample(im,x,y){
 const i=(Math.floor(y)*im.width+Math.floor(x))*4,dx=x%1,dy=y%1,p=im.data,w=im.width*4
 return [0,1,2].map(k=>((1-dx)*p[i+k]+dx*p[i+k+4])*(1-dy)+((1-dx)*p[i+k+w]+dx*p[i+k+w+4])*dy)
}
function top(a,r){
 const [x,y]=lip(a),f=r/(1+.17*Math.sin(a*rad)*(1-r))
 return sample(oven,381+f*(x-381),236+f*(y-236))
}
let oven,fill
const {boundary,wave,rim}=require('./knife.cjs')
const faces=require('./faces.cjs')
const scale=3,canvas=createCanvas(1024*scale,1536*scale),c=canvas.getContext('2d')
const read=async(file,x,y,w,h)=>{let g=createCanvas(w,h).getContext('2d');g.drawImage(await loadImage(file),-x,-y);return g.getImageData(0,0,w,h)}
// Each piece is a single range from the same UV disk. Rotate only after separation.
const {pieces}=require('./cuts.json')
function serve({start,end,x,y,R,p,h,turn}){
 const size=Math.ceil(R+10),side=size*scale*2,layer=createCanvas(side,side),l=layer.getContext('2d'),data=l.createImageData(side,side)
 const paint=(i,color,k=1)=>{for(let j=0;j<3;j++)data.data[i+j]=color[j]*k;data.data[i+3]=255}
 const press=[start,end].map(b=>require('./pressure.cjs')(b))
 const cut=faces({start,end,R,p,h,turn},sample,fill,top)
 for(let i=0;i<side;i++){
  let u=(i/scale-size)/R
  if(Math.abs(u)>1.02)continue;const columns=cut(u)
  for(let j=0;j<side;j++){
   let v=(j/scale-size)/(p*R),a=Math.atan2(v,u)/rad-turn
   let r=Math.hypot(u,v)
   let inPiece=r<=1.02&&(a+720-boundary(start,r))%360 < boundary(end,r)-boundary(start,r)
   if(inPiece&&r<=rim(a)){
     let aa=a,rr=r,light=.95
     const l=(a+720-boundary(start,r))%360,ri=boundary(end,r)-boundary(start,r)-l
     let dist=Math.min(l,ri)*rad*r*R
     if(dist<32){
       const side=l<ri?0:1
       const d=press[side].pick(r,0)*Math.exp(-dist/9),sag=d*h/(p*R)
       aa=Math.atan2(v-sag*.28,u)/rad-turn
       rr=Math.min(1,Math.hypot(u,v-sag*.28))
       aa+=d*(side===0?1:-1)*(3+3*wave(r*.57,start))
       light-=d*(.68+.46*wave(r,start))
     }
     paint(4*(j*side+i),top(aa,rr),light);continue
   }
   let col,shade=1
   for(let column of columns){
    let hit=column(v)
    if(hit){col=hit.color;shade=hit.shade;break}
   }
   let w=Math.sqrt(Math.max(0,1-u*u)),b=Math.atan2(w,u)/rad
   let q=(v-w)*p*R/h
   if(!col&&(b-turn-boundary(start,1)+720)%360<boundary(end,1)-boundary(start,1)&&q>=-.04&&q<=1+.024*wave(u,4)&&Math.abs(u)<1){
    let t=(b*.63+32)*rad,[sx,sy]=lip(t/rad)
    col=sample(oven,sx+(377-sx)*.04*q,sy-3+q*53)
    shade=.85+.10*Math.sin(b*rad)
   }
   if(col)paint(4*(j*side+i),col,shade)
  }
 }
 l.putImageData(data,0,0)
 for(let [blur,dy,alpha] of [[12,7,.57],[3,2,.72],[0,0,0]]){
  c.shadowColor='rgba(36,11,2,'+alpha+')';c.shadowBlur=blur*scale;c.shadowOffsetY=dy*scale;c.shadowOffsetX=dy*.55*scale
  c.drawImage(layer,(x-size)*scale,(y-size)*scale)
 }
}
;(async()=>{
 oven=await read('../../masters/sides.png',768,512,768,512);fill=await read('section.png',0,0,1536,1024)
 let blank=await loadImage('place.png')
 c.drawImage(blank,0,0,canvas.width,canvas.height)
 for(let k=0;k<36000;k++)assert.equal(pieces.filter(({start,end})=>start+(k/100-start+720)%360<end).length,1)
 // Traces left by the server under the lifted edges.
 c.save(); c.scale(scale,scale)
 let seed=3092,uniform=()=>(seed=seed*16807%2147483647)/2147483647
 for(const {x,y,R,p,h,turn,start,end} of pieces)for(const [b,dir] of [[start,-1],[end,1]]){
   let a=(b+turn)*rad
   if(dir*Math.cos(a)<=0)continue
   for(let j=0;j<(turn?5:9);j++){
    const t=uniform()*.71+.12,cc=uniform()
    const ux=x+Math.cos(a)*R*t,uy=y+Math.sin(a)*p*R*t+h+(turn?1:2)
    const tint=cc<.5?'#912e0a':'#c87722'
    c.save();c.translate(ux,uy);c.rotate(Math.atan2(Math.sin(a)*p,Math.cos(a)))
    for(let k=0;k<40;k++){
      let xx=uniform()*14-7,yy=dir*(uniform()**2*11-2)
      c.beginPath();c.ellipse(xx,yy,1+uniform()*4,.4+uniform()*.8,dir*.25,0,Math.PI*2)
      c.fillStyle=tint+(k<5?'40':'15');c.fill()
    }
    if(cc<.64)for(let k=0;k<17;k++){
      const xx=(uniform()-.5)*13,yy=(uniform()**2)*dir*(turn?7:12)
      c.beginPath();c.ellipse(xx,yy,.48+uniform()*1.9,.52+uniform()*.86,uniform()*2,0,2*Math.PI)
      c.fillStyle=['#972e09','#aa4312','#e7cc8b','#e8d29b','#f8e0ac','#543b12'][k%6];c.fill()
    }
    c.restore()
   }
 }
 c.restore()
 pieces.forEach(serve)
 // Loose flakes follow the cuts. Concentrate them near the broken outer crust.
 let state=7481,rand=()=>((state=state*16807%2147483647)/2147483647)
 c.save();c.scale(scale,scale)
 for(let {x,y,R,p,h,turn,start,end} of pieces){
  for(let [b,dir] of [[start,-1],[end,1]]){
   let a=(turn+b)*rad
   if(dir*Math.cos(a)<0)continue
   for(let k=0;k<(turn===0?33:18);k++){
    let t=k<15?.84+.13*rand():.15+rand()*.75
    let u=x+R*t*Math.cos(a),v=y+p*R*t*Math.sin(a)+h
    let dist=3+rand()**2*(turn===0?33:12)
    u-=Math.sin(a)*dir*dist;v+=Math.cos(a)*dir*dist
    let r=.48+rand()**4*4.2
    c.beginPath()
    for(let j=0;j<8;j++){let f=r*(.63+.6*rand());c.lineTo(u+Math.cos(j*.785)*f,v+Math.sin(j*.785)*f*.75)}
    c.closePath();c.shadowColor='#461906b0';c.shadowBlur=3;c.shadowOffsetY=3;c.shadowOffsetX=1
    c.fillStyle=['#ba6e28','#e1a356','#f7c479','#be762f','#bb8237'][k%5];c.fill()
    c.shadowColor='transparent';c.fillStyle='#ffdf91';c.fillRect(u-r*.3,v-r*.6,r*.75,r*.38)
   }
  }
 }
 c.restore()
 let out=createCanvas(1024,1536),g=out.getContext('2d');// Explicit area filter for soft edges and small crumbs.
 const px=c.getImageData(0,0,canvas.width,canvas.height).data,img=g.createImageData(1024,1536)
 for(let y=665;y<1536;y++)for(let x=0;x<1024;x++){
  const i=(x+y*1024)*4
  for(let ch=0;ch<4;ch++){
   let s=0
   for(let a=0;a<scale;a++)for(let b=0;b<scale;b++)s+=px[4*((scale*y+a)*canvas.width+scale*x+b)+ch]
   img.data[i+ch]=s/(scale*scale)
  }
 }
 g.putImageData(img,0,0)
 // Window comes from kitchenView() in game. Do not ship a duplicate background.
 g.clearRect(0,0,1024,665)
 fs.writeFileSync('../../masters/plated.png',out.toBuffer('image/png'))
 console.log('36,000 angles sampled once each. Board 270°, Steve 45°, Shari 45°.')
})()
