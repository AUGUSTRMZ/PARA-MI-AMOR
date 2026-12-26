(()=>{
const art=$('art'),still=$('still'),scene=$('scene'),ctx=scene.getContext('2d'),plate=new Image()
plate.src='fondo.webp'
const brown=new Path2D('M349 297 C282 232 335 139 413 140 Q454 139 481 173 Q589 113 704 148 C758 78 879 144 835 232 L815 322 L785 419 L773 493 L764 548 Q709 588 568 563 Q429 536 363 535 C290 475 308 373 349 297Z')
const panda=new Path2D('M828 332 C779 262 862 182 925 219 Q943 226 952 244 Q986 232 1016 234 Q1039 188 1058 190 Q1098 194 1118 247 L1136 249 Q1219 186 1234 247 C1318 247 1356 360 1280 404 C1307 499 1295 575 1222 615 Q1181 601 1055 646 L976 647 L963 615 L882 624 C790 626 746 591 774 511 Q768 473 785 455 Q791 387 828 332Z')
const front=new Path2D('M580 941 L600 730 L609 617 Q607 601 627 605 L795 642 Q816 618 865 617 L959 597 Q980 591 980 613 L980 637 Q1038 651 1095 623 Q1194 591 1232 613 L1290 668 L1310 941Z')
const heart=new Path2D('M925 184 C858 93 925 52 950 112 C983 63 1062 110 925 184')
const tau=Math.PI*2
function crop(path,paint){ctx.save();ctx.clip(path);paint();ctx.restore()}
function dot(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
function stroke(path,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(path)}
function wipe(x,y,w,h,dx,dy){
 ctx.save();ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.clip();ctx.drawImage(still,dx,dy);ctx.restore()
}
function happy(x,y,r){ctx.beginPath();ctx.moveTo(x-r,y+4);ctx.quadraticCurveTo(x,y-14,x+r,y+6);strokeCurrent('#441b13',11)}
function strokeCurrent(color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke()}
function shine(x,y,r){ctx.beginPath();ctx.moveTo(x-r,y);ctx.quadraticCurveTo(x,y,x,y-r*1.3);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r*1.3);ctx.quadraticCurveTo(x,y,x-r,y);ctx.fillStyle='#ffdfa4';ctx.fill()}
function valentine(x,y,s,rot,opacity){
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=opacity
 stroke(new Path2D('M0 42 C-91 -35 -20 -70 0 -18 C33 -74 92 -27 0 42Z'),'#ffc396',8);ctx.restore()
}
const both=new Path2D();both.addPath(brown);both.addPath(panda)
const top=new Path2D('M316 65H1016V170H1350V449L1270 505L812 496L304 460Z')
function background(){
 ctx.drawImage(still,0,0)
 crop(top,()=>ctx.drawImage(plate,0,0,1672,941))
 crop(both,()=>ctx.drawImage(plate,0,0,1672,941))
}
let start=0,special=-9999,last=-200,req
const clamp=v=>Math.min(1,Math.max(0,v))
function sm(v){v=clamp(v);return v*v*(3-2*v)}
function span(t,a,b,c,d){return sm((t-a)/(b-a))*(1-sm((t-c)/(d-c)))}
function render(now){
 const t=((now-start)/1000)%9.6, click=(now-special)/1000
 const cuddle=Math.max(span(t,3.1,4,6.2,7.1),span(click,0,.43,1.8,2.45))
 const look=span(t,1.3,2,2.8,3.65)*(1-cuddle),read=span(t,.1,.6,1.2,1.7)+span(t,7,7.5,9,9.5)
 const breath=Math.sin(t*tau/3.2)
 background()
 ctx.save();ctx.translate(660+10*cuddle,500+breath*3+6*read+8*cuddle);ctx.rotate(.064*cuddle+.025*read-.025*look);ctx.translate(-660,-500)
 ctx.fillStyle='#d78861';ctx.beginPath();ctx.ellipse(753,390,87,147,0,0,tau);ctx.fill()
 crop(brown,()=>ctx.drawImage(still,0,0))
 wipe(610,458,25,25,0,76);wipe(768,441,24,24,95,80)
 if(cuddle>.36||t>.86&&t<1.08||t>7.7&&t<7.9){happy(610,457,18);happy(764,440,16)}
 else{dot(610+look*7,457+read*5,23,'#441911');dot(766+look*4,441+read*5,20,'#441911')}
 if(cuddle>.35){dot(543,505,49,'#ff786443')}
 ctx.restore()
 ctx.save();ctx.translate(1030-13*cuddle,567+breath*2+5*read+7*cuddle);ctx.rotate(-.075*cuddle-.036*look+.013*read);ctx.translate(-1030,-567)
 crop(panda,()=>ctx.drawImage(still,0,0))
 if((read>.3||look>.2)&&cuddle<.25&&!(t>2.37&&t<2.56)){
  wipe(860,514,32,19,-25,119);wipe(1015,535,35,19,0,119)
  dot(855-look*10,516+read*6-look*5,16,'#401916');dot(1011-look*10,536+read*6-look*5,16,'#401916')
 }
 if(cuddle>.3)dot(1085,577,49,'#ff867437')
 ctx.restore()
 crop(front,()=>ctx.drawImage(still,0,0))
 valentine(953+breath*4,134-14*cuddle,.93+.065*breath+.19*cuddle,.22,1)
 if(cuddle>.05){
 valentine(1080,122-64*cuddle,.48,-.26,cuddle)
 valentine(870,160-72*cuddle,.32,-.34,cuddle)
 shine(1160,131,cuddle*16);shine(719,83,cuddle*12)
 }
 const light=1+.15*Math.sin(t*tau*1.25)
 const glow=ctx.createRadialGradient(45,678,0,45,678,230*light)
 glow.addColorStop(0,'#ffb13555');glow.addColorStop(1,'#ff8f1500');ctx.fillStyle=glow;ctx.fillRect(0,400,330,540)
 for(let j=0;j<3;j++){let u=(t/3.2+j/3)%1;ctx.save();ctx.globalAlpha=Math.sin(u*Math.PI)*.32;shine(1442+Math.sin(t*2+j*3)*42,630-u*200,8);ctx.restore()}
}
function frame(now){
 if(main.classList.contains('opened')||document.hidden){req=null;return}
 if(now-last>=100){render(now);last=now}
 req=requestAnimationFrame(frame)
}
function resume(){if(!req&&!reduce)req=requestAnimationFrame(frame)}
Promise.all([plate.decode(),still.decode()]).then(()=>{
 start=performance.now();resume()
 art.onclick=()=>{special=performance.now();if(reduce)render(special+1000);else resume()}
 $('back').addEventListener('click',resume)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()})
})
})()
