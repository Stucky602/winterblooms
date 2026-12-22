const fs=require('fs'),{createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas')
const {snapshot,paint}=require('../study146/replay.cjs')
const dir=process.argv[2]
const read=f=>fs.readFileSync(dir+'/'+f)
const runs=['fixed','live'].map((name,i)=>{
 const buf=read(name+'.bin')
 return {data:new Float64Array(buf.buffer,buf.byteOffset,buf.byteLength/8),end:JSON.parse(read(name+'.json')),locked:i===0}
})
GlobalFonts.registerFromPath('../../assets/Caveat_700Bold.ttf','Hand')
GlobalFonts.registerFromPath('../../assets/Nunito_700Bold.ttf','Label')
const out=createCanvas(1280,880),g=out.getContext('2d'),work=createCanvas(600,596)
function label(t,x,y,font='bold 25px Label',color='#edf8ef'){g.fillStyle=color;g.font=font;g.fillText(t,x,y)}
;(async()=>{
 const wood=await loadImage('../ribbons/worktop.png'),arts=await Promise.all([loadImage(dir+'/before.webp'),loadImage('../ribbons/before.webp')])
 for(let frame=0;frame<780;frame++){
   // Regular speed through drop 5, then half speed through the last landing.
   const f=frame<450?frame:Math.min(540,450+Math.floor((frame-450)/2))
   const i=Math.min(5,Math.floor(f/90)),j=f%90
   const finish=frame>=684
   g.fillStyle='#081f26';g.fillRect(0,0,1280,880)
   label('The ribbon pile',31,66,'65px Hand','#ffdb94')
   const crop=['Zucchini','Yellow squash','Carrot'][i%3]
   label(finish?'Finished game art':frame>=630?'Settled meshes':(i+1)+' of 6    /    '+crop+(i===5?'    /    Half speed':''),718,55,'bold 28px Label','#ffdb94')
   for(let d=0;d<2;d++){
    const x=30+d*620
    label(d?'1.4.6    ·    All ribbons can move':'1.4.5    ·    Earlier ribbons stay fixed',x,128,'bold 28px Label')
    if(finish)g.drawImage(arts[d],580,489,450,447,x,153,600,596)
    else{
     paint(work,snapshot(runs[d],f),f,wood,frame>=630?'board':'side')
     g.drawImage(work,x,153)
    }
   }
   for(let k=0;k<6;k++){
     g.fillStyle='#31504e';g.fillRect(30+205*k,780,195,6)
     g.fillStyle='#fec36d';g.fillRect(30+205*k,780,195*Math.min(1,Math.max(0,(f-k*90)/90)),6)
   }
   label(finish?'Same cuts and grip paths. The new version also models friction against the board and other strips.':
   frame>=630?'Each pile viewed from the game camera.':i===5?'Watch the yellow squash shift as the last carrot lands.':
   j<60?'The gold dots show where each ribbon is held.':'Released. The strips on the right can slide, bend and settle together.',30,839,'bold 24px Label','#c7e1d6')
   if(!process.stdout.write(out.data()))await new Promise(done=>process.stdout.once('drain',done))
 }
})()
