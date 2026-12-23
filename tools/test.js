'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const B=require('../logic.js'),boards=require('../boards.js')
const source=file=>fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8')
const G=vm.runInNewContext(source('glass')+';'+source('dispatch')+';'+source('lights')+';'+source('works')+';'+source('rail')+';'+source('cellar')+';'+source('data')+'\nGarden',{Bloom:B,BOARDS:boards})
const shapes=new Set()
let tested=0,removed=0,steps=0
const masks=[1,2,4,8,3,12,15]
for(const [name,pack] of Object.entries(boards)){
 const index=+name.slice(1),family=name[0]
 assert.equal(pack.length,family==='w'?25:family==='p'&&index>=9?10:5)
 let score=0
 for(const [i,b] of pack.entries()){
  assert.equal(b.id,name+'-'+(i+1))
  assert.equal(b.mask,family==='w'?masks[index]:0)
  const shape=B.canonical(b)
  assert(!shapes.has(shape),b.id+' repeats another board')
  shapes.add(shape)
  const g=B.setup(b),q=g.solve(2)
  assert.deepEqual(q.out,[b.answer],b.id)
  assert.equal(q.split,0,b.id)
  assert.equal(q.score,b.score)
  assert.equal(q.depth,b.rounds)
  assert(b.score>=score,b.id)
  score=b.score
  for(let bit of [1,2,4,8])if(bit&b.mask){
   assert.equal(B.setup(b,b.mask&~bit).solve(2).out.length,2,b.id+' redundant '+bit)
   removed++
  }
  const a=B.rootMap(b),route=[]
  while(a.includes(-1)){
   const j=g.ids.find(i=>a[i]<0&&!g.tryMove(a,b.answer[i],i))
   assert(j!==undefined,b.id)
   a[j]=b.answer[j];route.push(j);steps++
   assert(g.valid(a),b.id)
  }
  assert(g.valid(a,true))
  for(const i of route.reverse()){assert.equal(g.tryMove(a,-1,i),'');a[i]=-1;assert(g.valid(a))}
  assert.deepEqual(a,B.rootMap(b))
  tested++
 }
}
assert.equal(tested,275)
console.log(tested+'/275 levels solved uniquely, no guesses in the shape solver, no rotated or reflected repeats.')
console.log(removed+'/'+removed+' individual rule removals gave multiple answers. '+steps+' growth moves added and removed.')
const d=G.empty(),finish=b=>{assert(G.allowed(d,b),b.id);d.wins.push(b.id)}
assert(!G.open(d,'p1'));assert(G.open(d,'w0'))
finish(boards.p0[0]);assert(G.open(d,'p1'));assert(G.open(d,'w0'))
boards.p0.slice(1).forEach(finish);assert(G.open(d,'w3'));assert(!G.open(d,'w4'))
for(let i=0;i<6;i++)boards['w'+i].slice(0,5).forEach(finish)
assert(G.open(d,'w6'));assert(!G.allowed(d,boards.w6[24]))
while(G.next(d))finish(G.lookup[G.next(d)])
assert.equal(d.wins.length,250);assert.equal(d.wins.at(-1),'w6-25')
assert(!G.open(d,'s4'));for(let i=0;i<5;i++)boards['s'+i].forEach(finish)
assert.equal(G.total(d),250);assert.equal(G.checked(d).wins.length,275)
for(const invalid of [{wins:['constructor']},{last:'__proto__'},{drafts:[]},{wins:['p0-1','p0-1']},{wins:['w6-25']},{drafts:{'p0-1':{a:[],r:-1,past:[],future:[]}}},{pending:true},{edition:2}]){
 assert.throws(()=>G.checked({...G.empty(),...invalid}))
}
console.log('250 main and 25 bonus trays accessible in order. Rejected 8/8 malformed backups.')
// DOM facade for a repeatable regression run. Rendering is checked separately in a browser.
const mem={},localStorage={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v}
function runtime(){
 const dom={}
 const get=id=>dom[id]||(dom[id]={hidden:true,dataset:{},style:{},clientWidth:330,children:[],setAttribute(){},removeAttribute(){},appendChild(el){this.children.push(el)},querySelector(){return {focus(){}}}})
 const context={assert,console,clearInterval,localStorage,window:{scrollTo(){},addEventListener(){}},document:{getElementById:get,createElement:()=>get(Math.random()),body:{},addEventListener(){}}}
 Object.defineProperty(get('app'),'innerHTML',{get(){return this.html},set(s){this.html=s;delete dom.tray}})
 vm.createContext(context)
 for(const f of ['logic','boards','glass','gazebo','dispatch','lights','vault','works','rail','cellar','secret','data','scene','maps','lessons','harvest','celebrate','journal','workshop','craft','supper','install','changes','music','game'])vm.runInContext(source(f),context)
 return code=>vm.runInContext(code,context)
}
let run=runtime()
run(`assert(app.innerHTML.includes('Step inside'));enter();assert(!lesson&&app.innerHTML.includes('Choose a place'));play('p0-1');assert(!lesson);tap(3);tap(0);assert.equal(total(),0);hint();assert($('status').innerHTML.includes('Take back'));undo(false);tap(6);tap(2);tap(5);tap(4);tap(5);assert(st.a[5]===2);assert($('status').innerHTML.includes('connects'))`)
run=runtime()
run(`assert(app.innerHTML.includes('Continue'));enter();assert.equal(st.a[4],2);undo(false);assert.equal(st.a[4],-1);undo(true);assert.equal(st.a[4],2);restart();undo(false);assert.equal(st.a[4],2);tap(8);tap(1);tap(0);assert.equal(total(),1);undo(false);undo(true);assert.equal(total(),1);advance();assert.equal(board.id,'p0-2')`)
run=runtime()
run(`assert(app.innerHTML.includes('Continue'));enter();assert.equal(board.id,'p0-2');let realSave=save;save=()=>{}
 function finishTray(b){
  play(b.id,true)
  while(st.a.includes(-1)){
   let j=g.ids.find(i=>st.a[i]<0&&!g.tryMove(st.a,b.answer[i],i)),owner=b.answer[j]
   tap(owner);tap(j);assert.equal(st.a[j],owner)
   undo(false);assert.equal(st.a[j],-1);undo(true);assert.equal(st.a[j],owner)
  }
  assert(won(b.id));restart();assert(st.a.includes(-1));undo(false);assert(g.valid(st.a,true))
 }
 for(let name of G.main)for(let b of BOARDS[name])finishTray(b)
 assert.equal(total(),250);assert(d.pending);realSave()`)
run=runtime()
run(`assert(app.innerHTML.includes('Follow the footprints'));d.quiet=true;enter();assert(d.pending);assert(app.innerHTML.includes('Skip to dinner'));table();assert(!d.pending);assert(app.innerHTML.includes('Letter'));meal();assert($('panel').innerHTML.includes('Pumpkin'));letter();assert(d.letter);assert($('panel').innerHTML.replace(/<[^>]*>/g,'').includes('What up Big Dawg and Mrs Big Dawg!'));assert($('panel').innerHTML.includes('I heard you liked my games but specifically were enjoying bloom, so I decided to make you a whole game around it as a treat.'));assert($('panel').innerHTML.includes('Happy holidays to you both,<br><span class="signature">Kevin</span>'));hub(2);assert(app.innerHTML.includes('Return to the table'))`)
console.log('250/250 main trays replayed through the controller with undo, redo and restart. Passed reload, intro, dinner and letter.')
run=runtime()
run(`d=G.empty();d.wins=BOARDS.p0.map(b=>b.id);d.last='p0-5';enter();assert(!lesson);assert.equal(board.id,'w0-1')
 const plants={peas:'w0-1',tomatoes:'w1-1',carrots:'w2-1',greens:'w2-16',berries:'w3-1',chard:'w6-16'}
 for(let mask=0;mask<64;mask++){
  d.wins=BOARDS.p0.map(b=>b.id)
  Object.values(plants).forEach((id,i)=>{if(mask&(1<<i))d.wins.push(id)})
  const state=Greenhouse.map(d)
  Object.keys(plants).forEach((k,i)=>assert.equal(state[k],!!(mask&(1<<i))))
  const inside=greenhouse()
  assert(!cover().includes('class="inside"'))
  for(const k of Object.keys(plants))assert.equal(cover().includes('data-crop="'+k+'"'),state[k])
  d.wins.reverse();assert.equal(greenhouse(),inside)
 }
 d.wins=G.main.filter(k=>k[0]==='p').flatMap(k=>BOARDS[k].map(b=>b.id))
 assert(!Greenhouse.map(d).tomatoes);assert(!Greenhouse.map(d).peas);assert(!Greenhouse.map(d).carrots);assert(Greenhouse.map(d).berries)
 for(const tag of ['s0','s1','s2','s3']){
  discover(+tag[1]);assert.equal(group,tag)
  for(const b of BOARDS[tag]){play(b.id);while(st.a.includes(-1)){let i=g.ids.find(j=>st.a[j]<0&&!g.tryMove(st.a,b.answer[j],j));tap(b.answer[i]);tap(i)}assert(won(b.id))}
 }
 assert(!available('s4'));assert.equal(total(),75)`)
console.log('64/64 planting combinations matched in both title windows and the greenhouse. Bonus trays leave the main count intact.')
run=runtime()
run(`d=G.empty();enter()
 assert(!lesson);startPractice(0,'p0-1');assert.equal(lesson.i,0)
 const bankShapes=new Set(G.list.map(Bloom.canonical))
 const before=JSON.stringify(d.drafts)
 for(let i=0;i<8;i++){
  startPractice(i,'p0-1')
  assert(!bankShapes.has(Bloom.canonical(board)))
  bankShapes.add(Bloom.canonical(board))
  const q=g.solve(2);assert.equal(q.out.length,1)
  for(const mask of [1,2,4,8])if(board.mask&mask)assert.equal(Bloom.setup(board,board.mask&~mask).solve(2).out.length,2)
  const first=coach()[0];tap(first);tap(coach()[0]);undo(false);undo(true);restart()
  let steps=0
  while(!g.valid(st.a,true)&&steps++<40){const tip=coach()[0];assert(tip!==-1);tap(tip)}
  assert(g.valid(st.a,true));assert.equal(d.wins.length,0);assert.equal(JSON.stringify(d.drafts),before)
 }
 leavePractice();assert.equal(board.id,'p0-1');tap(3);tap(6)
 const state=JSON.stringify(st)
 startPractice(4);tap(5);tap(4);assert(coach()[1].includes('another plant'));tap(coach()[0]);assert.equal(st.a[4],-1)
 leavePractice();assert.equal(JSON.stringify(st),state)
 const copy=JSON.parse(JSON.stringify(d));delete copy.trained;assert.equal(G.checked(copy).trained.length,0)
 for(let i=0;i<7;i++){
  const t='w'+i
  for(let a=0;a<7776;a++){
   const q=[0,1,2,3,4].map(k=>Math.floor(a/6**k)%6)
   const wins=BOARDS[t].filter((b,j)=>(j%5)<q[Math.floor(j/5)]).reverse().map(b=>b.id)
   assert.equal(Rooms.counts({wins},i).join(),q.join())
   const markup=Rooms.render(i,q,0,true)
   assert.equal(markup.split('onclick=').length,6)
   assert(!markup.includes('undefined'))
  }
 }`)
console.log('8/8 guided demos solved independently. Draft unchanged. All 54,432 room growth combinations produced five markers.')
run=runtime()
run(`d=G.empty();play('p0-1',true);tap(3);tap(0)
 const initial=JSON.stringify(d)
 for(let b of G.list){
  const id=readPacket(packetCode(b.id));assert.equal(id,b.id)
  play(id,true,-1,{guest:true,i:-1,id:'p0-1'})
  while(st.a.includes(-1)){
   const next=g.ids.find(i=>st.a[i]===-1&&!g.tryMove(st.a,board.answer[i],i))
   tap(board.answer[next]);tap(next)
  }
  assert.equal(JSON.stringify(d),initial)
 }
 closePacket();assert.equal(JSON.stringify(d),initial)
 assert(!readPacket('B2-w0-3'));assert(!readPacket('B1-__proto__'))
 d.wins=[...G.main,'s0','s1','s2','s3','s4'].flatMap(t=>BOARDS[t].map(b=>b.id))
 const exact=JSON.stringify(d)
 for(const t of ['house',...G.main,'s0','s1','s2','s3','s4']){
  const limit=t==='house'?250:BOARDS[t].length
  for(let n=0;n<=limit;n++)assert(!timeView(t,n).includes('undefined'))
 }
 assert.equal(exact,JSON.stringify(d))
 console.log('275/275 pass-and-play copies left the original unchanged. 550 journal positions rendered without a save change.')`)
run=runtime()
run(`d=G.empty();d.noLessons=true;play('p0-1',true)
 ;[3,6,1,0,2,5,4,8].forEach(j=>tap(j))
 leaveGift(0);assert.equal(d.gifts[0],'p0-1')
 assert.equal(G.checked(JSON.parse(JSON.stringify(d))).gifts[0],'p0-1')
 const ach=JSON.stringify(d);openGift(0);assert(lesson.guest&&st.a.includes(-1));closePacket();assert.equal(ach,JSON.stringify(d))
 assert.equal(new Set(Courses.flatMap(x=>x[4])).size,35)
 console.log('Favorite saved, restored and played without changing progress. 35 harvests referenced in dinner.')`)
run=runtime()
run(`assert.equal(new Set(gatherings).size,35)
 assert(dial(3,30).includes('rotate(105 179 168)'))
 assert(dial(3,30).includes('rotate(180 179 168)'))
 assert(!pump(9).includes('primed'));assert(!robinShelf(3).includes('visitor'))
 console.log('35 different harvest notes, clock at 3:30, pump priming and empty shelf passed.')`)
run=runtime()
run(`d=G.empty();d.wins=[...G.main,'s0','s1','s2','s3','s4'].flatMap(t=>BOARDS[t].map(b=>b.id));const snap=JSON.stringify(d)
 for(let k=1;k<=275;k++){
  const old=memoryAt(k,true),next=memoryAt(k)
  assert(!old.includes('undefined')&&!next.includes('undefined'))
  assert.notEqual(old.split('</div><small>')[0],next.split('</div><small>')[0])
 }
 assert.equal(snap,JSON.stringify(d))
 assert.deepEqual([...new Set(menuPages.flatMap(p=>p[3]))].sort((a,b)=>a-b),Array.from({length:35},(_,k)=>k))
 assert.deepEqual(plateOrder,[0,3,4,8,5,6,7])
 assert.deepEqual(Courses[5][4],[0,1,2,3,4,30])
 assert.deepEqual(menuPages.find(p=>p[0]===5)[3],Courses[5][4])
 assert.deepEqual(menuPages.find(p=>p[0]===8)[3],[13,14,20,31])
 assert(menuPages.find(p=>p[0]===3)[3].includes(33))
 assert(kitchenStill(6).includes('var(--roots)')&&kitchenStill(8).includes('var(--sides)'))
 assert.equal(menuPages.length,6)
 for(let i=0;i<Courses.length;i++){
  d.pending=true;d.quiet=true;d.dinnerPaused=true;d.course=i;save()
  d=G.checked(JSON.parse(JSON.stringify(d)));dinner()
  assert.equal(course,[1,2].includes(i)?3:i);assert(paused);assert(app.innerHTML.includes(Courses[course][2]))
 }
 table();assert(!d.pending);assert.equal(d.course,0)
 console.log('275 album comparisons, 37 ingredient links for 35 harvests and 9 dinner resumes passed.')`)
run=runtime()
run(`d=G.empty()
 for(let step=0;step<250;step++){
  const path=remainingPaths(),next=G.next(d)
  assert(path.includes(next))
  assert.equal(path.includes("w6-25"),step===249)
  d.wins.push(next)
 }
 assert(!remainingPaths())
 console.log('250/250 progress checkpoints offered a playable next tray. Final tray appeared only after 249.')`)
// Play in a reproducibly shuffled order, including the hidden trays as they open.
run=runtime()
run(`d=G.empty(); d.noLessons=true
 let seq=11941,positions=0
 function choose(options){
   seq=(Math.imul(seq,1664525)+1013904223)>>>0
   return options[seq%options.length]
 }
 const persist=save;save=()=>{}
 for(let n=0;n<275;n++){
  const b=choose(G.list.filter(b=>!won(b.id)&&G.allowed(d,b)))
  assert(b)
  play(b.id,true)
  while(st.a.includes(-1)){
   const next=g.ids.filter(j=>st.a[j]<0&&!g.tryMove(st.a,b.answer[j],j))
   assert(next.length)
   const j=choose(next);tap(b.answer[j]);tap(j)
   const before=st.a.join()
   restart();assert.equal(st.a.join(),Bloom.rootMap(b).join())
   undo(false);assert.equal(st.a.join(),before)
   undo(false);assert.equal(st.a[j],-1)
   undo(true);assert.equal(st.a.join(),before);positions++
  }
  assert.equal(d.wins.length,n+1)
  if(d.pending)table()
  if(n%25===0||n===274){
   const check=G.checked(JSON.parse(JSON.stringify(d)));assert.equal(JSON.stringify(check),JSON.stringify(d))
  }
 }
 assert.equal(total(),250)
 console.log('Shuffled all 275 trays, verified restart, undo and redo on '+positions+' growth steps and imported the complete save.')`)

run=runtime()
run(`for(const t of ['w0','w1','w2','w3','p0']){
 d=G.empty();intro();enter()
 assert(app.innerHTML.includes('The greenhouse interior'));assert(!lesson)
 groupView(t);assert(app.innerHTML.includes('Try a demo'))
 play(t+'-1');assert(!lesson)
 while(st.a.includes(-1)){
  const j=g.ids.find(i=>st.a[i]<0&&!g.tryMove(st.a,board.answer[i],i))
  tap(board.answer[j]);tap(j)
 }
 assert.equal(total(),1);assert.equal(G.checked(d).wins[0],t+'-1')
 hub(0);enter();assert.equal(board.id,t+'-2')
}
assert.deepEqual([0,29,30,139,140,250].map(layersFor),[0,0,.52,.52,1,1])`)
const tracks=vm.runInNewContext(source('recordings')+'\nWinterRecordings')
assert.equal(tracks.length,2)
for(const tune of tracks){
 assert(tune.length>90&&tune.length<120)
 for(const part of ['main','trim']){
  const data=Buffer.from(tune[part],'base64')
  assert.equal(data.subarray(0,3).toString(),'ID3')
  assert(Math.abs(data.length*8/(part==='main'?112000:48000)-tune.length)<.25)
 }
}
console.log('5/5 starting paths passed choice, first win and resume. Two scores, four audio parts and both musical milestones verified.')

// Seven lights. All 30 trays use the same Bloom controller, including the
// seven ornament finishes and the penultimate star frame.
const more=vm.runInNewContext(source('glass')+';'+source('dispatch')+';[...GLASS,...LANTERNS]')
assert.equal(more.length,30)
let newRules=0
for(const [i,b] of more.entries()){
 const shape=B.canonical(b)
 assert(!shapes.has(shape),b.id);shapes.add(shape)
 const result=B.setup(b).solve(2)
 assert.equal(result.out.length,1);assert.deepEqual(result.out[0],Array.from(b.answer))
 assert.equal(result.split,0);assert.equal(result.score,b.score)
 const room=i<22?Math.floor(i/3):i-22
 assert.equal(b.mask,masks[room]||15)
 if(i<22){
  assert.equal(b.id,'light-'+i)
  if(i%3||i===21)assert(b.score>more[i-1].score)
 }else{
  assert.equal(b.id,'lantern-'+room)
  assert(b.score>more[room===7?28:3*room+2].score)
  assert(b.score<more[21].score)
 }
 for(const bit of [1,2,4,8])if(b.mask&bit){
  assert.equal(B.setup(b,b.mask&~bit).solve(2).out.length,2);newRules++
 }
}
assert(more[21].score>boards.w6.at(-1).score)
console.log('305/305 Bloom boards solved uniquely across the garden, bonus and gazebo. '+newRules+' extra rule removals all created other solutions.')
run=runtime()
run(`
d=G.empty()
const old=JSON.parse(JSON.stringify(d));delete old.lights
assert.deepEqual(G.checked(old).lights,Lights.empty())
assert.equal(Lights.open(d,0),false)
const mainWin=[...G.main.filter(t=>t.startsWith('p')),...G.main.filter(t=>t.startsWith('w'))].flatMap(t=>BOARDS[t].map(b=>b.id))
d.wins=mainWin.slice(0,-1)
d.quiet=true
function verify(){assert.equal(JSON.stringify(G.checked(JSON.parse(JSON.stringify(d)))),JSON.stringify(d))}
function solveGlass(id){
 assert(Lights.canPlay(id))
 const replay=Lights.completed(id),before=JSON.stringify([d.lights.trays,d.lights.done])
 Lights.playTray(id)
 assert.equal(board.id,id<22?'light-'+id:'lantern-'+(id-22))
 assert.equal(lesson.light,id)
 assert(st.a.includes(-1))
 assert(!/packetTile|Check shelf|See clues|Sort the packets/.test(app.innerHTML))
 hint()
 let safety=40
 while(st.a.includes(-1)&&safety-->0){
  const j=g.ids.find(i=>st.a[i]<0&&!g.tryMove(st.a,board.answer[i],i))
  assert.notEqual(j,undefined)
  tap(board.answer[j]);tap(j)
  if(st.a.includes(-1)){
   const copy=st.a.slice()
   undo(false);undo(true);assert.deepEqual(copy,st.a)
   restart();undo(false);assert.deepEqual(copy,st.a)
   if(id>=22&&st.past.length===1&&!replay){
    verify()
    d=G.checked(JSON.parse(JSON.stringify(d)))
    assert(parkedTrays().some(t=>t.includes('Lights.playTray('+id+')')))
    Lights.playTray(id);assert.deepEqual(copy,st.a)
   }
  }
 }
 assert(Lights.completed(id));verify()
 assert(!parkedTrays().some(t=>t.includes('Lights.playTray('+id+')')))
 assert($('panel').innerHTML.includes('glassWin'))
 if(id>=22)assert($('panel').innerHTML.includes('class="gazebo"'))
 if(replay)assert.equal(JSON.stringify([d.lights.trays,d.lights.done]),before)
 hide()
}
function noEarlyGlass(){
 for(let k=0;k<8;k++){assert(!Lights.open(d,k));assert.equal(Lights.entry(k),'')}
 assert.equal(Lights.entry(),'')
 for(const tab of [0,2]){
  hub(tab);assert(!/ornament|gazebo|seven lights|dinner dishes|bauble|lightLink/i.test(app.innerHTML))
 }
 const prior=app.innerHTML
 Lights.home();Lights.room(0);Lights.dawn()
 for(let k=0;k<30;k++){assert(!Lights.canPlay(k));Lights.playTray(k)}
 assert.equal(app.innerHTML,prior)
 assert(!parkedTrays().some(t=>t.includes('Lights.playTray')))
}
noEarlyGlass()
assert(!/ornament|gazebo|seven lights|dinner|christmas morning/i.test(JSON.stringify(winterChanges)))
// Real v1.4 shelf proofs. An unfinished permutation is discarded without
// disturbing glass progress or an unrelated tray's saved moves.
const oldOrders=[[0,2,3,1],[3,0,2,1],[1,3,0,2],[2,1,3,0],[1,2,0,3],[3,0,1,2],[1,3,2,0],[6,1,3,5,0,4,2]]
const legacy=JSON.parse(JSON.stringify(d))
legacy.lights.trays=[0,1,2,6,7,8];legacy.lights.orders={0:oldOrders[0],2:[0,1,2,3]};legacy.lights.done=[0];legacy.lights.last=1
const fresh={a:Bloom.rootMap(GLASS[3]),r:-1}
legacy.lights.drafts[3]={...fresh,past:[fresh],future:[]}
d=G.checked(legacy);verify();noEarlyGlass();assert(!('orders' in d.lights))
d.wins.push('w6-25');d.pending=true;verify();noEarlyGlass()
dinner();assert(d.pending);assert(!Lights.open(d,0))
table();verify();assert.deepEqual(d.lights.done,[0]);assert(parkedTrays().some(t=>t.includes('Lights.playTray(3)')))
assert(Lights.completed(22)&&!Lights.completed(24)&&Lights.canPlay(24))
d.lights=Lights.empty();d.pending=true
for(const id of plateOrder){plate(id);assert(!Lights.open(d,0));assert(!Lights.entry());assert(d.pending)}
table();assert(app.innerHTML.includes('afterglow'));assert(!d.pending)
assert(journalIndex().includes('Glass ornaments'));assert(journalIndex().includes('Dinner dishes'))
assert(Lights.entry().includes('A glint'));assert(!Lights.open(d,7))
for(const id of [-1,30,22.5,'22',null]){
 assert.equal(Lights.index(id),-1);assert(!Lights.canPlay(id));assert(!Lights.boardFor(id))
}
assert.throws(()=>G.checked({...d,lights:{...Lights.empty(),drafts:{22:{a:Bloom.rootMap(LANTERNS[0]),r:-1,past:[],future:[]}}}}))
assert.throws(()=>G.checked({...d,lights:{...Lights.empty(),done:[0]}}))
for(let i of [3,1,4,0,6,2,5,7]){
 assert(Lights.open(d,i))
 assert(!Lights.canPlay(21))
 if(i<7){
  assert(!Lights.open(d,7));assert(!Lights.canPlay(29))
  for(const j of [2,0,1]){assert(!Lights.canPlay(22+i));solveGlass(i*3+j)}
 }
 Lights.room(i)
 assert(app.innerHTML.includes('Lights.playTray('+(22+i)+')'))
 assert(!/packetTile|Check shelf|See clues|Sort the packets/.test(app.innerHTML))
 const previous=Pavilion.render(d.lights)
 solveGlass(22+i)
 assert.notEqual(Pavilion.render(d.lights),previous)
 assert(d.lights.done.includes(i));verify()
 assert(!d.lights.trays.includes(22+i))
}
assert(!Lights.morning(d.lights));assert(Lights.canPlay(21))
solveGlass(21);assert.equal(total(),250);assert(Lights.morning(d.lights));Lights.dawn()
assert(app.innerHTML.includes('Christmas morning'))
assert.equal(d.lights.trays.length,22);assert.equal(d.lights.done.length,8)
for(const id of [0,22,29,21])solveGlass(id)
const complete=JSON.parse(JSON.stringify(d))
const priorOrder={...complete,lights:{...complete.lights,orders:{...oldOrders},drafts:{21:complete.lights.drafts[21]}}}
const migrated=G.checked(priorOrder)
assert(Lights.morning(migrated.lights));assert.deepEqual(migrated.lights.done,d.lights.done)
assert.equal(Pavilion.render(migrated.lights),Pavilion.render(d.lights))
assert(!('orders' in migrated.lights));assert.deepEqual(G.checked(migrated),migrated)
priorOrder.lights.orders[7]=priorOrder.lights.orders[7].slice().reverse()
assert.throws(()=>G.checked(priorOrder))
const unfinished={...priorOrder,lights:{...priorOrder.lights,trays:Bloom.range(21),done:complete.lights.done.slice(0,7),drafts:{}}}
const frameSave=G.checked(unfinished)
assert.equal(frameSave.lights.done.length,7)
assert(!('orders' in frameSave.lights))
assert(Lights.open(frameSave,7))
assert(!Lights.morning(frameSave.lights))
complete.lights.done.push(1);assert.throws(()=>G.checked(complete))
complete.lights={...Lights.empty(),trays:[21]};assert.throws(()=>G.checked(complete))
d=G.empty();hub(2)
assert(!/Glass ornaments|Dinner dishes/.test(app.innerHTML))
for(const limit of [35,12,5])assert(app.innerHTML.includes('0 of '+limit+' found'))
for(let i=0;i<3;i++){journalPage(i);assert(!$('panel').innerHTML.includes('Ruby chard'));assert(!$('panel').innerHTML.includes('Clockwork'));hide()}
`)
console.log('30/30 gazebo Bloom trays played, all eight new drafts resumed, replay and migration of earlier glass progress passed.')

// The challenge screens, replay and install guide all use the shipping renderers.
run=runtime()
run(`
d=G.empty()
const oldWinter=d.lights
const yard=kitchenView()
assert.equal((yard.match(/clip-path:polygon/g)||[]).length,12)
assert.equal((yard.match(/kitchenView/g)||[]).length,1)
assert(kitchenStill(0).includes('var(--basket)'))
assert(kitchenStill(5).includes('var(--salad)'))
assert(guideFrame(0).includes('miniHouse'))
for(let i=0;i<=5;i++){
 const moon=discovery(2,i)
 assert(moon.includes('moonHouse'))
 assert.equal(moon.includes('moonFrost'),i<5)
 assert(discovery(4,i).includes('snowdrops'))
 assert.equal(Rooms.render(2,[i,0,0,0,0]).includes('carrotLeaves'),i>=3)
}
d.wins=G.main.flatMap(t=>BOARDS[t].map(b=>b.id))
assert(cover().includes('data-facade="full"'))
table()
assert(app.innerHTML.includes(yard))
const finished={...oldWinter,done:Bloom.range(8),trays:Bloom.range(22)}
const positions=html=>Array.from(html.matchAll(/left:([0-9.]+)%"><span aria-hidden="true" class="bauble/g),m=>Number(m[1]))
const front=positions(Pavilion.render(finished)),back=positions(Pavilion.morning(finished))
assert.equal(front.length,7)
assert.equal(back.length,7)
assert(front.every((x,i)=>x+back[i]===100))
`)
console.log('Building continuity passed. 12 panes, 7 reversed ornaments, two kitchen views, guide and both garden discoveries.')
