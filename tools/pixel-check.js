// npm package pngjs. Read browser screenshots at device scale 1. No art edits.
const {PNG}=require('pngjs'),fs=require('fs')
function compare(file,w,h,groups){
 const a=PNG.sync.read(fs.readFileSync(file)),counts=[]
 for(let j=0;j<groups.length;j++)for(let k=1;k<=groups[j];k++){
  let points=0,minx=w,maxx=0,miny=h,maxy=0
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let p=4*((j*h+y)*a.width+k*w+x),q=p-4*w
   let diff=Math.max(...[0,1,2].map(c=>Math.abs(a.data[p+c]-a.data[q+c])))
   if(diff>24){points++;minx=Math.min(x,minx);maxx=Math.max(x,maxx);miny=Math.min(y,miny);maxy=Math.max(y,maxy)}
  }
  counts.push({group:j,win:k,points,minx,miny,maxx,maxy})
 }
 let low=counts.slice().sort((a,b)=>a.points-b.points)
 console.log(file, counts.filter(x=>x.points>=25).length+'/'+counts.length,'art changes. Smallest:',low.slice(0,4))
 if(low[0].points<25)process.exitCode=1
 return counts
}
let house=compare('pixwip.png',180,180,Array.from({length:17},(_,j)=>j>=9&&j<=11?10:5))
let beds=compare('pixbatch.png',300,246,Array(35).fill(5))
if(beds.some(x=>x.win===5&&x.miny<200))throw Error('Fifth win changed more than harvest shelf')
if(beds.some(x=>x.win<5&&x.maxy>=200))throw Error('First four wins touched shelf')
console.log('Every harvest affects only the shelf. All other growth is in the garden.')
