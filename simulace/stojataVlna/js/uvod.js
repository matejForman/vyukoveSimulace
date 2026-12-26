'use strict';
/* Úvod: tři malé animace. Jen kreslení, texty jsou v texty-cs.js / texty-en.js (TX.intro).
   Používá z app.js: T, paused (společná pauza), rgb, LAMP. */
(function(){
const W=520,H=260;
$('uvod').innerHTML=`<h2>${TX.introTitle}</h2>`+TX.intro.map((s,i)=>
  `<article class="slide u-card"><div class="u-text"><h3>${s.h}</h3>${s.p}</div><figure class="u-fig"><canvas role="img" aria-label="${s.alt}"></canvas><figcaption>${s.cap}</figcaption></figure></article>`).join('')+
  `<p class="u-next">${TX.introNext}</p>`;
const L=TX.introCv;
function label(c,t,x,y,size,col,align){c.font=(size||21)+'px '+NK.FONT;c.textAlign=align||'center';c.textBaseline='middle';c.fillStyle=col||INK;c.fillText(t,x,y);}

/* 1. spojité spektrum žárovky a čárové spektrum vodíku */
function spectra(c){
  const x0=20,x1=500,X=l=>x0+(l-380)/320*(x1-x0);
  label(c,L.bulb,x0,24,23,INK,'left');
  for(let x=x0;x<x1;x+=2){c.fillStyle=rgb(380+(x-x0)/(x1-x0)*320);c.fillRect(x,42,2.5,54);}
  NK.wrect(c,x0,42,x1,96,null,3);
  label(c,L.hydrogen,x0,136,23,INK,'left');
  c.fillStyle='#17171c';c.fillRect(x0,154,x1-x0,54);
  LAMP.forEach((s,i)=>{c.globalAlpha=0.8+0.2*Math.sin(T*3+i*1.9);c.fillStyle=rgb(s.l);c.fillRect(X(s.l)-3,154,6,54);c.globalAlpha=1;label(c,fmt(s.l,0),X(s.l),224,19,INK);});
  NK.wrect(c,x0,154,x1,208,null,5);label(c,'nm',x1,246,18,GRAY,'right');
}
/* 2. klasický atom: elektron vyzařuje a po spirále padá do jádra */
function spiral(c){
  const cx=260,cy=130,P=6,pos=s=>{const r=110*Math.cbrt(1-s)+14*s,a=16*(1-Math.pow(1-s,0.6));return[cx+r*Math.cos(a),cy+r*Math.sin(a)];};
  const s=paused&&T<0.1?0.55:(T%P)/P;
  c.strokeStyle='#b9d0ff';c.lineWidth=2.4;c.beginPath();for(let q=0;q<=s;q+=0.004){const[x,y]=pos(q);q?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  for(let i=0;i<3;i++){const u=(T*0.7+i/3)%1;c.globalAlpha=0.45*(1-u);NK.ring(c,cx,cy,22+u*110,null,i+2,1.8,GRAY);}c.globalAlpha=1;
  NK.ring(c,cx,cy,14,'#ffc3b8',5,2.4);label(c,'+',cx,cy,24,RED);
  const[x,y]=pos(s);NK.ring(c,x,y,11,'#b9d0ff',2,2);label(c,'−',x,y,21,INK);
  label(c,L.radiates,20,24,21,GRAY,'left');label(c,L.falls,500,240,21,RED,'right');
}
/* 3. struna upevněná na obou koncích: jen celý počet půlvln */
function strings(c){
  const x0=130,x1=490;
  [1,2,3].forEach((n,i)=>{const y=45+i*85,A=28*Math.cos(T*2.2*n);
    c.setLineDash([6,7]);c.strokeStyle=GRAY;c.lineWidth=1.4;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.setLineDash([]);
    c.strokeStyle=BLUE;c.lineWidth=3.4;c.beginPath();for(let k=0;k<=90;k++){const u=k/90,Y=y+A*Math.sin(Math.PI*n*u);k?c.lineTo(x0+(x1-x0)*u,Y):c.moveTo(x0,Y);}c.stroke();
    [x0,x1].forEach(x=>NK.ring(c,x,y,7,INK,3,1.4));label(c,L.half(n),x0-22,y,22,INK,'right');});
}

const draws=[spectra,spiral,strings];
const figs=[...document.querySelectorAll('#uvod canvas')];
let lastT=-1,lastP=null;
const widths=[];
function loop(){
  figs.forEach((cv,i)=>{const k=Math.min(window.devicePixelRatio||1,2),w=Math.round(cv.clientWidth*k);
    if(!w||(T===lastT&&paused===lastP&&widths[i]===w))return;
    if(cv.width!==w){cv.width=w;cv.height=Math.round(w*H/W);}widths[i]=w;
    const c=cv.getContext('2d');c.setTransform(w/W,0,0,w/W,0,0);c.clearRect(0,0,W,H);c.lineCap='round';c.lineJoin='round';draws[i](c);});
  lastT=T;lastP=paused;requestAnimationFrame(loop);
}
figs.forEach(cv=>cv.addEventListener('click',()=>{paused=!paused;render();}));
requestAnimationFrame(loop);
})();
