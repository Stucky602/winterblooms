// Radial stations traced at the three cuts of the foreground pastry in sides.png.
// Each station stretches a sequence of upright vegetables in section.png to its
// matching edge on the oven tart. The curves change with depth, never with plate.
const sin=Math.sin,cos=Math.cos,pi=Math.PI,rad=pi/180
function norm(b){return (b+360)%360}
const profiles={
 // Position along top cut, then matching source x coordinates. Consecutive
 // regions can use opposite faces of one ribbon. The third value is the
 // displacement of its base relative to the cut at the upper surface.
 45:[[0,45,115,143,242,344,380,423,456,596,630,654,745,824,864,917],
     [0,970,1028,16],[1,1030,1120,7],[2,1120,1142,-26],[3,1142,1226,-28],[4,1226,1336,-30],[5,1336,1355,-32],[6,1399,1442,-16],[7,1360,1395,-20],[8,704,817,25],[9,817,859,26],[10,867,920,-4],[11,972,1028,12],[12,1031,1112,4],[13,1120,1142,-31],[14,1342,1400,-30]],
 90:[[0,38,123,143,233,255,346,379,464,591,635,759,865,903,923],
     [0,518,564,-54],[1,687,782,11],[2,951,973,-23],[3,971,1026,20],[4,1026,1050,13],[5,1050,1114,-9],[6,1120,1142,-27],[7,1142,1225,-31],[8,1225,1318,-18],[9,1318,1352,-27],[10,1353,1400,-20],[11,1401,1474,-31],[12,1475,1493,-30],[13,1493,1504,-24]],
 135:[[0,39,137,182,257,370,420,490,608,648,751,847,886,918],
      [0,973,1024,11],[1,1031,1117,4],[2,1120,1142,-25],[3,1142,1224,-35],[4,1226,1336,-29],[5,1336,1355,-27],[6,1355,1402,-23],[7,703,820,23],[8,819,870,26],[9,972,1029,12],[10,1031,1114,-6],[11,1120,1141,-27],[12,1145,1209,-23]]
}
function wave(t,b){return sin(t*22+b)*.76+sin(t*57+.3*b)*.43+sin(t*109+b)*.39+sin(t*207+b)*.22+sin(t*407+.72*b)*.10}
const bias={}
function raw(b,t){return 1.02*sin(20*t+b)+.47*sin(43*t+.37*b)+.18*sin(t*78+b*.22)+.095*sin(t*166+b)*(.96-.65*t)}
for(const b of [45,90,135]){
 let x=0
 for(let i=0;i<8192;i++){let t=(i+.5)/8192;x+=2*t*raw(b,t)/8192}
 bias[b]=x
}
// Subtract the radius-weighted mean so neither guest takes any extra area.
function boundary(b,t){const a=norm(b);return b+raw(a,t)-bias[a]}
function rim(a){let t=a*rad;return 1+.008*sin(t*34)+.004*sin(t*69)+.003*sin(t*145)}
module.exports={boundary,rim,wave,norm,profiles}
