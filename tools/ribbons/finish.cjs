// Registered close-up for the two places where an orange strip folds tightly
// around a yellow strip. Keep all other folds and the board untouched.
const {createCanvas,loadImage}=require('@napi-rs/canvas')
module.exports=async function finish(ctx,owners,W,H,S){
 const stage=createCanvas(W,H).getContext('2d')
 stage.drawImage(await loadImage('folds.png'),187*S,239*S,500*S,330*S)
 const detail=stage.getImageData(0,0,W,H).data
 const frame=ctx.getImageData(0,0,W,H),d=frame.data
 const smooth=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
 for(let y=289*S;y<537*S;y++)for(let x=221*S;x<595*S;x++){
  const n=y*W+x,id=owners[n],u=x/S-187,v=y/S-239
  // Fade along the food, away from the contact seam. A narrow allowance
  // along the silhouette keeps the thickness of the vegetable skin visible.
  const left=Math.hypot((u-130)/89,(v-171)/103)
  const right=Math.hypot((u-287)/104,(v-203)/94)
  const center=left<right,dist=Math.min(left,right)
  if(dist>1)continue
  const target=center?[8,9]:[11,12]
  let w=smooth((1-dist)/.21)
  if(!target.includes(id)){
   let near=15
   for(let j=-12;j<=12;j+=2)for(let i=-12;i<=12;i+=2){
    if(target.includes(owners[n+i+j*W]))near=Math.min(near,Math.hypot(i,j))
   }
   w*=smooth((12-near)/8)
  }
  for(let k=n*4;k<n*4+3;k++)d[k]+=(detail[k]-d[k])*w
 }
 ctx.putImageData(frame,0,0)
}
