const fs=require('fs')
const p=fs.readFileSync(__dirname+'/generate.js','utf8').split('function ref(')[0]
const num=+process.argv[2]||7
const src=p.replace(/let target=.*/, 'let target='+num).replace('<=4','<='+(num===7?6:5)).replace('let c=ids.map','if(g.length!==target||g.some(a=>a.length<2))return;let c=ids.map').replace('solve(101)','solve(401)').replace('length>100','length>400').replace('68441','3141'+num)
const make=Function('require',src+';return make')(require)
let best=0
for(let j=0;j<25000;j++){
 let b=make(6,15)
 if(j%500===0)console.log(j,best)
 if(!b||b.score<=best)continue
 best=b.score;console.log('best',best,j)
 fs.writeFileSync('candidate-star-'+num+'.json',JSON.stringify({...b,id:'light-21'}))
 if(best>=41)break
}
