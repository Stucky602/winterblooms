// Publish either the repository root or dist. Both have their own precomputed worker.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..'),out=path.join(root,'dist')
const version=require('../package.json').version,notes=require('../changes.js')
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex')
const read=f=>fs.readFileSync(path.join(root,f))
const write=(f,b)=>{if(fs.existsSync(f)&&fs.readFileSync(f).equals(Buffer.from(b)))return;fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b)}
const order=(a,b)=>a.localeCompare(b,'en',{numeric:true})
if(notes[0].version!==version||notes.some(({version:v,items},i)=>!/^\d+\.\d+\.\d+$/.test(v)||!items.length||i&&order(notes[i-1].version,v)<=0))throw Error('Add high-level notes, newest version first.')
const index=read('index.html').toString()
if(!index.includes('name="version" content="'+version+'"'))throw Error('Version mismatch')
const template=read('tools/worker.js').toString()
// Run once after confirming the current build has been deployed, before the next edit.
// Pin only active URLs. Old releases may still occupy other folders in dist.
if(process.argv.includes('--pin')){
 require('./check-site.js')
 const files=JSON.parse(read('dist/sw.js').toString().split(',files=')[1].split(';\n')[0])
 const published={}
 for(const [dest,digest] of Object.entries(files)){
  if(dest==='index.html'||dest==='app.webmanifest')continue
  const logical=dest.replace(/^v\d+\.\d+\.\d+\//,'').replace(/^v\d+\.\d+\.\d+-style\.css$/,'style.css')
  if(logical===dest||Object.hasOwn(published,logical))throw Error('Unexpected published URL '+dest)
  published[logical]={digest,path:dest}
 }
 write(path.join(root,'tools/published.json'),JSON.stringify(published,null,1)+'\n')
 console.log('Pinned '+Object.keys(published).length+' active URLs from '+version)
 process.exit(0)
}
const frozen=JSON.parse(read('tools/published.json'))
const assets=fs.readdirSync(path.join(root,'assets')).filter(f=>/\.(ttf|png|webp)$/.test(f)).sort().map(f=>'assets/'+f)
const deps=Array.from(index.matchAll(/(?:src|href)="([a-z.]+)"/g),m=>m[1])
const headers='/\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n/sw.js\n  Cache-Control: no-store\n/app.webmanifest\n  Content-Type: application/manifest+json\n  Cache-Control: no-cache\n'
function publish(folder,list){
 const files=Object.fromEntries(list.sort().map(f=>[f,hash(fs.readFileSync(path.join(folder,f)))]))
 const fp=hash(JSON.stringify(files)+template+JSON.stringify(notes)).slice(0,16)
 write(path.join(folder,'sw.js'),'const edition='+JSON.stringify(version)+',historyNotes='+JSON.stringify(notes)+',fingerprint="'+fp+'",files='+JSON.stringify(files,null,1)+';\nconst entry='+JSON.stringify(fs.readFileSync(path.join(folder,'index.html'),'utf8'))+';\n'+template)
 console.log(path.basename(folder)+' · '+version+' · '+list.length+' verified offline files · '+fp)
}
const routes={}
function emit(file,content){
 const prior=frozen[file]
 // Inline CSS variables resolve against the document in some engines. Keep CSS beside index.
 const dest=prior&&prior.digest===hash(content)?prior.path:file==='style.css'?'v'+version+'-style.css':'v'+version+'/'+file
 routes[file]=dest
 write(path.join(out,dest),content)
}
for(const file of assets)emit(file,read(file))
for(const file of deps){
 let bytes=read(file)
 if(file==='style.css')bytes=Buffer.from(bytes.toString().replace(/url\((assets\/[\w.-]+)\)/g,(_,f)=>'url('+routes[f]+')'))
 emit(file,bytes)
}
const html=index.replace(/(href|src)="([^"]+)"/g,(all,key,f)=>routes[f]?key+'="'+routes[f]+'"':all)
const manifest=read('app.webmanifest').toString().replace(/assets\/icon-\d+.png/g,f=>routes[f])
write(path.join(out,'index.html'),html)
write(path.join(out,'app.webmanifest'),manifest)
write(path.join(out,'_headers'),headers+[...new Set(Object.values(routes).filter(f=>f.includes('/')).map(f=>f.split('/')[0]))].sort().map(dir=>'/'+dir+'/*\n  Cache-Control: public, max-age=31536000, immutable\n').join(''))
write(path.join(root,'_headers'),headers+'/*\n  Cache-Control: no-cache\n')
publish(root,['index.html','app.webmanifest',...assets,...deps])
publish(out,['index.html','app.webmanifest',...Object.values(routes)])
