'use strict';
/* Úvod: tři malé animace. Jen kreslení, texty jsou v texty-cs.js / texty-en.js (TX.intro, TX.introCv). */
(function(){
const W=520,H=260,L=TX.introCv;
$('uvod').innerHTML=`<h2>${TX.introTitle}</h2>`+TX.intro.map(s=>
  `<article class="slide u-card"><div class="u-text"><h3>${s.h}</h3>${s.p}</div><figure class="u-fig"><canvas role="img" aria-label="${s.alt}"></canvas><figcaption>${s.cap}</figcaption></figure></article>`).join('')+
  `<p class="u-next">${TX.introNext}</p>`;
let t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function label(c,s,x,y,size,col,align){c.font=(size||21)+'px '+NK.FONT;c.textAlign=align||'center';c.textBaseline='middle';c.fillStyle=col||INK;c.fillText(s,x,y);}
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();};

/* 1. α částice → terčík → vyražené protony → záblesky na stínítku */
function setup(c){
  NK.ring(c,55,120,30,'#d8dbe3',2,2.4);label(c,'Ra',55,120,23);
  NK.wrect(c,215,60,245,180,'#e1ecfb',5);label(c,'N',230,120,25);
  NK.wrect(c,420,50,438,190,'#c9ecc4',7);
  for(let i=0;i<9;i++){const u=(t*0.55+i/9)%1,x=88+u*125,y=120+((i*37)%11-5)*7*u;dot(c,x,y,5,GREEN);}
  [0,1,2].forEach(i=>{const u=(t*0.4+i/3)%1,y=120+[-50,8,46][i];
    if(u<0.8)dot(c,247+u/0.8*170,120+(y-120)*u/0.8,5.5,RED);
    else{c.globalAlpha=1-(u-0.8)/0.2;dot(c,429,y,13,'#ffd43b');c.globalAlpha=1;}});
  label(c,L.source,55,178,20);label(c,L.target,230,205,20);label(c,L.screen,429,215,20);
  label(c,'α',150,70,24,GREEN);label(c,L.proton,330,48,20,RED);
}
/* 2. co vidí pozorovatel: tma a slabé záblesky */
function eye(c){
  NK.ring(c,260,130,118,'#14161c',3,3);
  for(let i=0;i<14;i++){const per=2.3+(i%5)*0.7,u=(t+i*1.37)%per,cyc=Math.floor((t+i*1.37)/per),a=(i*2.4+cyc*1.9)%TAU,q=((i*0.37+cyc*0.21)%1)*100;
    if(u<0.45){c.globalAlpha=(i%3?0.3:0.95)*(1-u/0.45);dot(c,260+q*Math.cos(a),130+q*Math.sin(a),5.5,'#d9ffb0');}}
  c.globalAlpha=1;
  label(c,L.weak,60,56,21,GRAY);label(c,'?',60,88,34,GRAY);label(c,L.bright,462,200,21,GRAY);label(c,'?',462,232,34,GRAY);
}
/* 3. u kterých prvků obě laboratoře hlásily vyražené protony */
const EL=['Be','B','C','N','O','F','Na','Mg','Al','Si','P'], CAM=['B','N','F','Na','Al','P'], LATE=['Mg','Si'];   /* LATE: doplněno 1924 */
function elements(c){
  const step=46,x0=8,shown=paused&&t===0?EL.length:Math.floor((t%8)/0.35);
  [[L.cambridge,e=>CAM.includes(e)||LATE.includes(e),'#b9d0ff',48],[L.vienna,()=>true,'#ffc3b8',156]].forEach(([name,yes,col,y],r)=>{
    label(c,name,x0,y-22,23,r?RED:BLUE,'left');
    EL.forEach((e,i)=>{const on=i<shown&&yes(e);NK.wrect(c,x0+i*step,y,x0+i*step+40,y+48,on?(!r&&LATE.includes(e)?'#e4edff':col):'#fff',i+r*20,on?2.4:1.2);
      if(on&&!r&&LATE.includes(e))label(c,'1924',x0+i*step+20,y+60,15,GRAY);
      label(c,e,x0+i*step+20,y+24,22,on?INK:'#a9aeb9');});});
  label(c,L.legend,260,238,20,GRAY);
}

const draws=[setup,eye,elements],figs=[...document.querySelectorAll('#uvod canvas')];
let last=performance.now();
function loop(now){
  if(!paused)t+=Math.min(0.05,(now-last)/1000);last=now;
  figs.forEach((cv,i)=>{const k=Math.min(window.devicePixelRatio||1,2),w=Math.round(cv.clientWidth*k);if(!w)return;
    if(cv.width!==w){cv.width=w;cv.height=Math.round(w*H/W);}
    const c=cv.getContext('2d');c.setTransform(w/W,0,0,w/W,0,0);c.clearRect(0,0,W,H);c.lineCap='round';c.lineJoin='round';draws[i](c);});
  requestAnimationFrame(loop);
}
figs.forEach(cv=>cv.addEventListener('click',()=>{paused=!paused;}));
requestAnimationFrame(loop);
})();
