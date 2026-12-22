// Optional authoring task only. Run from the project root with sharp installed.
const sharp=require('sharp'),fs=require('node:fs')
;(async()=>{
 for(const name of fs.readdirSync('masters').filter(f=>f.endsWith('.png'))){
  const input='masters/'+name,output='assets/'+name.replace('.png','.webp')
  const a=await sharp(input).metadata()
  await sharp(input).webp({quality:95,alphaQuality:100,effort:5,smartSubsample:true}).toFile(output)
  const b=await sharp(output).metadata()
  if(a.width!==b.width||a.height!==b.height||a.hasAlpha!==b.hasAlpha)throw Error(name)
 }
})()
