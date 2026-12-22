// Generate the review clip from positions produced by drop.cpp.
const fs=require('fs'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas')
const {snapshot,paint}=require('./replay.cjs')
const groups=require('./groups.json')
const cache=fs.readFileSync(process.argv[2])
const run={data:new Float64Array(cache.buffer,cache.byteOffset,cache.byteLength/8),end:require('./settled.json'),groups}
GlobalFonts.registerFromPath('../../assets/Nunito_700Bold.ttf','Title')
const image=createCanvas(880,960),out=image.getContext('2d'),cell=createCanvas(824,794)
;(async()=>{
 const board=await loadImage('worktop.png'),meal=await loadImage('../../assets/slicer.webp')
 const limit=groups.ends.length*90
 for(let f=0;f<limit+145;f++){
  const g=Math.min(groups.ends.length-1,Math.floor(f/90)),num=groups.ends[g]-(groups.ends[g-1]||0)
  out.fillStyle='#081e25';out.fillRect(0,0,880,960)
  function label(t,x,y,size,color){out.font='bold '+size+'px Title';out.fillStyle=color;out.fillText(t,x,y)}
  label(f<limit?'Drop '+(g+1)+' of '+groups.ends.length:f<limit+55?'After the last drop':'The spiral tart recipe',28,57,38,'#ffdc8b')
  if(f<limit)label(num===3?'Three together':'Two together',570,55,32,'#edf8ef')
  if(f<limit+55){
   let frame=Math.min(f,limit)
   paint(cell,snapshot(run,frame),frame,board,f<limit?'side':'board',0,false,groups)
   out.drawImage(cell,28,85)
  }else out.drawImage(meal,487,243,810,781,28,85,824,794)
  label(f<limit?'The gold dots show where each slice is held.':'Five slices each of zucchini, yellow squash and carrot.',28,931,29,'#edf8ef')
  if(!process.stdout.write(image.data()))await new Promise(done=>process.stdout.once('drain',done))
 }
})()
