// Generated food texture aligned to the measured mesh. Transfer food detail only
// inside a projected strip. Preserve the depth test and discard stray texture
// from neighboring vegetables. Unoccupied board receives soft shadows only.
const {createCanvas,loadImage}=require('@napi-rs/canvas')
module.exports=async function material(ctx,owners,W,H,S,pile){
 const src=await loadImage('surface.png')
 const p=createCanvas(W,H).getContext('2d')
 p.drawImage(src,-28*S,79*S,840*S,630*S)
 const pixels=ctx.getImageData(0,0,W,H),data=pixels.data,lit=p.getImageData(0,0,W,H).data
 for(let y=92*S;y<696*S;y++)for(let x=70*S;x<735*S;x++){
  const n=x+y*W,i=4*n,id=owners[n]
  const r=lit[i],g=lit[i+1],b=lit[i+2]
  if(!id){
    if(lit[i+3]===255&&g<72&&g<data[i+1]&&r<data[i]&&g<.73*r){
     let weight=Math.max(0,Math.min(1,(x/S-78)/56,(732-x/S)/72,(y/S-107)/54,(694-y/S)/54))
     for(let j=0;j<3;j++)data[i+j]+=weight*.52*(lit[i+j]-data[i+j])
    }
    continue
  }
  const kind=pile[id-1].kind
  const soft=(x)=>Math.min(1,Math.max(0,x))
  const valid=kind===2?soft((r-92)/36)*soft((r-1.28*g)/26)*soft((g-1.15*b)/21):soft((g-27)/24)*soft((g-r*.68)/20)
  if(!valid)continue
  const rim=kind!==2&&data[i+2]<44
  const weight=valid*(rim?.23:kind===2?.90:.93)
  for(let j=0;j<3;j++)data[i+j]=(1-weight)*data[i+j]+weight*lit[i+j]
 }
 ctx.putImageData(pixels,0,0)
}
