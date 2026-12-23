const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..')
const version=require('../package.json').version
const notes=require('../changes.js')
const worker=fs.readFileSync(path.join(__dirname,'worker.js'),'utf8')
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex')
for(const dir of [root,path.join(root,'dist')]){
 const read=f=>fs.readFileSync(path.join(dir,f))
 const html=read('index.html').toString(),script=read('sw.js').toString()
 const files=JSON.parse(script.split(',files=')[1].split(';\n')[0])
 assert(script.startsWith('const edition="'+version+'",historyNotes='+JSON.stringify(notes)+',fingerprint="'+hash(JSON.stringify(files)+worker+JSON.stringify(notes)).slice(0,16)+'"'))
 assert(script.endsWith('\nconst entry='+JSON.stringify(html)+';\n'+worker))
 assert(html.includes('name="version" content="'+version+'"'))
 assert(!html.includes('<base'))
 const resolve=(s,base='')=>path.posix.normalize(path.posix.join(base,s))
 const deps=new Set(['index.html',...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g),m=>resolve(m[1]))])
 const sheet=Array.from(deps).find(f=>f.endsWith('style.css'))
 const css=read(sheet).toString()
 for(const [,ref] of css.matchAll(/url\(([^)]+)\)/g)){deps.add(resolve(ref,path.posix.dirname(sheet)));assert.equal(resolve(ref),resolve(ref,path.posix.dirname(sheet)),'Inline art base mismatch '+ref)}
 const manifest=JSON.parse(read('app.webmanifest'))
 assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone')
 for(const icon of manifest.icons)deps.add(icon.src)
 assert.deepEqual([...deps].sort(),Object.keys(files))
 for(const f of deps){
  assert(!f.startsWith('..'))
  assert.equal(hash(read(f)),files[f],f)
  if(!['index.html','app.webmanifest',sheet].includes(f))assert(read(f).equals(fs.readFileSync(path.join(root,f.replace(/^v\d+\.\d+\.\d+\//,'')))),f)
 }
 assert.equal(css.replace(/v\d+\.\d+\.\d+\//g,''),fs.readFileSync(path.join(root,'style.css'),'utf8'))
 for(const n of [32,180,192,512]){
  const png=read([...deps].find(f=>f.endsWith('icon-'+n+'.png')))
  assert.equal(png.readUInt32BE(16),n);assert.equal(png.readUInt32BE(20),n);assert.equal(png[25],2)
 }
 assert(read('_headers').toString().includes('/sw.js\n  Cache-Control: no-store'))
 console.log((dir===root?'Source':'Web')+' '+version+' · '+deps.size+'/'+deps.size+' offline files, launch scope, hashes and 4 icons passed.')
}
