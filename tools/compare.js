// Run from the project root, then open _compare.html at 1440 x 1070.
const fs=require('fs')
const html=fs.readFileSync('index.html','utf8')
const style=`<style>
#app{margin:0 auto;padding:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:1440px}
.capture{text-align:center;background:#10223a;border-radius:10px;overflow:hidden}
.capture .portrait{width:100%}
.capture>.inside{position:relative;transform:none;top:auto;border-top:3px solid #07142b}
.capture h2{font:600 20px/1.3 Arial;color:var(--gold);margin:15px auto 6px}
.capture p{color:var(--ink);font-size:16px;margin:0 10px 16px}
</style>`
const compare=`
d=G.empty()
const bench=BOARDS.p0.map(b=>b.id),allMain=G.main.flatMap(k=>BOARDS[k].map(b=>b.id))
function stage(wins,label,caption){
 d.wins=wins
 return '<section class="capture"><div class="portrait">'+cover()+'</div>'+greenhouse()+'<h2>'+label+'</h2><p>'+caption+'</p></section>'
}
app.innerHTML=stage(bench,'The potting bench','Empty beds on both sides.')+
 stage([...bench,...BOARDS.w0.slice(0,5).map(b=>b.id),...BOARDS.w2.slice(0,5).map(b=>b.id),...BOARDS.p7.map(b=>b.id)],'Peas, carrots and hanging berries','The tomato stake and chard are still to come.')+
 stage(allMain,'A full greenhouse','Tomatoes behind the peas, chard beside the carrots.')
`
fs.writeFileSync('_compare.html',html.replace('</body>',style+'<script>'+compare+'</script></body>'))
