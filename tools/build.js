const fs=require('node:fs'),path=require('node:path')
const base=path.resolve(__dirname,'..')
const read=f=>fs.readFileSync(path.join(base,f),'utf8')
const version=require('../package.json').version
const file=path.join(base,'..','Steve-and-Sharis-Winter-of-Blooms-v'+version+'.html')
// Blob URLs keep megabytes of repeated CSS out of each cell's computed style.
const images={}
const css=read("style.css").replace(/url\((assets\/[\w.-]+\.ttf)\)/g,(_,f)=>"url(data:font/ttf;base64,"+fs.readFileSync(path.join(base,f)).toString("base64")+")").replace(/--([a-z]+):url\((assets\/[\w.-]+\.webp)\)/g,(_,k,f)=>{
 images[k]=fs.readFileSync(path.join(base,f)).toString('base64')
 return '--'+k+':none'
})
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
