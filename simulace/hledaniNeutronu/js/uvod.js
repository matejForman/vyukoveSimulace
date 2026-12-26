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

/* medailonek: otevírají ho odkazy popovertarget="med-curie" v textech */
document.body.insertAdjacentHTML('beforeend',`<aside id="med-curie" class="medal" popover>${TX.medal}<button type="button" popovertarget="med-curie" popovertargetaction="hide">${TX.close}</button></aside>`);

$('zaver').innerHTML=TX.zaver;   /* dovyprávění na konci stránky */

/* 0. částice známé kolem roku 1930 */
function known(c){
  [[90,L.electron,'−',-1,11,'#b9d0ff'],[260,L.protonOne,'+',1,26,'#ffc3b8'],[430,L.photon,'0',0,0,'#ffe36e']].forEach(([x,name,q,Z,r,col],i)=>{
    const y=105+4*Math.sin(t*2+i*2);
    if(r){NK.ring(c,x,y,r,col,i+3,2.4);label(c,q,x,y,r>15?32:20);}
    else{c.strokeStyle='#e8890c';c.lineWidth=3.4;c.beginPath();for(let s=0;s<=80;s+=2){const Y=y+13*Math.sin(s/5-t*6)*Math.sin(Math.PI*s/80);s?c.lineTo(x-40+s,Y):c.moveTo(x-40,Y);}c.stroke();}
    label(c,name,x,165,25);label(c,L.q+' '+['−1','+1','0'][i],x,198,20,RED);label(c,L.m[i],x,224,20,GRAY);});
}
/* 1. náboj a hmotnost jader nesouhlasí */
function nuclei(c){
  label(c,L.charge,300,30,21,RED);label(c,L.mass,420,30,21,INK);
  [['H',1,1],['He',2,4],['C',6,12]].forEach(([el,Z,A],i)=>{const y=75+i*72;
    NK.ring(c,60,y,30,'#eef2fb',i+2,2.4);label(c,el,60,y,27);
    for(let k=0;k<A;k++){const x=120+(k%6)*19,yy=y+(A>6?(k<6?-10:10):0);
      if(k<Z)dot(c,x,yy,7.5,RED);else{c.globalAlpha=0.55+0.45*Math.sin(t*2.5);NK.ring(c,x,yy,7,'#fff',k+1,1.6,GRAY);c.globalAlpha=1;label(c,'?',x,yy+1,13,GRAY);}}
    label(c,'+'+Z,300,y,30,RED);label(c,A+' u',420,y,30);});
}
/* 2. α zastaví papír, záření z berylia projde olovem a vyráží protony */
function penetrate(c){
  const y=120;
  NK.ring(c,45,y,24,'#d8dbe3',2,2.4);label(c,'Po',45,y,21);
  NK.ring(c,140,y,24,'#c8e6c9',3,2.4);label(c,'Be',140,y,21);
  NK.wrect(c,240,50,290,190,'#b8bcc6',5);NK.wrect(c,380,70,420,170,'#fff3c4',6);
  for(let i=0;i<3;i++){const u=(t*0.9+i/3)%1;dot(c,70+u*45,y,5,GREEN);}
  for(let i=0;i<4;i++){const u=(t*0.45+i/4)%1;NK.ring(c,165+u*215,y,6,'#fff',i+1,2,GRAY);}
  for(let i=0;i<3;i++){const u=(t*0.6+i/3)%1;c.globalAlpha=1-u*u;dot(c,422+u*85,y+(i-1)*48*u,6,RED);c.globalAlpha=1;}
  label(c,'α',92,y-24,23,GREEN);label(c,'?',205,y-26,30,GRAY);label(c,L.lead,265,215,20);label(c,L.paraffin,400,195,20);label(c,L.proton,470,50,20,RED);
}
/* 3. pružné čelní srážky: stejně těžká a mnohem těžší kulička */
function billiards(c){
  const v=130,m=1,x0=30,hit=260,P=4.2,u=t%P,t1=1.5;
  [[70,1,L.same],[190,4,L.heavy]].forEach(([y,M,name],i)=>{
    const r=14,R=M>1?28:14,cx=hit-r-R,T1=(cx-x0)/v,v1=(m-M)/(m+M)*v,v2=2*m/(m+M)*v,s=Math.min(u,t1+2.2);
    const a=s<T1?x0+v*s:cx+v1*(s-T1),b=s<T1?hit:hit+v2*(s-T1);
    label(c,name,20,y-42,21,GRAY,'left');
    NK.ring(c,Math.max(r,a),y,r,'#d8dbe3',i+1,2.4);NK.ring(c,Math.min(W-R,b),y,R,'#ffc3b8',i+5,2.4);});
}

const draws=[known,nuclei,penetrate,billiards],figs=[...document.querySelectorAll('#uvod canvas')];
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
