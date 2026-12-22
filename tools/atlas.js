// Layouts for inspecting the same render functions used in the game. No save writes.
const fs=require('fs')
const html=fs.readFileSync('index.html','utf8')
function pageOf(name,code,style){
 fs.writeFileSync('_'+name+'.html',html.replace('</body>','<style>body:before{display:none!important}body{margin:0;background:#051127}body::-webkit-scrollbar{display:none}#app{padding:22px 26px}'+style+'</style><script>save=()=>{};d=G.empty();'+code+'</script></body>'))
}
function gallery(first,last){
 d=G.empty()
 const samples=[[0,0,0,0,0],[5,5,2,0,0],[5,5,5,5,5]]
 let row='<div class="captions"><b>Before <span>0 / 25</span></b><b>Midwinter <span>12 / 25</span></b><b>Full harvest <span>25 / 25</span></b></div>'
 for(let i=first;i<=last;i++){
  row+='<div class="label"><h2>'+(i+1)+' · '+G.names[i]+'</h2><div>'+G.crops[i].join('   ·   ')+'</div></div><div class="three">'+samples.map(q=>Rooms.render(i,q)).join('')+'</div>'
 }
 app.innerHTML=row
}
const style='.three,.captions{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.captions b{font-size:23px;color:#ffda8d;padding-bottom:10px;border-bottom:1px solid #73512d}.captions span{float:right;font-size:19px;font-weight:400;color:#c0d8ec}.label{display:flex;align-items:center;gap:28px;height:60px}.label h2{margin:0;color:white;font-size:24px}.label div{margin-left:30px;font-size:19px;color:#c7d9e7}.field{border-radius:5px}'
pageOf('roomsA','('+gallery+')(0,3)',style)
pageOf('roomsB','('+gallery+')(4,6)',style)
function projects(){
 let out='<h1>Greenhouse projects</h1><div class="projectgrid">'
 for(let j=0;j<12;j++){
  const end=BOARDS['p'+j].length
  out+='<article><h2>'+G.projects[j][0]+' <span>· '+end+' trays</span></h2><div class="strip">'+[1,Math.ceil(end/2),end].map(x=>construction(j,x)).join('')+'</div></article>'
 }
 app.innerHTML=out+'</div>'
}
pageOf('projects','('+projects+')()','h1{font-size:32px;margin:6px 0 24px}.projectgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px 30px}.strip{display:grid;grid-template-columns:repeat(3,1fr)}h2{font-size:22px;color:#ffda8d}h2 span{font-weight:400;color:#c0d8ec}')
function extras(){
 let out='<h1>Little discoveries</h1><section>'
 const list=['Nesting shelf','Seed cabinet','Garden clock','Cast-iron stove','Journal after 250 trays and four secrets']
 for(let i=0;i<5;i++)out+='<div>'+discovery(i,5)+'<b>'+G.secrets[i][0]+'</b><small>'+list[i]+'</small></div>'
 out+='</section><div class="last"><div>'+Rooms.render(7,[5,5,5,5,5])+'</div><div class="meal"></div></div>'
 app.innerHTML=out
}
pageOf('extras','('+extras+')()','h1{font-size:32px;margin:8px 0 25px}section{display:grid;grid-template-columns:repeat(5,1fr);gap:18px}b{display:block;font-size:23px;margin-top:12px}small{font-size:18px}.last{display:grid;grid-template-columns:2.25fr 1fr;gap:20px;margin-top:28px}.meal{background:var(--garden) right center/301% 100% no-repeat}')
