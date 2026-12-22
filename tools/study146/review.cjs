const fs=require('fs'), {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas')
const read=f=>fs.readFileSync(f),dir=process.argv[2],dest=process.argv[3]||'.'
const data=['fixed','live','control','ghost'].map((name,i)=>{
 const b=read(dir+'/'+name+'.bin'),raw=new Float64Array(b.buffer,b.byteOffset,b.length/8)
 const small=Uint16Array.from(i===3?raw.subarray(1350*1617):raw,x=>{if(x<0||x>2047)throw Error(x);return Math.round(x*32)})
 return {end:JSON.parse(read(dir+'/'+name+'.json')),locked:i===0,bytes:Buffer.from(small.buffer).toString('base64')}
})
const draw=read('project.cjs').toString().split('\n').slice(1).join('\n').split('module.exports=')[0]+'\n'+read('replay.cjs').toString().split("const raster=require('./project.cjs')")[1].split('module.exports=')[0]
GlobalFonts.registerFromPath('../../assets/Caveat_700Bold.ttf','Hand')
GlobalFonts.registerFromPath('../../assets/Nunito_700Bold.ttf','Label')
;(async()=>{
 const plates=['before.webp','../ribbons/before.webp'],images=await Promise.all(plates.map(f=>loadImage(f)))
 const wood=createCanvas(1536,1024);wood.getContext('2d').drawImage(await loadImage('../ribbons/worktop.png'),0,0)
 const uri=['data:image/jpeg;base64,'+wood.toBuffer('image/jpeg',86).toString('base64'),...plates.map(x=>'data:image/webp;base64,'+read(x).toString('base64'))]
 const file=read('review.html').toString().replace('/*FONT*/',()=>read('../../assets/Nunito_700Bold.ttf').toString('base64')).replace('/*DRAW*/',()=>draw).replace('/*RUNS*/',()=>JSON.stringify(data)).replace('/*ART*/',()=>JSON.stringify(uri))
 fs.writeFileSync(dest+'/Winter-Blooms-Ribbon-Replay-v1.4.6.html',file)
 const canvas=createCanvas(1440,728),g=canvas.getContext('2d')
 g.fillStyle='#081e25';g.fillRect(0,0,1440,728)
 for(let j=0;j<2;j++){
  let x=24+702*j
  g.fillStyle='#ffda87';g.font='bold 40px Label';g.fillText(j?'1.4.6':'1.4.5',x,64)
  g.fillStyle='#edf8ef';g.font='bold 34px Label';g.fillText(j?'All six ribbons can move':'Earlier ribbons stay fixed',x+124,63)
  g.drawImage(images[j],535,470,535,480,x,94,690,610)
 }
 fs.writeFileSync(dest+'/Winter-Blooms-Ribbon-Comparison-v1.4.6.jpg',canvas.toBuffer('image/jpeg',96))
})()
