// Normal-size text on the game's solid fills. Art backgrounds need separate visual inspection.
const l=h=>h.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0)
for(const pair of ['fff8e9 07142b','bfd1df 07142b','ffcf77 07142b','fff8e9 122b44','bfd1df 122b44','ffcf77 122b44','372009 ffc45d','ffffff 842419','ffffff 90371d','ddffdb 144a3e','ffffff 0e4852','fff4a0 6e3209','eeffbe 14502c','ffffff 124126','201500 ffcd65','ffffff 132d43','ffffff 963528']){
 let [a,b]=pair.split(' ').map(l).sort((a,b)=>b-a)
 const ratio=(a+.05)/(b+.05)
 if(ratio<4.5)throw Error(pair)
 console.log(pair,ratio.toFixed(2))
}
