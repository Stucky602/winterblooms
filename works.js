// Artwork registered on a 1000 x 500 tabletop. Points trace the real
// components, so a repair can never restore the neighbouring station.
const Works=(()=>{
 const coords=[116,288,514,750,911]
 function branch(n,fresh=false){
  let line='<path d="M4 14H356" stroke="#ad7837" stroke-width="2"/>'
  for(let i=0;i<30;i++){
   const x=8+11.85*i
   const seed=i%6===5
   line+='<g transform="translate('+x+' 14) scale(1 '+(i%2?1:-1)+')" class="'+(fresh&&i===n-1?'leafGrow':'')+'" fill="'+(i<n?(seed?'#df4432':'#c8d87e'):'#352c22')+'" stroke="'+(i<n?'#ffe39a':'#9e7540')+'" stroke-width="1">'+(seed?'<path d="M0 2 C-9 -2 -5 -10 0 -7 C6 -10 8 0 0 2Z M0 -7L2 -12"/>':'<path d="M-3 0Q-5 9 5 11Q6 3 -3 0Z"/>')+'</g>'
  }
  return '<svg class="appleBranch" viewBox="0 0 360 28" role="img" aria-label="'+n+' of 30 trays">'+line+'</svg>'
 }
// Coordinates in the original cellar painting. Each entry restores a
// specific piece on that painting, including when another bench is ahead.
const front=[
[
 ['r','M0 391L66 395L98 403L98 450L23 461L0 453Z','Mend the split crate'],
 ['r','M2 400L27 343L31 192H55L51 342L44 360L44 395Z','Straighten the left post'],
 ['r','M174 191H206L205 343L225 424L203 430L181 350Z','Brace the right post'],
 ['r','M16 148H65V160H170V149H209L215 196H15Z','Refit the crossbeam'],
 ['r','M80 382Q140 374 201 381L194 439H92Z','Patch the basin'],
 ['r','M37 332Q125 344 201 332L203 365L158 371L152 380L36 371Z','Square the frame'],
 ['r','M52 298L184 298V341Q119 348 53 341Z','Straighten the lower hoop'],
 ['r','M55 258H89V313L54 304Z','Replace the left staves'],
 ['r','M86 259H120V325L86 315Z','Fill the gap'],
 ['r','M118 258H182L183 303L118 325Z','Fit the curved staves'],
 ['r','M53 233L105 237L130 237L184 233V266L119 269L54 265Z','Reset the upper hoop'],
 ['p','M54 237Q119 243 183 237L179 264Q124 270 55 263Z','Rebuild the basket'],
 ['r','M102 192H139L135 243H104Z','Clean the screw'],
 ['r','M60 119L105 120V97H134L140 120L174 121V151H135V164H103V150H61Z','Replace the snapped handle'],
 ['p','M103 192H135L135 244H104Z','Oil the threads'],
 ['p','M103 98H136V160H102Z','Polish the spindle'],
 ['p','M61 121L106 125V147L64 148Z M132 124L172 122V151L131 147Z','Wax the grips'],
 ['p','M18 151H61V160H171V150H207L213 194H18Z','Free the screw'],
 ['p','M20 192H56L52 339L41 397L7 401L24 339Z M174 192H204L205 340L226 426L201 427L178 337Z','Seal the oak frame'],
 ['p','M55 266Q116 271 181 265L180 342Q120 348 54 341Z','Oil the basket'],
 ['p','M40 335Q103 344 201 335V364L155 367L154 378L127 365H40Z','Fit the drain and spout'],
 ['p','M88 379Q139 375 199 381L193 435L101 439Z','Scour the basin'],
 ['p','M0 397L40 390L96 399L96 451L20 459L0 455Z','Smooth the crate'],
 ['p','M0 455L98 445L98 435L197 427L222 425V500H0Z','Catch the juice'],
 ['g','M0 0H96L75 76L0 139Z','Hang the first bough'],
 ['g','M64 4L190 0L171 51L115 87L69 78Z','Tie on the orange slices'],
 ['g','M135 0H210L264 8L263 68L237 99L216 59L199 60L154 101L132 56Z','Trim the arch'],
 ['g','M0 348L33 351L68 368L96 389L89 439L56 458L0 457Z','Fill the apple crate'],
 ['g','M55 432L94 410L130 426L126 458L57 457Z','Pick out the ripest pair'],
 ['g','M52 226L106 228L106 200H134V227L184 228V338L202 352L202 426L125 429L102 415L92 414L86 379L132 379L130 370L39 368Z','Press the apples']
],[
 ['r','M211 429L227 366H260L253 431Z','Brace the left leg'],
 ['r','M316 366H348L360 430H321Z','Brace the right leg'],
 ['r','M252 386L326 385L328 425H251Z','Secure the stretcher'],
 ['r','M221 350H359V374H221Z','Mend the seat'],
 ['p','M222 368H260L251 431H224Z M316 367H348L353 431H321Z','Oil the legs'],
 ['p','M220 349H359V370H220Z M250 395H327V414H250Z','Mend the stool'],
 ['r','M226 323Q282 331 347 323L345 355L298 356L293 388H263L265 356L229 354Z','Bind the willow base'],
 ['r','M216 282L257 296L262 332L223 327Z','Weave the left side'],
 ['r','M252 290H313V334H252Z','Patch the torn weave'],
 ['r','M311 291L361 277L351 329L306 332Z','Weave the right side'],
 ['r','M213 252L232 263V276L283 282L339 277L356 262L363 290L302 300L240 298L213 290Z','Bind the rim'],
 ['p','M231 325Q294 333 347 325L345 353Q287 360 231 353Z','Mend the basket'],
 ['p','M220 290L287 295V333L228 327Z','Oil the left weave'],
 ['p','M286 295L355 290L348 329L285 334Z','Oil the right weave'],
 ['p','M213 275Q290 289 359 275V294Q286 304 215 293Z','Finish the braid'],
 ['r','M225 281Q219 241 259 217L271 206V180H306L315 215Q356 236 350 281Q285 288 225 281Z','Scrub the jar'],
 ['p','M220 280V249Q289 252 354 249V280Q301 288 220 280Z','Clear the glass'],
 ['p','M224 250Q231 226 252 218L267 209H305L334 223L355 254Q283 258 224 254Z','Check the glass'],
 ['p','M248 214L264 200V194H299L306 217L285 227Z','Rinse the neck'],
 ['p','M183 0H226L263 100L228 106L199 59Z','Mend the oak brace'],
 ['p','M222 13L476 12L482 47L245 52Z','Buff the beam'],
 ['p','M235 -9H479L471 25L235 30Z M247 48L436 39L431 80Q298 75 257 97Z','Brush the vault'],
 ['p','M258 173H311V199L257 199Z','Seat the cork'],
 ['p','M261 123H307L309 184H261Z','Fit the airlock'],
 ['g','M255 3L276 8L272 63L247 72L237 55L252 42Z M278 3L309 4L308 45L273 48Z','Tie on the berries'],
 ['g','M249 32L281 42L305 35L326 46L312 86L259 68Z','Tuck in the rosemary'],
 ['g','M303 0H361V116L309 94Z','Add the dried apples'],
 ['g','M219 278Q289 287 361 274L347 354L227 354Z','Tighten the basket'],
 ['g','M221 352H357V433L298 431L219 430Z M220 431H360V500H220Z','Buff the stool and floor'],
 ['g','M258 114H312V202L342 227L357 278L315 285H225L220 248L246 221L262 208Z','Winter cider']
]]
const stillParts=[
 ['r','M378 429 Q386 414 407 414 L424 418 L421 441 Q399 449 383 441 Z M468 416 L513 411 L524 426 L513 447 L467 447 L459 435 Z','Loose brick chips'],
 ['r','M475 390 L537 388 L540 412 L485 416 L473 409 Z','Missing brick'],
 ['r','M366 409 L666 408 L666 431 L622 431 Q563 402 528 431 L365 431 Z','Fresh mortar'],
 ['p','M363 410 L668 410 L668 428 L620 428 Q561 402 526 428 L363 428 Z','Base course'],
 ['p','M363 393 L668 393 L668 410 L363 410 Z','Second course'],
 ['p','M369 369 L562 368 L565 376 L659 375 L668 379 L668 393 L362 393 L362 380 Z','Repair the hearth'],

 ['r','M506 415 Q563 400 620 418 L654 435 L647 469 L619 468 L591 452 L562 447 L540 461 L508 456 Z','Salvaged pipe'],
 ['p','M437 146 Q448 142 469 146 L469 157 Q452 161 437 156 Z M603 209 L624 209 L624 219 L603 219 Z M403 207 L499 207 L501 222 L403 222 Z','Brass collars'],
 ['r','M438 147 Q454 83 518 113 L526 133 L509 148 Q473 111 461 147 Z','Upper bend'],
 ['r','M580 164 Q623 171 624 211 L603 211 Q608 189 578 187 Z','Cooler connection'],
 ['r','M507 109 Q525 104 554 143 L592 167 L582 191 Q549 181 524 151 L506 140 Z','Missing section'],
 ['p','M438 148 C448 90 511 95 540 129 C585 187 620 154 624 212 L603 212 C603 181 566 199 526 148 C483 109 467 131 462 148 Z','Mend the copper pipe'],

 ['r','M406 206 Q421 177 444 155 H462 Q467 169 497 207 L502 221 L497 231 L511 247 Q539 227 544 254 L530 276 Q557 316 522 375 H380 Q350 306 378 272 Q352 236 395 244 L406 228 Z','Old patina'],
 ['p','M377 357 Q450 366 525 357 L522 376 L382 376 Z','Riveted base'],
 ['p','M381 276 Q359 253 380 240 Q391 235 401 254 L395 263 L380 250 L386 267 Z M503 252 Q517 230 532 243 Q541 253 522 274 L518 265 Q530 243 508 262 Z','Copper handles'],
 ['p','M440 152 H465 C469 181 497 182 497 207 L503 210 L499 223 H401 L401 207 C414 185 435 177 440 152 Z','Copper hood'],
 ['p','M407 221 L495 221 Q493 242 526 271 Q444 261 378 271 Q406 244 407 221 Z','Rounded shoulder'],
 ['p','M380 266 Q449 258 524 265 Q549 303 522 363 Q449 367 380 363 Q353 311 380 266 Z','Restore the pot'],

 ['r','M558 230 Q598 222 604 217 L621 217 Q643 226 658 230 L656 359 L662 373 L554 373 L560 345 Z','Tarnished cooler'],
 ['p','M558 343 L598 343 L597 356 L589 376 L554 376 Z M630 343 L655 343 L662 376 L635 376 Z','Brass feet'],
 ['p','M558 231 Q595 223 604 217 H621 Q633 223 657 230 L657 245 H558 Z','Cooler lid'],
 ['p','M564 240 H652 L652 346 L636 346 L630 327 L595 327 L594 346 H564 Z','Copper jacket'],
 ['g','M558 229 Q592 223 604 217 H622 Q634 223 662 230 L662 262 L564 265 Z','Upper brass band'],
 ['g','M560 260 H662 L661 348 L665 372 H641 L632 352 L600 352 L591 374 L559 373 L558 352 Z','Restore the cooler'],

 ['g','M439 108 C477 81 529 106 548 135 C593 186 629 157 624 219 L601 219 C609 184 560 198 524 144 C481 110 472 130 465 153 L439 153 Z','Warm copper arch'],
 ['g','M441 151 H465 Q469 177 497 205 L502 217 L492 228 L407 225 L400 208 Q437 171 441 151 Z','First gleam'],
 ['g','M404 220 H496 Q497 243 506 248 Q527 231 533 246 L526 274 C541 303 539 337 521 375 H378 C356 325 369 281 376 272 Q360 238 387 241 L399 247 Z','Hammered copper'],
 ['g','M361 376 H583 L574 427 H361 Z M643 376 H669 V427 H641 Z M565 417 H649 V428 H564 Z','Hearth in the lamplight'],
 ['g','M361 426 H669 V477 H361 Z','Light on the floor'],
 ['g','M592 351 L619 351 L621 356 Q652 351 644 381 Q639 389 642 404 L632 418 L591 418 Q577 404 586 385 L602 372 Z','The first drops']
]
// All five final trays stay independent until the last transfer. The cellar's
// upper and lower taps are distinct objects. The reserve only goes in the
// bottles on the very last solve, even if the table was repaired first.
const last = [
 [
  ['p','M669 235Q677 230 690 236L692 288Q680 302 681 321L683 354 694 367 695 415 670 418Z','Rear brace'],
  ['p','M693 238Q702 232 716 238L713 373 716 412 717 431 691 432 692 408Z','Left upright'],
  ['p','M805 239Q812 233 824 237L829 370 835 433 807 433 805 413 808 398Z','Right upright'],
  ['p','M713 249L740 249Q759 256 778 251L807 248 809 268 710 271Z','Upper rail'],
  ['p','M672 371L705 378 733 378Q762 392 789 379L816 374 823 407 759 414 725 406 681 399Z','Lower cradle'],
  ['o','M673 402Q736 398 832 402L837 429 791 444 748 435 691 448 667 439Z','Brace the rack'],
  ['r','M696 164Q735 117 790 127L790 143Q812 145 818 158L823 213L815 241Q749 275 700 233Z','Old sackcloth'],
  ['r','M706 321Q729 261 786 276Q822 285 814 359L811 391 723 390 711 370Z','Loose hoop'],
  ['p','M674 234C661 197 678 150 721 141L742 136Q694 159 706 228L715 247 684 244Z','Upper staves'],
  ['p','M696 191C695 118 816 115 817 197Q815 239 790 247L780 238C811 208 794 147 758 150C710 146 701 224 747 240L743 254Q699 249 696 191Z','Upper hoop'],
  ['p','M674 278L720 272 703 306 702 355 716 380 676 373Z','Lower staves'],
  ['p','M709 324C706 252 819 251 816 329Q816 366 791 377L780 366Q805 356 801 323C800 270 725 272 722 327Q721 357 751 368L747 381Q708 366 709 324Z','Reset the hoops'],
  ['p','M665 13L759 19 743 54 667 49Z','Oak beam'],
  ['p','M719 106L749 38 762 9 815 -4 794 49 757 108Z','Ceiling brace'],
  ['r','M784 30L830 34 844 99 836 148 795 146 778 92Z','Iron chain'],
  ['p','M668 48L773 54Q753 100 786 107L787 137Q744 125 672 160Z','Brushed brick'],
  ['p','M783 27L846 28 846 101 826 107 791 100 774 94Z','Brass hood'],
  ['p','M760 85Q802 66 842 84L834 251 823 239Q823 142 757 133Z','Light the lantern'],
  ['p','M716 313Q726 276 761 278Q802 280 808 327L803 363Q782 396 744 379Q715 358 716 313Z','Test the lower fitting'],
  ['o','M711 325Q717 264 778 276Q817 289 814 365Q800 397 727 384Z','Lower tap'],
  ['p','M709 192Q714 145 756 145C805 146 824 205 779 255Q713 262 709 192Z','Test the upper fitting'],
  ['o','M705 195Q709 139 761 140C814 141 825 206 792 250Q750 278 704 227Z','Upper tap'],
  ['o','M677 234L716 236 722 408 706 432 685 422 674 405Z','Oak pegs'],
  ['o','M668 141Q741 104 824 147L838 427 694 433 666 418Z','Fit the taps'],
  ['g','M711 271Q775 249 819 286L818 369Q773 412 714 371Z','New oak'],
  ['g','M699 158Q752 119 806 161L815 214Q787 271 708 239Z','Old oak'],
  ['g','M688 13Q721 4 756 20L744 76 705 103 682 75Z','Winter berries'],
  ['g','M699 9L809 -4 767 55 738 95 709 103 731 59Z','Evergreen bough'],
  ['g','M738 40L754 13 781 31 791 58 769 103 748 90 758 66 728 53Z','Velvet ribbon'],
  ['g','M747 7Q804 -5 846 16L850 106 829 103 793 62 775 104 731 106 751 60Z','Two vintages']
 ],[
  ['r','M846 428Q901 419 970 431L993 458 986 475 899 476 842 454Z','Sweep the floor'],
  ['p','M874 321L956 337 955 362 918 373 872 356Z','Clear the cobwebs'],
  ['p','M837 305Q841 302 853 313L854 414 840 421Z','Rear support'],
  ['r','M828 265Q910 267 996 278L1004 434 941 444 942 399 961 395 966 328 863 321 832 316Z','Replace the broken leg'],
  ['p','M852 300L878 304 876 431 853 436 849 392Z','Left brace'],
  ['p','M965 300Q978 294 995 304L993 427 975 437 963 418Z','Steady the bench'],
  ['p','M862 307L984 299 971 325 861 325Z','Shelf support'],
  ['r','M870 353L963 371 970 424 927 416 872 409Z','Split shelf'],
  ['p','M865 389L967 390 969 429 879 431Z','Rear feet'],
  ['p','M842 361Q923 372 972 366L978 401 854 400Z','Oak shelf'],
  ['r','M912 280L935 243 990 198 1000 302 953 307 938 294Z','Loose threads'],
  ['p','M828 286L999 288 1000 306 852 307 830 295Z','Rehang the shelf'],
  ['p','M860 108L917 130 922 201 849 205Q854 154 860 108Z','Long brush'],
  ['p','M869 161Q808 89 915 96L950 194 979 244 960 240 923 202 839 204Z','Hidden mortar'],
  ['p','M943 168L985 156 1004 276 987 280 963 260Z','Brick curve'],
  ['p','M914 122Q944 97 966 126L1002 162 996 206 955 196Z','Keystone'],
  ['p','M845 36Q944 50 983 123L939 144 884 118 839 83Z','Arch stones'],
  ['p','M842 -4L1008 -4 1008 160Q910 87 838 52Z','Clear the brick arch'],
  ['p','M788 92Q835 41 910 106L929 174Q887 185 836 184L814 146Z M923 190L995 169 999 250 981 245 924 248Z','Clean brickwork'],
  ['o','M843 349L868 346 878 437 851 434Z M962 316L997 319 997 439 956 439Z M838 416L994 425 1002 446 952 442 901 451 833 434Z','Wax the oak'],
  ['p','M848 207H861V227L866 238V286H843V237L848 224Z','First empty bottle'],
  ['p','M872 207H886V225L892 238V286H868V236L873 226Z','Second empty bottle'],
  ['p','M897 207H911V224L916 235V285H893V235L897 226Z','Third empty bottle'],
  ['p','M911 257Q965 248 990 259L989 290 911 290Z','Prepare the glass'],
  ['o','M880 335Q932 330 965 342L967 386 900 392 879 377Z','Basket of apples'],
  ['o','M838 286L891 284 931 285 959 296 976 334 931 341 876 335 862 308 834 306Z','Striped towel'],
  ['o','M832 290L861 295 872 305 878 399 869 430 844 427Z M965 295L997 295 995 408 984 428 967 412Z','Polish the legs'],
  ['g','M849 7Q906 11 950 37L931 122 882 108 851 80Z','Star anise'],
  ['g','M918 25Q971 36 1007 74L1008 154 972 147 909 110Z','Orange garland'],
  ['g','M837 198L932 194 947 252 987 251 996 303 870 310 834 287Z','The longest night']
 ]
]
 const paints={r:'repaired',p:'polished',o:'orchard',g:'garland'}
 const steps=[...front,stillParts,...last]
 function layer(name,paths=[],fade=false,blur=1.6,fx=''){
  let mask=''
  if(paths.length){
   const xml='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="none"><filter id="soft" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+blur+'"/></filter><g fill="white" filter="url(#soft)">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</g></svg>'
   const url='url(data:image/svg+xml,'+encodeURIComponent(xml).replace(/\(/g,'%28').replace(/\)/g,'%29')+')'
   mask='-webkit-mask-image:'+url+';-webkit-mask-size:100% 100%;mask-image:'+url+';mask-size:100% 100%'
  }
  return '<i aria-hidden="true" class="roomLayer'+(fade?' restoreGlow':'')+'" style="background-image:var(--'+name+');'+fx+mask+'"></i>'
 }
 const label=(i,n)=>steps[i][n-1][2]
 // Frame the actual repaired object for the win card. Both sides of the
 // comparison share this exact camera, even with motion turned off.
 function focus(i,step){
  const d=steps[i][step-1][1],xs=[],ys=[]
  for(const cmd of d.match(/[MLHVQCS][^MLHVQCSZ]+/g)||[]){
   const a=cmd.slice(1).trim().split(/[ ,]+/).map(Number)
   if(cmd[0]==='H')xs.push(...a)
   else if(cmd[0]==='V')ys.push(...a)
   else for(let j=0;j<a.length;j+=2){xs.push(a[j]);ys.push(a[j+1])}
  }
  const lo=Math.min,hi=Math.max,w=lo(400,hi(173,hi(...xs)-lo(...xs)+96,(hi(...ys)-lo(...ys)+94)/1.2))
  return [w,hi(0,lo(1000-w,(lo(...xs)+hi(...xs)-w)/2)),hi(0,lo(500-w*1.2,(lo(...ys)+hi(...ys)-1.2*w)/2))]
 }
 function scene(x,i=-1,fresh=false,frame=0){
  const n=x.n.map((a,j)=>a+x.sent.filter(v=>v%5===j).length)
  const done=n.every(a=>a===30),zoom=i>=0
  const [w,dx,dy]=zoom&&frame?focus(i,frame):[400,zoom?Math.min(600,Math.max(0,coords[i]-200)):0,0]
  let html=layer(done?'garland':'forgotten',[],fresh&&done)
  if(!done){
   // Both cameras use the same paint order. Batch consecutive masks on
   // the same plate, but isolate the last repair while it develops.
   let runs=[]
   for(let j=0;j<5;j++){
    // Skip paint outside the camera on smaller screens.
    if(zoom&&(dx>[285,500,700,870,1000][j]||dx+w<[0,164,333,637,797][j]))continue
    for(let k=0;k<n[j];k++){
     const [key,path]=steps[j][k]
     const glow=fresh&&j===i&&k===n[j]-1
     const step=k+1
     const feather=(j===0&&step===24||j===1&&step===29||j===2&&step===29||j===3&&step===6||j===4&&step===1)?11:
      (j===1&&[20,21,22].includes(step)||j===3&&[13,14,16].includes(step)||j===4&&step>=13&&step<=18)?6:j===4&&step===19?10:1.6
     let run=runs[runs.length-1]
     if(!run||run.key!==key||run.feather!==feather||glow||run.glow)runs.push(run={key,paths:[],glow,feather})
     run.paths.push(path)
    }
   }
   for(const a of runs)html+=layer(paints[a.key],a.paths,a.glow,a.feather)
   if(n.every(a=>a>=12)){
    // Bounce light off the brickwork behind the equipment. Do not
    // project the airlock or any bottles onto the wall.
    html+=layer('polished',['M42 84L138 43L156 28L153 67L119 73Z M330 83L400 57L413 75L376 125L346 123L333 122Z M530 25L636 20L701 46L672 99L594 95L562 76Z'],false,21,'opacity:.62;')
    if(n.every(a=>a>=24))html+=layer('polished',['M290 69L452 32L597 28L735 52L666 142L599 130L509 87L440 91L372 189L316 182Z M279 128L243 154L247 210L212 207L212 141Z'],false,21,'opacity:.86;')
    html+='<i class="roomLayer" style="background:radial-gradient(ellipse 15% 26% at 21% 21%,#ff95133f,transparent)"></i>'
    html+=layer('polished',['M183 91L202 64L204 42H215V64L236 95L231 144H185Z'],false,1)
   }
  }
  if(n[2]===30)html+=layer('garland',['M586 388L609 390 637 388 636 402 630 411 618 413 594 411 587 403Z'],false,1,'filter:saturate(.10) brightness(1.19);')
  const desc=(zoom?Cellar.machines[i]+' · '+n[i]+' of 30':done?'The restored distillery, trimmed with red bows and warm lights':'Orchard distillery with a press, cider jar, still, casks and bottling bench')
  return '<div class="roomView'+(zoom?' focusRoom':'')+'" role="img" aria-label="'+desc+'"><div class="roomCanvas" style="'+(zoom?'width:'+(100000/w)+'%;left:'+(-dx*100/w)+'%;top:'+(-dy*100/(w*1.2))+'%;height:'+(50000/(w*1.2))+'%':'')+'">'+html+'</div></div>'
 }
 return {scene,branch,label}
})()
