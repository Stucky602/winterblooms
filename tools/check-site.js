// Check every generated file, including CSS variables used by inline styles.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..'),out=path.join(root,'dist')
const v='v'+require('../package.json').version
const html=fs.readFileSync(path.join(out,'index.html'),'utf8')
assert(html.includes('<base href="'+v+'/">'))
const files=Array.from(html.matchAll(/(?:src|href)="([a-z.]+)"/g),m=>m[1])
const css=fs.readFileSync(path.join(out,v,'style.css'),'utf8')
const assets=new Set(Array.from(css.matchAll(/url\((assets\/[\w.-]+)\)/g),m=>m[1]))
assert.equal(assets.size,43)
for(const file of [...files,...assets]){
 assert(fs.readFileSync(path.join(root,file)).equals(fs.readFileSync(path.join(out,v,file))),file)
}
assert(html.includes('name="version" content="'+v.slice(1)+'"'))
console.log(v+' site verified, '+files.length+' dependencies and '+assets.size+' font and art files matched source.')
const manifest=JSON.parse(fs.readFileSync(path.join(out,'app.webmanifest')))
assert.equal(manifest.display,'standalone')
assert.equal(manifest.start_url,'./')
assert.equal(manifest.scope,'./')
assert(html.includes('rel="manifest" href="../app.webmanifest"'))
for(const n of [32,180,192,512]){
 const relative='assets/icon-'+n+'.png'
 const icon=fs.readFileSync(path.join(out,v,relative))
 assert.equal(icon.readUInt32BE(16),n)
 assert.equal(icon.readUInt32BE(20),n)
 assert.equal(icon[25],2)
 if(n<192)assert(html.includes('href="'+relative+'"'))
 else assert(manifest.icons.some(x=>x.src===v+'/'+relative&&x.sizes===n+'x'+n))
}
console.log('4/4 opaque PNG icons and the stable standalone launch path verified.')
