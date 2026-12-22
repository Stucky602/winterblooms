// Each contour is relative to one 362px square of its source sheet.
// A piece can consist of several disjoint parts (e.g. a pair of legs).
function contour(pts,w=362,h=w){
 return 'polygon('+pts.trim().split(/ +/).map(p=>{
  let [x,y]=p.split(',');return +(+x*100/w).toFixed(4)+'% '+ +(+y*100/h).toFixed(4)+'%'
 }).join(',')+')'
}
function stencil(area){
 if(area.startsWith('c:')){
  const [x,y,r]=area.slice(2).split(',')
  return 'circle('+r/3.62+'% at '+x/3.62+'% '+y/3.62+'%)'
 }
 return contour(area)
}
const buildNames=[
 'Legs and brace|Worktop|Pots and soil|Seedlings|Pruning shears',
 'Shelf|Back panel|Side supports|Shingled roof|Radish robin',
 'Braided mat|Basket rim|Rice lining|Soft cushion|Sleeping kitten',
 'Golden hoop|Orange slice|Hanging ring|Leaf|Hanging cord',
 'Crossbar|Pegs|Rosemary|Thyme|Lavender',
 'Cabinet frame|Lower drawers|Upper drawers|Seed jars|Mortar and pestle',
 'Case|Turntable|Tonearm|Horn|Record',
 'Basket|Hanging cords|Runners|Blossom|Strawberries',
 'Twig hoop|Rosemary|First berries|Berry clusters|Red bow',
 'Iron feet|Hearth|Firebox|Door and grate|Brass leaves|Latch|Stove top|Flue collar|Stovepipe|Fire',
 'Stone footing|Cylinder|Piston housing|Spout|Piston rod|Handle|Barrel staves|Rope bands|Water to prime the pump|First stream',
 'Plinth|Case|Drive gear|Gear train|Clock face|Hour hand|Minute hand|Brass pin|Star anise trim|Crown'
]
function construction(i,n){
 const tags=[],max=BOARDS['p'+i].length
 function layer(src,shape='',extra=''){
  tags.push(objectArt(i,src,(shape?'clip-path:'+stencil(shape)+';':'')+extra))
 }
 const a=(p,x)=>layer('parts',p,x),b=(p,x)=>layer('half',p,x),f=(p,x)=>layer('projects',p,x)
 // The navy plan at zero is a preview. Construction starts with a single part.
 if(i===1)return robinShelf(n)
 if(i===10)return pump(n)
 if(!n&&i===0)return construction(i,5).replace('data-piece="0-5"','data-piece="0-0" style="filter:sepia(.87) brightness(.85)"')
 if(!n)f('','filter:sepia(.87) brightness(.85)')
 else if(n===max&&i!==0){
  if(i===2)tags.push('<span class="kitten"></span>')
  else f()
  if(i===9)tags.push('<i class="hearth"></i>')
  if(i===11)tags.push(dial(10,8))
  if(i===6)tags.push('<svg class="strings" viewBox="0 0 362 362"><g class="recordSpin"><circle cx="172" cy="199" r="3" fill="#7f4613" /><path d="M124 199L143 199" stroke="#d4ab7d" stroke-width="2"/></g><path d="M230 190L226 200" stroke="#f8cf85" stroke-width="3"/></svg>')
 }else switch(i){
  case 0:
   if(n===1)a()
   else{
    b()
    if(n>=3)f('87,201 279,201 279,294 87,294')
    // The planting pot and tray rest on the rear edge. At 46 inches wide
    // the 284-pixel bench needs a 52-pixel pair of hand pruners.
    if(n>=4){
     f('54,72 64,53 85,47 102,51 94,23 107,22 126,35 130,51 153,33 189,31 196,50 180,56 145,58 137,65 161,68 170,75 169,102 164,108 155,145 144,154 114,156 101,151 91,111 85,106 83,75 98,69 93,65','transform-origin:22% 42%;transform:scale(.72);')
     f('178,105 186,96 193,95 183,77 201,64 225,62 257,67 274,60 312,64 303,93 321,104 318,134 299,141 295,136 268,134 241,139 220,147 205,143 180,143','transform-origin:60% 40%;transform:scale(.73);')
    }
    if(n===5)f('153,141 180,139 211,148 228,146 243,137 266,134 297,138 304,147 299,158 302,169 295,179 274,184 239,181 224,174 214,169 192,174 152,173 152,166 188,155 154,146','transform-origin:67% 46%;transform:scale(.36);')
   }
   break
  case 2:
   if(n===1)a()
   else{
    b()
    if(n===2)a('c:181,180,112')
    if(n===3)b('c:181,180,112','filter:brightness(.66) sepia(.8)')
   }
   break
  case 3:
   if(n===1)a('20,85 351,85 351,348 20,348')
   if(n>=2)b()
   if(n===3)a('145,34 209,34 209,84 192,84 187,100 177,101 171,86 145,86')
   if(n===4)f('137,49 353,49 353,136 272,122 218,95 171,105 137,88')
   break
  case 4:
   if(n===1)a('14,54 349,54 349,80 14,80')
   else a()
   if(n>=3)b('11,51 149,51 149,350 11,350')
   if(n===4)b()
   break
  case 5:
   a()
   if(n===2)b('20,183 346,183 346,355 20,355')
   if(n>=3)b()
   if(n===4)f('49,9 235,9 235,87 222,101 68,101')
   break
  case 6:
   a()
   if(n===2)b('112,198 176,196 176,189 198,189 198,196 230,199 253,210 251,225 220,232 164,232 134,224 127,210')
   if(n>=3)b()
   if(n===4)f('25,0 304,0 304,168 253,168 252,161 215,180 100,185 25,177')
   break
  case 7:
   if(n<=2)a()
   if(n===2){
    // The separate ropes stop at the rim. The vine is added afterward.
    tags.push('<svg class="strings" viewBox="0 0 362 362"><path d="M92 201 L172 1 M175 1 V168 M180 1 L260 201" fill="none" stroke="#a65420" stroke-width="9"/><path d="M92 201 L172 1 M175 1 V168 M180 1 L260 201" fill="none" stroke="#ffd891" stroke-width="6" stroke-dasharray="5 1"/></svg>')
   }
   if(n>=3)b()
   if(n===4)f('c:288,169,22')
   break
  case 8:
   if(n===1)a()
   else{
    b()
    const spots=[[185,75,15],[218,68,16],[103,105,16],[92,132,14],[118,128,14],[262,164,15],[288,149,16],[282,176,13],[80,196,16],[97,221,15],[222,273,16],[245,250,16]]
    spots.forEach((p,k)=>{if(n===2||n===3&&k>1)b('c:'+p.join(','),'filter:hue-rotate(68deg) saturate(.66) brightness(.8)')})
   }
   break
  case 9:
   if(n===1){a('52,279 120,279 120,350 52,350');a('233,279 312,279 312,350 233,350')}
   if(n>=2)a()
   if(n>=3)b('78,118 283,118 283,258 78,258','filter:brightness(.44) grayscale(1)')
   if(n>=4)b('116,141 145,130 186,127 227,146 233,251 116,251')
   if(n>=5)b('73,118 292,118 292,258 73,258')
   if(n===5)b('c:245,199,13','filter:grayscale(1) brightness(.5)')
   if(n>=7)b()
   if(n>=8)f('177,'+(n===8?26:1)+' 247,'+(n===8?26:1)+' 247,82 177,82')
   break
  case 11:
   a(n===1?'14,266 348,266 348,344 14,344':'')
   if(n===3)b('c:136,233,35')
   if(n>=4)b()
   if(n===4)a('c:179,167,63')
   if(n>=6)tags.push(dial(10,8,n))
   if(n>=9)f('176,238 275,218 282,266 176,266')
   break
 }
 return '<span class="craft" data-piece="'+i+'-'+n+'">'+tags.join('')+'</span>'
}
// Each find is a single named object. Only its own silhouette loses the frost.
// Full color outside the five shapes is already in place on the first visit.
const finds=[
 [['The radish wing','44,225 54,198 78,177 107,167 122,176 116,200 97,218 74,228'],['The robin','10,247 24,219 41,207 70,177 89,166 108,145 129,139 146,144 156,155 178,167 151,176 150,194 140,222 117,243 104,247 112,268 130,277 114,279 100,274 94,260 99,279 111,285 87,284 90,274 80,247 61,243 18,257'],['The left egg','187,206 191,197 203,192 218,194 231,203 227,219 215,231 203,232 188,223'],['The right egg','231,216 237,206 250,202 265,209 274,225 267,237 246,238 234,226'],['The front egg','202,246 206,231 216,221 232,220 243,229 246,248 228,252 214,251']],
 [['The basil sprig','0,198 23,190 40,229 77,218 96,241 113,288 117,339 55,325 34,299 0,305'],['The flower seal','87,67 96,54 111,58 100,47 109,41 123,44 134,55 149,48 164,53 153,66 160,76 177,81 169,97 146,92 144,109 132,110 125,97 106,105 96,98 104,87 83,80'],['The striped bean','221,236 239,225 251,228 266,245 262,268 247,276 230,269'],['The red bean','246,300 261,282 282,281 299,290 284,307 260,311'],['The golden seed','177,329 189,310 213,303 230,308 224,322 198,335']],
 [['The crescent','267,6 257,27 260,47 272,60 292,63 312,55 302,70 286,78 266,76 245,66 239,45 242,25 254,10'],['The high winter rose','80,143 89,126 103,129 114,139 126,131 144,137 143,150 133,158 145,168 132,181 114,174 104,188 89,174 88,166 75,162'],['The rose by the path','31,244 49,239 62,219 82,232 97,232 102,248 92,263 104,273 88,290 74,287 61,302 43,292 46,274 31,269'],['The rose by the gate','146,203 153,193 171,183 185,198 195,199 201,221 183,226 173,236 152,232'],['The greenhouse','235,150 279,114 280,102 288,102 289,115 308,130 314,130 314,115 322,115 322,141 335,151 333,181 319,183 305,198 265,196 254,184 237,184']],
 [['The left candle','27,293 45,285 53,264 58,289 76,302 75,343 66,351 32,347'],['The right candle','267,263 277,250 289,251 295,228 300,251 316,258 318,298 301,307 266,298'],['The front tart','115,297 149,260 194,257 239,277 252,301 243,322 207,332 161,330 129,318'],['The left tart','99,232 109,222 142,211 167,216 183,228 175,250 145,256 112,254'],['The right tart','187,227 199,217 217,213 246,219 263,237 255,255 208,258 191,245']],
 [['The rising sun','c:89,62,12'],['The curved stem','154,84 161,79 175,80 197,91 211,106 221,137 225,168 221,194 224,210 221,250 215,239 217,176 209,137 197,110 182,100 170,104 165,102 174,94'],['The left bell','67,196 73,184 84,171 84,162 90,158 98,160 100,172 110,181 115,196 111,213 105,211 90,200 80,215 73,218 67,211'],['The right bell','239,197 247,180 252,172 249,160 253,150 261,151 269,156 269,167 285,177 291,193 291,209 285,210 276,204 270,214 260,211 265,198 257,200 246,213 239,210'],['The first snowdrop','130,158 139,140 157,123 156,113 160,104 170,99 178,108 178,123 195,140 203,155 205,174 200,181 191,179 178,164 173,177 166,180 159,177 156,163 144,176 135,181 130,174']]
]
function discovery(i,n){
 const show=css=>i===4?'<span class="pic snowdrops" style="'+css+'"></span>':i===0?'<span class="pic spring" style="'+css+'"></span>':objectArt(i+7,'rooms',css)
 let layers=show('')
 if(i===2){
  // The last moon-garden solve restores the entire gable, never a rectangular patch.
  const lit='<span class="moonHouse'+(n<5?' moonFrost':'')+'"></span>'
  layers+=lit
 }
 for(let k=i===2?3:4;k>=n;k--)layers+=show('filter:grayscale(1) brightness(.55);clip-path:'+stencil(finds[i][k][1]))
 if(i===0&&n===1)layers+=show('clip-path:'+stencil(finds[0][0][1]))
 return '<span class="craft" data-find="'+i+'-'+n+'">'+layers+'</span>'
}
