// Generate optional boards using the same shape builder as the main campaign.
const fs=require('node:fs')
const preamble=fs.readFileSync(__dirname+'/generate.js','utf8').split('function ref(')[0]
const {B,used,supply}=Function('require',preamble+';return {B,used,supply}')(require)
for(const b of Object.values(require('../boards.js')).flat())used.add(B.canonical(b))
const result=[]
for(const [i,mask] of [1,2,4,8,3,12,15].entries()){
 let last=-1
 for(const [k,n] of [4,5,6].entries()){
  let b
  do {b=supply(n,mask,1)[0]} while(b.score<=last)
  last=b.score
  console.log(i,k,n,b.score)
  result.push({...b,id:'light-'+(3*i+k)})
 }
}
result.push(require('./star.json'))
fs.writeFileSync(__dirname+'/../glass.js','const GLASS='+JSON.stringify(result)+'\n')
