// Export game sprites from the three source sheets. Run from the project root.
const sharp=require("sharp")
const cookies={jam:[36,73,1181,254],pine:[35,369,1183,217],stake:[33,625,1187,210],slice:[335,909,266,268],biscuit:[606,897,294,283],herb:[906,955,338,164],festoon:[8,844,326,367]}
const table={border:[0,0,1254,1254],slate:[206,205,800,800],twigs:[235,41,758,43]}
;(async()=>{
 for(let [file,items] of [['tags',cookies],['frame',table],['packets',{envelope:[18,90,1500,357],cocoa:[14,563,1508,373]}]]) for(const [name,[left,top,width,height]] of Object.entries(items)){
  await sharp('ui-source/'+file+'.png').extract({left,top,width,height}).webp({quality:94,alphaQuality:100,effort:5}).toFile('assets/'+name+'.webp')
 }
})()
