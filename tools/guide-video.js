// Render at 720 x 1280. Capture the game guide from 1s to 29s.
const fs=require('fs')
const source=fs.readFileSync('index.html','utf8')
const stage=`<style>
html,body{height:1280px;width:720px;overflow:hidden}
body:before{border-width:66px}
.filmGuide{width:360px;height:640px;transform-origin:0 0;transform:scale(2);padding:35px 27px 22px}
.filmGuide h1{margin:7px 0 12px;font:700 35px/1.1 Caveat,cursive;color:#ffdb87}
.filmGuide .miniIcon.badge{height:54px;width:54px;margin:0 auto}
.filmGuide #iosStep h3{font-size:22px;margin:18px 0 10px;color:#ffdc90}
.filmGuide #iosStep p{font-weight:700;font-size:18px;line-height:1.29}
.filmGuide #iosStep .guideAside{font-size:16px;font-weight:400;margin-top:12px}
.filmGuide .guideCount{margin:6px auto 18px;font-size:16px}
.filmGuide .glass{height:170px}
.filmGuide .miniHouse{height:110px}
.filmGuide .filmTicks{position:absolute;bottom:27px;left:0;right:0;display:flex;justify-content:center}
.filmTicks i{width:15px;height:10px;border-radius:80% 0 80% 0;border:1px solid #efc582;margin:0 4px;transform:rotate(-9deg)}
.filmTicks .lit{background:#f6c15c}
</style><script>
save=()=>{};d=G.empty();document.body.className=''
app.innerHTML='<div class="filmGuide"><span class="miniIcon badge"></span><h1>Add to Home Screen</h1><div id="iosStep"></div></div>'
const frame=n=>{$('iosStep').innerHTML=guideFrame(n)+'<div class="filmTicks">'+[0,1,2,3].map(j=>'<i class="'+(j<=n?'lit':'')+'"></i>').join('')+'</div>'}
frame(0)
for(const i of [1,2,3])setTimeout(()=>frame(i),7000*i+720)
</script></body>`
fs.writeFileSync('_movie.html',source.replace('</body>',()=>stage))
