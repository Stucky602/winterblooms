// Optional sharp-based sampling of the central text areas of the production sheets.
const sharp=require('sharp'),path=require('node:path')
const L=rgb=>rgb.map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((a,c,i)=>a+c*[.2126,.7152,.0722][i],0)
const ink='fffaed'
;(async()=>{
 for(const [name,color,x0,x1,y0,y1] of [
  ['slate','d0deeb',0,1,0,1],['pine',ink,.13,.87,.25,.75],['jam','ffffff',.23,.77,.32,.68],
  ['stake','351706',.15,.83,.29,.71],['biscuit','210e00',.21,.79,.25,.75],
  ['envelope','f5eddb',.34,.81,.18,.81],['cocoa','f5eddb',.34,.81,.2,.8]
 ]){
  const {data,info:{width:w,height:h}}=await sharp(path.resolve(__dirname,'..','assets',name+'.webp')).removeAlpha().raw().toBuffer({resolveWithObject:true})
  let fg=L(color.match(/../g).map(x=>parseInt(x,16))),values=[]
  for(let y=Math.floor(h*y0);y<h*y1;y+=2)for(let x=Math.floor(w*x0);x<w*x1;x+=2){
   const c=3*(y*w+x),bg=L(Array.from(data.subarray(c,c+3)).map((v,k)=>name==='biscuit'?v*(115/255)+[255,207,129][k]*(140/255):name==='jam'?v*.83*(136/255)+[50,5,0][k]*(119/255):Math.min(255,v*({stake:1.12,envelope:.90}[name]||1))))
   values.push((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05))
  }
  values.sort((a,b)=>a-b)
  const p=q=>values[Math.floor(values.length*q)].toFixed(2)
  console.log(name+' · sampled text area, estimated minimum '+p(0)+', 1st percentile '+p(.01)+', median '+p(.5)+' · '+(100*values.filter(n=>n>=4.5).length/values.length).toFixed(2)+'% at 4.5 or better')
 }
})()
