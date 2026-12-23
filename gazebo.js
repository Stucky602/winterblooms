// Each clip is a single object on the original 1536 by 1024 plate.
// The almond roof and the four pretzel supports always come from the base.
const Pavilion=(()=>{
 const items=[
 ['A lantern by the steps',['291,716 321,696 317,669 336,657 349,658 361,668 359,691 392,711 389,797 359,817 293,812']],
 ['Rosemary on the north post',['175,370 193,373 175,338 212,359 194,322 211,331 218,301 236,325 246,304 249,348 277,312 265,358 292,334 271,392 294,374 279,447 292,471 284,503 295,530 267,528 270,566 251,550 244,596 230,582 218,599 212,541 195,563 195,528 175,529 185,481 181,449 196,453']],
 ['Rosemary on the south post',['1233,342 1262,364 1240,312 1277,346 1292,300 1306,326 1339,312 1320,356 1350,335 1337,391 1351,376 1332,444 1349,470 1337,498 1351,533 1322,525 1327,563 1308,550 1296,598 1286,581 1272,599 1266,542 1247,563 1252,525 1234,533 1243,486 1240,450 1255,447 1238,404 1250,401']],
 ['A round breakfast table',[
 '594,603 653,592 751,588 850,591 914,603 915,621 878,632 870,641 654,647 598,626',
 '634,626 664,632 651,768 627,768','663,635 687,637 683,795 657,795','681,634 706,640 701,760 680,760',
 '799,639 817,639 823,759 802,759','816,636 842,631 854,795 827,795','845,630 869,627 880,768 856,768']],
 ['A bench and a blanket',[
 '969,659 995,644 1007,600 1041,586 1103,579 1145,587 1179,576 1239,578 1240,810 1175,813 1171,732 1156,725 1156,782 1050,749 1057,704 1016,695 1013,759 981,757 980,689 969,676']],
 ['A warm place for the kitten',[]],['A string of orange slices',[]]
 ]
 function garland(){
  return '<div class="citrusLine"><svg viewBox="0 0 1000 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 Q250 93 500 12 Q750 93 1000 12" fill="none" stroke="#edce74" stroke-width="4"/></svg>'+Bloom.range(9).map((_,k)=>'<span style="left:'+(k*12.5)+'%;top:'+([18,64,80,64][k%4])+'%"></span>').join('')+'</div>' 
 }
 function render(s){
  const n=s.done.filter(i=>i<7).length
  let html=items.slice(0,n).map(([,pieces])=>pieces.map(p=>'<i class="piece" style="clip-path:'+contour(p,1536,1024)+'"></i>').join('')).join('')
  if(n>=6)html+='<span class="sleeping"></span>'
  if(n===7)html+=garland()
  const frame=s.done.includes(7),lit=s.trays.includes(21)
  if(frame)html+='<span class="backStar">'+Lights.art(7,lit?3:1)+'</span>'
  return '<div class="gazebo" role="img" aria-label="Gazebo with '+n+' of 7 ornaments'+(lit?' and a glowing Christmas star':frame?' and a star frame':'')+'">'+html+hang(s)+'</div>'
 }
 function hang(s,reverse=false){
  const order=Lights.positions
  // Empty hooks still count for the alternating lengths of the threads.
  return '<div class="hanger">'+order.map((i,k)=>s.done.includes(i)?'<span style="left:'+(26+8*(reverse?6-k:k))+'%">'+Lights.art(i)+'</span>':'<i></i>').join('')+'</div>'
 }
 function morning(s){
  // H2 is part of the finished plate. Four columns, three rows, no stretched panes.
  return '<div class="morning" role="img" aria-label="'+(Cellar.earned(4)?'Two glasses of apple brandy and warm buns in the gazebo.':'Breakfast for two in the gazebo.')+' A path leads from the green cottage door on the left to the red greenhouse door on the right."><i class="doorKnob"></i>'+hang(s,true)+garland()+Cellar.stitching()+'</div>'
 }
 return {render,morning,items}
})()
