const fs=require('fs'), {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas')
const read=f=>fs.readFileSync(f),dir=process.argv[2],dest=process.argv[3]||'.'
const buf=read(dir+'/live.bin'),raw=new Float64Array(buf.buffer,buf.byteOffset,buf.byteLength/8)
const groups=require("./groups.json")
const small=new Uint16Array(raw.length)
let off=0,out=0
for(const drop of groups.ends)for(let j=0;j<90;j++){
 for(let k=0;k<drop*1617;k++){
  const v=raw[off+k]
  if(!Number.isFinite(v)||v<0||v>2047)throw Error(v)
  small[out++]=Math.round(v*32)
 }
 off+=drop*1617
}
if(off!==raw.length||out!==small.length)throw Error('Unexpected motion cache length')
const data=[{end:require('./settled.json'),original:require('./single.json'),groups,bytes:Buffer.from(small.buffer).toString('base64')}]
const draw=read('project.cjs').toString().split('\n').slice(1).join('\n').split('module.exports=')[0]+'\n'+read('replay.cjs').toString().split("const raster=require('./project.cjs')")[1].split('module.exports=')[0]
GlobalFonts.registerFromPath('../../assets/Caveat_700Bold.ttf','Hand')
GlobalFonts.registerFromPath('../../assets/Nunito_700Bold.ttf','Label')
;(async()=>{
 const plates=['single.webp','../../assets/slicer.webp'],images=await Promise.all(plates.map(f=>loadImage(f)))
 const wood=createCanvas(1536,1024);wood.getContext('2d').drawImage(await loadImage('worktop.png'),0,0)
 const uri=['data:image/jpeg;base64,'+wood.toBuffer('image/jpeg',86).toString('base64'),...plates.map(x=>'data:image/webp;base64,'+read(x).toString('base64'))]
 const file=read('review.html').toString().replace('/*FONT*/',()=>read('../../assets/Nunito_700Bold.ttf').toString('base64')).replace('/*DRAW*/',()=>draw).replace('/*RUNS*/',()=>JSON.stringify(data)).replace('/*ART*/',()=>JSON.stringify(uri))
 fs.writeFileSync(dest+'/Winter-Blooms-Ribbon-Replay-v1.4.7.html',file)
 const canvas=createCanvas(1440,728),g=canvas.getContext('2d')
 g.fillStyle='#081e25';g.fillRect(0,0,1440,728)
 for(let j=0;j<2;j++){
  let x=24+702*j
  g.fillStyle='#ffda87';g.font='bold 40px Label';g.fillText(j?'Grouped drops':'Single drops',x,64)
  g.fillStyle='#edf8ef';g.font='bold 34px Label';g.fillText('15 ribbons',x+388,63)
  g.drawImage(images[j],555,391,716,633,x,94,690,610)
 }
 fs.writeFileSync(dest+'/Winter-Blooms-Ribbon-Comparison-v1.4.7.jpg',canvas.toBuffer('image/jpeg',96))
})()
