const fs=require('node:fs'),path=require('node:path')
const base=path.resolve(__dirname,'..')
const read=f=>fs.readFileSync(path.join(base,f),'utf8')
const version=require('../package.json').version
const file=path.join(base,'..','Steve-and-Sharis-Winter-of-Blooms-v'+version+'.html')
// Refresh both publishing layouts and check their offline inventories.
require('./release.js')
require('./check-site.js')

// Preserve the standalone HTML export. Direct background URLs and custom
// properties may share an image. Embed one Blob per distinct source file.
const images={}, keys=new Map()
const sheet=read('style.css')
const css=sheet.replace(/url\(\s*(['"]?)(assets\/[\w.-]+\.(?:ttf|webp))\1\s*\)/g,(_,quote,f)=>{
 if(f.endsWith('.ttf'))return 'url(data:font/ttf;base64,'+readBytes(f)+')'
 if(!keys.has(f)){
  const k='winter-embedded-'+keys.size
  keys.set(f,k)
  images[k]=readBytes(f)
 }
 return 'var(--'+keys.get(f)+')'
})
function readBytes(f){return fs.readFileSync(path.join(base,f)).toString('base64')}
for(const f of fs.readdirSync(path.join(base,'assets'))){
 if(f.endsWith('.webp')&&!keys.has('assets/'+f))throw Error('Unreferenced artwork: '+f)
}
const inline=`<script>
(function(art){
 for(const key of Object.keys(art)){
  const raw=atob(art[key]),bytes=new Uint8Array(raw.length)
  for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i)
  const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
  document.documentElement.style.setProperty('--'+key,'url("'+url+'")')
 }
})(${JSON.stringify(images)})
</script>`
const output=read('index.html').replace('<link rel="manifest" href="./app.webmanifest">','').replace(/href="(assets\/icon-\d+\.png)"/g,(_,name)=>'href="data:image/png;base64,'+fs.readFileSync(path.join(base,name)).toString('base64')+'"').replace(/<script src="([\w.-]+)"><\/script>/g,(_,f)=>'<script>\n'+read(f)+'\n</script>').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>'+inline)
if(/src=|href="style.css"|url\(assets\//.test(output)||!output.includes('name="version" content="'+version+'"')||Object.keys(images).length!==fs.readdirSync(path.join(base,'assets')).filter(f=>f.endsWith('.webp')).length)throw Error('Check dependencies and version')
fs.writeFileSync(file,output)
console.log('Built '+path.basename(file)+' · '+fs.statSync(file).size+' bytes')
