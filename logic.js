'use strict'
const Bloom=(()=>{
const same=(x,y)=>x===y, range=n=>Array.from({length:n},(_,i)=>i)
const rootMap=b=>b.c.map((v,i)=>v?i:-1)
function graph(n){
 return range(n*n).map(i=>[i-n,i+n,i%n?i-1:-1,i%n<n-1?i+1:-1].filter(j=>j>=0&&j<n*n))
}
function setup(b,mask=31){
 const n=Math.sqrt(b.c.length),ids=range(b.c.length),roots=ids.filter(i=>b.c[i])
 const wall=mask&1?b.wall:null, sun=mask&2?b.sun:null,row=mask&4?b.row:null,pair=mask&8?b.pair:null
 const tip=mask&16?b.tip:undefined
 const adj=graph(n).map((a,i)=>a.filter(j=>!(wall&&wall.includes(i)&&wall.includes(j))))
 function linked(g){
  const reached=new Set([g[0]])
  for(const i of reached)for(const j of adj[i])if(g.includes(j))reached.add(j)
  return reached.size===g.length
 }
 function constraint(r,g,full){
  // Test the whole plant. The second connection can appear when growing
  // beside an occupied tip as well as when filling the marked cell itself.
  if(tip!==undefined&&g.includes(tip)&&adj[tip].filter(i=>g.includes(i)).length!==1)
   return 'The root tip needs exactly one neighbor from its own plant.'
  if(r===row&&!g.every(v=>v%n===r%n)&&!g.every(v=>Math.floor(v/n)===Math.floor(r/n)))return 'This plant can’t turn. Stay in one row or column.'
  if(sun){
   const light=g.filter(i=>sun.spots.includes(i)).length,target=+sun.seeds.includes(r)
   if(light>target)return target?'This plant already has its sun patch.':'Only a sun seed can grow here.'
   if(full&&light!==target)return 'One of the sun seeds still needs a sun patch.'
  }
  if(full&&pair&&g.includes(pair[0])!==g.includes(pair[1]))return 'Both green diamonds must belong to the same plant.'
  return ''
 }
 const group=(a,r)=>ids.filter(i=>a[i]===r)
 function valid(a,full=false){
  if(!Array.isArray(a)||a.length!==ids.length||!ids.every(i=>roots.includes(a[i])||(!full&&a[i]===-1)))return false
  return roots.every(r=>{let g=group(a,r);return a[r]===r&&g.length<=b.c[r]&&(!full||g.length===b.c[r])&&linked(g)&&!constraint(r,g,full)})
 }
 function tryMove(a,r,i){
  if(b.c[i])return 'Choose an empty square to grow into.'
  const own=a[i]
  if(own>=0)return linked(group(a,own).filter(j=>j!==i))?'':'That sprout connects two parts of the plant. Remove a sprout at the end first.'
  if(!roots.includes(r))return 'Tap a numbered seed first.'
  const cells=group(a,r)
  if(cells.length>=b.c[r])return 'That plant is in bloom. Try another seed.'
  if(!adj[i].some(j=>a[j]===r))return wall&&wall.includes(i)&&wall.some(j=>a[j]===r)?'Grow around the fence.':'Grow one square up, down, left or right.'
  return constraint(r,[...cells,i],false)
 }
 function solve(limit=2){
  const by=ids.map(()=>[])
  for(const r of roots){
   let opts=[[r]]
   for(let t=1;t<b.c[r];t++){
    const q=new Map()
    for(const g of opts)for(const i of g)for(const j of adj[i])if(!b.c[j]&&!g.includes(j)){
     let h=g.concat(j).sort((a,b)=>a-b);q.set(h.join(),h)
    }
    opts=[...q.values()]
   }
   for(const g of opts)if(!constraint(r,g,true))for(const i of g)by[i].push({r,g})
  }
  const a=ids.map(()=>-1),out=[];let nodes=0,split=0,depth=0
  function search(d){
   nodes++;let best=null,forced=new Map()
   for(const i of ids)if(a[i]<0){
    const avail=by[i].filter(o=>o.g.every(j=>a[j]<0))
    if(!avail.length)return
    if(avail.length===1)forced.set(avail[0].g.join(),avail[0])
    if(!best||avail.length<best.length)best=avail
   }
   if(!best){out.push(a.slice());depth=d;return}
   if(forced.size){
    const touched=[]
    for(const {g,r} of forced.values()){
     if(g.some(j=>a[j]>=0)){for(const j of touched)a[j]=-1;return}
     for(const j of g){a[j]=r;touched.push(j)}
    }
    search(d+1);for(const j of touched)a[j]=-1
   }else{
    split++
    for(const {g,r} of best){for(const j of g)a[j]=r;search(d+1);for(const j of g)a[j]=-1;if(out.length>=limit)break}
   }
  }
  search(0)
  return {out,depth,nodes,split,score:ids.length-roots.length+2*depth+split*2}
 }
 return {n,roots,ids,group,linked,constraint,valid,tryMove,adj,solve}
}
function canonical(b){
 const n=Math.sqrt(b.c.length)
 return range(8).map(t=>{
  const c=Array(n*n)
  b.c.forEach((v,i)=>{let x=i%n,y=Math.floor(i/n);if(t&1)x=n-1-x;if(t&2)y=n-1-y;if(t&4)[x,y]=[y,x];c[y*n+x]=v})
  return c.join('')
 }).sort()[0]
}
return {rootMap,graph,setup,canonical,range}
})()
if(typeof module!=='undefined')module.exports=Bloom
