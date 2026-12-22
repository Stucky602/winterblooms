const fs=require('fs'),assert=require('node:assert/strict')
const read=name=>{const b=fs.readFileSync(process.argv[2]+'/'+name+'.bin');return new Float64Array(b.buffer,b.byteOffset,b.length/8)}
const old=read('fixed'),a=read('live'),b=read('control'),g=read('ghost'),n=539*3
assert.equal(old.length,540*n)
for(let s of [a,b,g])assert.equal(s.length,1890*n)
const index=(i,f,id)=>(45*i*(i+1)+f*(i+1)+id)*n
function compare(p,q,r,s){
 let mean=0,peak=0
 for(let i=0;i<n;i+=3){
 const d=Math.hypot(p[r+i]-q[s+i],p[r+i+1]-q[s+i+1],p[r+i+2]-q[s+i+2])
 mean+=d;peak=Math.max(peak,d)
 }
 return [mean/539,peak]
}
for(let j=0;j<index(5,0,0);j++)assert.equal(a[j],g[j])
for(let j=0;j<90*n;j++)assert.equal(a[j],b[j])
for(let i=0;i<6;i++){
 for(let f=0;f<60;f++)for(let j=9;j<24;j++){
  for(let m of [a,b])assert.equal(m[index(i,f,i)+j],old[(90*i+f)*n+j])
 }
 const movements=[]
 for(let id=0;id<i;id++){
  let first=index(i,0,id),last=index(i,89,id)
  for(let f=1;f<90;f++)assert.equal(compare(b,b,first,index(i,f,id))[1],0)
  let [avg,peak]=compare(a,a,first,last)
  assert(avg>0);movements.push(avg.toFixed(2))
  if(i===5){
   const [delta,max]=compare(a,g,last,last)
   assert(delta>0)
   console.log('Layer',id+1,'with vs without contact from last carrot, mean',delta.toFixed(3),'max',max.toFixed(3))
  }
 }
 console.log('Drop',i+1,'matched grips. Mean displacement per earlier layer in board units',movements.join(' '))
}
console.log('All earlier layers remained fixed throughout the friction control. First drop identical between control and live.')
