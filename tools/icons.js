// Export opaque, square icons. The OS provides its own corner mask.
const sharp=require('sharp')
;(async()=>{
 for(const n of [32,180,192,512])await sharp('ui-source/icon.png').removeAlpha().resize(n,n).png().toFile('assets/icon-'+n+'.png')
 await sharp('ui-source/icon.png').resize(192,192).webp({quality:94}).toFile('assets/appicon.webp')
})()
