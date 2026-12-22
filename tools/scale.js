// Compare whole plant silhouettes against bare beds. Requires the optional pngjs module.
const {PNG}=require('pngjs'),fs=require('fs')
const a=PNG.sync.read(fs.readFileSync('pixbatch.png'))
if(a.width!==1800||a.height!==8610)throw Error('Capture the room grid at 1800 by 8610')
for(let i=0;i<35;i++){
 let x0=300,x1=-1,y0=200,y1=-1
 for(let y=0;y<200;y++)for(let x=0;x<300;x++){
  let p=4*((246*i+y)*a.width+x)
  if([0,1,2].some(c=>Math.abs(a.data[p+c]-a.data[p+c+4800])>24)){
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
 }
 console.log(i+1,(1+x1-x0)+'×'+(1+y1-y0))
}
