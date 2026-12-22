// Build a static site with versioned request paths and a revalidated entry point.
const fs=require('node:fs'),path=require('node:path')
const dir=path.resolve(__dirname,'..'),out=path.join(dir,'dist'),version=require('../package.json').version
if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Invalid version')
const prefix='v'+version
const page=fs.readFileSync(path.join(dir,'index.html'),'utf8')
const dest=path.join(out,prefix)
fs.mkdirSync(dest,{recursive:true})
for(const [,file] of page.matchAll(/(?:href|src)="([a-z.]+)"/g))fs.copyFileSync(path.join(dir,file),path.join(dest,file))
fs.cpSync(path.join(dir,'assets'),path.join(dest,'assets'),{recursive:true})
fs.writeFileSync(path.join(out,'index.html'),page.replace('./app.webmanifest','../app.webmanifest').replace('<head>','<head><base href="'+prefix+'/">'))
fs.writeFileSync(path.join(out,'app.webmanifest'),fs.readFileSync(path.join(dir,'app.webmanifest'),'utf8').replaceAll('assets/',prefix+'/assets/'))
fs.writeFileSync(path.join(out,'_headers'),'/app.webmanifest\n  Content-Type: application/manifest+json\n  Cache-Control: no-cache\n/\n  Cache-Control: no-cache\n/index.html\n  Cache-Control: no-cache\n/'+prefix+'/*\n  Cache-Control: public, max-age=31536000, immutable\n')
console.log('Static site ready in dist, version '+prefix)
