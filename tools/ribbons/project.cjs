const fs=require('fs'),{createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas')
const {min,max,ceil,floor,hypot,abs}=Math
function raster(c,meshes,ox,oy,k,ang){
 const W=c.width,H=c.height,g=c.getContext('2d'),depth=new Float32Array(W*H).fill(-1e5)
 const buf=g.getImageData(0,0,W,H),D=buf.data,r=Math.sqrt(1-ang*ang)
 const ns=Array(meshes.length).fill(0),owners=new Uint8Array(W*H)
 for(let id=0;id<meshes.length;id++){
 const pts=meshes[id].map(([x,y,z],i)=>[ox+k*(x-920),oy+k*(ang*(y-900)-r*z),ang*z+r*(y-900),i%11])
 const col=[[226,231,163],[255,228,135],[255,132,42]][id%3],edge=[[34,92,32],[254,175,6],[220,84,13]][id%3]
 function tri(a,b,d){
 let ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=d[0]-a[0],by=d[1]-a[1],bz=d[2]-a[2],det=ax*by-bx*ay
 let nx=(ay*bz-az*by)*k,ny=(az*bx-ax*bz)*k,nz=det
 let light=.58+.45*max(-.5,Math.sign(nz)*(-nx*.45-ny*.54+nz*.79)/hypot(nx,ny,nz))
 if(abs(det)<1e-7)return
 let x0=max(0,ceil(min(a[0],b[0],d[0]))),x1=min(W-1,floor(max(a[0],b[0],d[0]))),y0=max(0,ceil(min(a[1],b[1],d[1]))),y1=min(H-1,floor(max(a[1],b[1],d[1])))
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 let u=((x-a[0])*by-(y-a[1])*bx)/det,v=((y-a[1])*ax-(x-a[0])*ay)/det
 if(u<0||v<0||u+v>1)continue
 let z=a[2]+az*u+bz*v,i=x+y*W
 if(z<depth[i])continue
 depth[i]=z;owners[i]=id+1
 let j=a[3]+u*(b[3]-a[3])+v*(d[3]-a[3]),paint=j<.34||j>9.66?edge:col
 for(let l=0;l<3;l++)D[i*4+l]=paint[l]*light
 D[i*4+3]=255
 }
 }
 for(let i=0;i<528;i++)if(i%11<10){tri(pts[i],pts[i+1],pts[i+12]);tri(pts[i],pts[i+12],pts[i+11])}
 }
 g.putImageData(buf,0,0)
 for(let i of owners)if(i)ns[i-1]++
 return ns
}
module.exports=raster
