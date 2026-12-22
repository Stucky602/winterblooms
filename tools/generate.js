const B=require('../logic.js'),fs=require('fs')
let seed=68441
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const pick=a=>a[Math.floor(rand()*a.length)],mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const used=new Set(),banks={}
function make(n,mask){
 let ids=B.range(n*n),adj=B.graph(n),g=ids.map(i=>[i])
 let target=Math.round(n*n*(.35+rand()*.16))
 for(let t=0;t<n*n*3&&g.length>target;t++){
  let a=pick(g),x=pick(adj[pick(a)]),b=g.find(h=>h.includes(x))
  if(a!==b&&a.length+b.length<=4){g.splice(g.indexOf(b),1);a.push(...b)}
 }
 let c=ids.map(()=>0),a=c.slice()
 for(let h of g){let r=pick(h);c[r]=h.length;for(let v of h)a[v]=r}
 let code=B.canonical({c});if(used.has(code))return
 let blanks=ids.filter(i=>!c[i]),row,wall,pair,sun
 let lines=g.filter(h=>h.length>=3&&(h.every(i=>i%n===h[0]%n)||h.every(i=>Math.floor(i/n)===Math.floor(h[0]/n)))).map(h=>a[h[0]])
 if(mask&4&&!lines.length)return
 let edges=ids.flatMap(i=>adj[i].filter(j=>j>i&&a[i]!==a[j]&&!(c[i]&&c[j])&&c[a[i]]>1&&c[a[j]]>1).map(j=>[i,j]))
 let pairs=blanks.flatMap(i=>blanks.filter(j=>j>i&&a[i]===a[j]&&!adj[i].includes(j)).map(j=>[i,j]))
 if((mask&1&&!edges.length)||(mask&8&&!pairs.length))return
 let base=B.setup({c}).solve(101),maps=base.out
 if(!mask)return maps.length===1&&!base.split?pack({c},base,code):null
 if(maps.length<=1||maps.length>100)return
 // Bit set for which features each ordinary solution would violate.
 const tags=(arr,test)=>arr.map(v=>[v,maps.map(m=>+test(m,v))]).filter(([,t])=>t.includes(1))
 const walls=mask&1?tags(edges,(m,[i,j])=>{
  if(m[i]!==m[j])return false
  const seen=new Set([i]);for(const p of seen)for(const u of adj[p])if(m[u]===m[i]&&!(p===i&&u===j))seen.add(u)
  return !seen.has(j)
 }):[[null,[]]]
 const rows=mask&4?tags(lines,(m,r)=>{let h=ids.filter(i=>m[i]===r);return !h.every(i=>i%n===r%n)&&!h.every(i=>Math.floor(i/n)===Math.floor(r/n))}):[[null,[]]]
 const runners=mask&8?tags(pairs,(m,[i,j])=>m[i]!==m[j]):[[null,[]]]
 if(!walls.length||!rows.length||!runners.length)return
 const lights=mask&2?tags(blanks.flatMap(i=>blanks.filter(j=>j>i&&a[i]!==a[j]).map(j=>({seeds:[a[i],a[j]],spots:[j,i]}))),(m,s)=>!s.seeds.every(r=>s.spots.some(i=>m[i]===r))):[[null,[]]]
 if(!lights.length)return
 for(let t=0;t<(mask===15?160:28);t++){
  let [wall,w]=pick(walls),[row,r]=pick(rows),[sun,s]=pick(lights),[pair,p]=pick(runners)
  if(sun&&(sun.seeds.includes(row)||pair?.some(i=>sun.spots.includes(i))))continue
  if(pair&&a[pair[0]]===row)continue
  let ok=0,required=0
  for(let j=0;j<maps.length;j++){
   let f=w[j]|s[j]<<1|r[j]<<2|p[j]<<3
   if(!f&&++ok>1)break
   if((f&(f-1))===0)required|=f
  }
  if(ok!==1||required!==mask)continue
  let b={c,mask,wall,row,pair,sun},q=B.setup(b).solve()
  if(q.out.length===1&&!q.split)return pack(b,q,code)
 }
}
function pack(b,q,code){
 used.add(code);return {...b,mask:b.mask||0,answer:q.out[0],score:q.score,rounds:q.depth}
}
let data={}
function supply(n,m,num){
 let key=n+'-'+m,pool=banks[key]??=[]
 for(let t=0;pool.length<num;t++){
  if(t>200000)throw Error('slow '+key+' '+pool.length)
  let b=make(n,m)
  if(b)pool.push(b)
 }
 return pool.splice(0,num)
}
function ref(str){
 let b={c:[...str].map(x=>Number(x)||0)}
 return pack(b,B.setup(b).solve(),B.canonical(b))
}
const first=['.242...1.','.233..1..','2.2...23.','...114133...1..2','2...3.31.2..2..3'].map(ref)
function save(id,boards){
 boards.sort((a,b)=>a.score-b.score)
 data[id]=boards.map((b,i)=>({...b,id:id+'-'+(i+1)}));console.log(id,boards.length,boards[0].score,boards.at(-1).score)
}
save('p0',first)
for(let i=1;i<12;i++){
 const key='p'+i
 let sizes=i<4?[3,4,4,4,5]:i<7?[4,4,5,5,5]:i<9?[4,5,5,6,6]:[4,4,5,5,5,5,6,6,6,6]
 save(key,sizes.map(n=>supply(n,0,1)[0]))
}
for(let j=0;j<5;j++)save('s'+j,[4,4,5,5,6].map(n=>supply(n,0,1)[0]))
for(let [i,m] of [1,2,4,8,3,12,15].entries()){
 let items=[]
 for(let [size,num] of [[4,6],[5,12],[6,7]]){
  let pool=supply(size,m,num+3).sort((a,b)=>a.score-b.score)
  items.push(...B.range(num).map(j=>pool[Math.round(j*(pool.length-1)/(num-1))]))
  console.log('bank',m,size)
 }
 save('w'+i,items)
}
fs.writeFileSync('boards.js','const BOARDS='+JSON.stringify(data)+';\nif(typeof module!=="undefined")module.exports=BOARDS\n')
