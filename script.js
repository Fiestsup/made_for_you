(function(){
var $=function(s){return document.querySelector(s)};
var intro=$('#intro'),story=$('#story'),cv=$('#fx'),cx=cv.getContext('2d');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,sp=calm?.4:1;
var W,H,dpr=Math.min(window.devicePixelRatio||1,2),P=[],timers=[];
var cols=['255,179,71','255,150,90','255,224,130','255,244,224','255,170,190'];
var hc=['255,143,122','255,170,190','255,241,214'];
function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',size);size();
function orb(x,y,h){return{x:x,y:y,h:h,r:h?9+Math.random()*9:2+Math.random()*3.5,
  vx:(Math.random()-.5)*.3*sp,vy:-(h?.8+Math.random()*.8:.12+Math.random()*.35)*sp,life:0,
  max:h?170+Math.random()*90:420+Math.random()*420,c:(h?hc:cols)[Math.random()*(h?3:5)|0],ph:Math.random()*6.28}}
for(var i=0;i<(calm?14:40);i++){var o=orb(Math.random()*W,Math.random()*H,false);o.life=Math.random()*o.max;P.push(o)}
function tick(){
  cx.clearRect(0,0,W,H);
  for(var i=P.length-1;i>=0;i--){
    var o=P[i];o.life++;o.x+=o.vx+Math.sin(o.life/60+o.ph)*.2*sp;o.y+=o.vy;
    var t=o.life/o.max;
    if(t>=1||o.y<-30){if(o.h){P.splice(i,1)}else{P[i]=orb(Math.random()*W,H+20,false)}continue}
    var a=Math.sin(Math.PI*t)*(o.h?.9:.7);
    if(o.h){cx.fillStyle='rgba('+o.c+','+a+')';cx.font=(o.r*2)+'px serif';cx.textAlign='center';cx.fillText('♥',o.x,o.y)}
    else{var g=cx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r*5);
      g.addColorStop(0,'rgba('+o.c+','+a+')');g.addColorStop(1,'rgba('+o.c+',0)');
      cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,o.r*5,0,6.283);cx.fill()}
  }
  requestAnimationFrame(tick);
}
tick();
function hearts(){for(var i=0;i<22;i++)setTimeout(function(){P.push(orb(Math.random()*W,H+10,true))},i*140)}
function play(){
  timers.forEach(clearTimeout);timers=[];
  var items=[].slice.call(story.querySelectorAll('.rev'));
  items.forEach(function(el){el.classList.remove('show')});
  scrollTo(0,0);
  items.forEach(function(el){timers.push(setTimeout(function(){
    el.classList.add('show');
    el.scrollIntoView({behavior:'smooth',block:'nearest'});
    if(el.classList.contains('fin'))hearts();
  },+el.dataset.t))});
}
$('#light').addEventListener('click',function(e){
  var b=e.currentTarget;if(b.classList.contains('lit'))return;
  b.classList.add('lit');b.setAttribute('aria-label','Candle lit');
  for(var i=0;i<10;i++)P.push(orb(W/2+(Math.random()-.5)*120,H/2+30,false));
  setTimeout(function(){intro.classList.add('gone')},1700);
  setTimeout(function(){
    intro.hidden=true;story.hidden=false;
    requestAnimationFrame(function(){requestAnimationFrame(function(){story.classList.add('on');play()})});
  },2800);
});
$('#again').addEventListener('click',play);
addEventListener('pointerdown',function(e){
  if(story.hidden||e.target.closest('button'))return;
  for(var i=0;i<4;i++)P.push(orb(e.clientX+(Math.random()-.5)*30,e.clientY,true));
});
})();
