'use strict';
/* Stojatá vlna a čáry vodíku: de Broglie a Bohr. Všechny texty jsou v texty-cs.js / texty-en.js. */
const $=id=>document.getElementById(id);
const fmt=(x,d=0)=>x.toLocaleString(TX.LOCALE,{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=TX[e.dataset.i];});
document.title=TX.h1;
const {INK,PAPER,BLUE,RED,GREEN,GRAY,SOFT,YEL,TAU}=NK;

/* ---------- fyzika ---------- */
const E1=13.598, HC=1239.84, A0=0.0529;            /* eV, eV·nm, nm */
const energy=n=>-E1/(n*n);                          /* eV */
const lambda=(hi,lo)=>HC/(energy(hi)-energy(lo));   /* nm, ve vakuu */
/* r = x²·a0  →  na obvod se vejde x = √(r/a0) vlnových délek */
const TURNS=12;
/* součet vlny po TURNS obězích: fázor ∑ e^{i·2πkx} */
function interfere(x){let re=0,im=0;for(let k=0;k<TURNS;k++){re+=Math.cos(TAU*k*x);im+=Math.sin(TAU*k*x);}return{amp:Math.hypot(re,im)/TURNS,ph:Math.atan2(im,re)};}
const LAMP=[3,4,5,6].map(n=>({n,l:lambda(n,2)}));    /* čtyři viditelné čáry */

/* ---------- stav ---------- */
let mode='wave', x=1.45, rec=[], made=[], quiz={q1:null,q2:null}, from=null, to=null, photon=null;
let T=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches, dirty=true;
const KEY='stojata-vlna-v1';
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){rec=o.rec||[];made=o.made||[];quiz=o.quiz||quiz;}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({rec,made,quiz}));}catch(e){}};
const nearN=()=>{const n=Math.round(x);return n>=1&&n<=6&&Math.abs(x-n)<0.035?n:null;};
const key=(a,b)=>a+'-'+b;
const lampDone=()=>LAMP.filter(L=>made.includes(key(L.n,2))).length;

/* ---------- úkoly ---------- */
const OKS=()=>[rec.includes(1),rec.length===6,lampDone()===4,quiz.q1===TX.q1.ok,quiz.q2===TX.q2.ok];
function renderQuiz(id){const q=TX[id],v=quiz[id];
  return`<p><b>${q.q}</b></p><div class="choices">${q.a.map((a,i)=>`<button type="button" data-quiz="${id}" data-v="${i}" aria-pressed="${v===i}">${a}</button>`).join('')}</div>`+(v!=null?`<p>${q.fb[v]}</p>`:'');}
function renderTask(){
  const ok=OKS(),all=ok.every(Boolean);
  $('task').className='task'+(all?' done':'');
  $('task').innerHTML=`<b class="t">${all?TX.taskDone:TX.taskTitle}</b><ol>${TX.tasks.map((t,i)=>`<li class="${ok[i]?'ok':''}">${t}</li>`).join('')}</ol>`+
    radiiTable()+(ok[2]?renderQuiz('q1'):'')+(ok[2]&&ok[3]?renderQuiz('q2'):'')+(all?TX.story+balmerTable():'');
}
/* tabulka nalezených poloměrů a energií + předpověď sedmé dráhy */
function radiiTable(){
  if(rec.length<6)return'';
  return`<table><tr><th><i>n</i></th>${[1,2,3,4,5,6].map(n=>`<td>${n}</td>`).join('')}</tr><tr><th>${TX.tab.r}</th>${[1,2,3,4,5,6].map(n=>`<td>${n*n}</td>`).join('')}</tr><tr><th>${TX.tab.e}</th>${[1,2,3,4,5,6].map(n=>`<td>${fmt(energy(n),2)}</td>`).join('')}</tr></table>`+renderQuiz('q7');
}
/* Balmerův empirický vzorec vedle modelu */
const balmerTable=()=>`${TX.balmer}<table><tr><th><i>n</i></th>${LAMP.map(L=>`<td>${L.n}</td>`).join('')}</tr><tr><th>${TX.tab.balmer}</th>${LAMP.map(L=>`<td>${fmt(364.56*L.n*L.n/(L.n*L.n-4),1)}</td>`).join('')}</tr><tr><th>${TX.tab.model}</th>${LAMP.map(L=>`<td>${fmt(L.l,1)}</td>`).join('')}</tr></table><p>${TX.tab.note}</p>`;
function renderFm(){
  if(mode==='wave'){const n=nearN();
    $('fm').innerHTML=TX.fmWave({r:fmt(x*x*A0,3),r0:fmt(x*x,2),x:fmt(x,2),n,E:n?fmt(energy(n),2):null});}
  else{const ok=from!=null&&to!=null;
    $('fm').innerHTML=TX.fmJump(ok?{a:from,b:to,Ea:fmt(energy(from),2),Eb:fmt(energy(to),2),dE:fmt(energy(from)-energy(to),2),l:fmt(lambda(from,to),0),series:TX.series[to]}:null);}
}
function segButtons(id,list,cur,enabled){
  $(id).innerHTML=list.map(n=>`<button type="button" data-${id==='fromSeg'?'from':'to'}="${n}" aria-pressed="${cur===n}" ${enabled(n)?'':'disabled'}>${n}</button>`).join('');
}
function render(){
  document.querySelectorAll('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  document.querySelectorAll('.m-wave').forEach(e=>e.hidden=mode!=='wave');
  document.querySelectorAll('.m-jump').forEach(e=>e.hidden=mode!=='jump');
  $('sR').value=x;$('oR').textContent=fmt(x*x,2)+' a₀';
  $('rec').disabled=!nearN()||rec.includes(nearN());
  segButtons('fromSeg',[2,3,4,5,6],from,n=>rec.includes(n));
  segButtons('toSeg',[1,2,3],to,n=>rec.includes(n)&&(from==null||n<from));
  $('go').disabled=from==null||to==null;
  $('pause').textContent=paused?TX.bPlay:TX.bPause;
  $('meta').textContent=mode==='wave'?TX.metaWave:TX.metaJump;
  $('hint').textContent=mode==='wave'?TX.hintWave:TX.hintJump;
  $('cap').innerHTML=mode==='wave'?TX.capWave:TX.capJump;
  $('legend').innerHTML=TX.leg.map(([c,t,r])=>`<li><span class="sw" style="background:${c};${r?'border-radius:50%':''}"></span><span>${t}</span></li>`).join('');
  renderTask();renderFm();dirty=true;
}

/* ---------- kreslení ---------- */
const st=NK.stage($('stage'),$('cv'));
/* přibližná barva světla dané vlnové délky */
function rgb(l){
  let r=0,g=0,b=0;
  if(l<440){r=(440-l)/60;b=1;}else if(l<490){g=(l-440)/50;b=1;}else if(l<510){g=1;b=(510-l)/20;}
  else if(l<580){r=(l-510)/70;g=1;}else if(l<645){r=1;g=(645-l)/65;}else r=1;
  if(l<380||l>750)return GRAY;
  return`rgb(${Math.round(r*230)},${Math.round(g*200)},${Math.round(b*235)})`;
}
const CX=265,CY=236;
const radius=v=>40+22*v;
function orbit(c,R){c.setLineDash([7,8]);c.strokeStyle=GRAY;c.lineWidth=1.6;NK.circ(c,CX,CY,R,0.8,4);c.stroke();c.setLineDash([]);}
/* uzavřená nebo neuzavřená vlna kolem kružnice */
function wavePath(c,R,A,v,a0,a1,phase){
  c.beginPath();const N=Math.max(2,Math.ceil((a1-a0)*R/4));
  for(let i=0;i<=N;i++){const a=a0+(a1-a0)*i/N,rr=R+A*Math.cos(v*a+phase),X=CX+rr*Math.cos(a-Math.PI/2),Y=CY+rr*Math.sin(a-Math.PI/2);i?c.lineTo(X,Y):c.moveTo(X,Y);}
}
function nucleus(c){NK.ring(c,CX,CY,15,'#ffc3b8',5,2.4);NK.txt(c,'+',CX,CY,24,RED);}
function drawWave(c){
  const R=radius(x),A=Math.min(24,R*0.32),n=nearN(),v=n||x,osc=n?Math.cos(T*3):1,I=interfere(v);
  orbit(c,R);
  /* jednotlivé oběhy (slabě) */
  c.strokeStyle=BLUE;c.lineWidth=1.3;c.globalAlpha=0.22;
  for(let k=0;k<TURNS;k++){wavePath(c,R,A*osc,v,0,TAU,TAU*k*v);c.stroke();}
  c.globalAlpha=1;
  /* jejich průměr = co z vlny zbude */
  wavePath(c,R,A*I.amp*osc,v,0,TAU,I.ph);c.strokeStyle=PAPER;c.lineWidth=8;c.stroke();c.strokeStyle=BLUE;c.lineWidth=3.6;c.stroke();
  /* šev: místo, kde oběh začíná a končí */
  if(!n){wavePath(c,R,A*osc,v,0,TAU,0);c.lineWidth=2;c.stroke();
    const y0=CY-R-A*osc,y1=CY-R-A*osc*Math.cos(TAU*v);
    NK.ring(c,CX,y0,5,BLUE,1,1.4);NK.ring(c,CX,y1,5,PAPER,2,2,BLUE);}
  nucleus(c);
  NK.txt(c,TX.cv.waves(fmt(v,2)),CX,450,27,INK);
  NK.txt(c,n?TX.cv.fits:TX.cv.cancels,CX,26,27,n?GREEN:RED);
}
/* hladiny */
const LX0=640,LX1=930,LYT=58,LYB=430;
let scaled=false;   /* false: roztažené hladiny, true: energie v měřítku */
const LY=n=>LYT+(LYB-LYT)*Math.pow(1/(n*n),scaled?1:0.4);
function drawLevels(c){
  NK.arrow(c,560,LYB+8,560,LYT-24,INK,2.2,0);NK.txt(c,TX.cv.energy,574,LYT-30,21,GRAY,'left');
  c.setLineDash([3,7]);c.strokeStyle=GRAY;c.lineWidth=1.4;NK.wl(c,LX0,LYT,LX1,LYT,9);c.setLineDash([]);NK.txt(c,'0 eV',LX1+10,LYT,19,GRAY,'left');
  NK.txt(c,TX.cv.free,(LX0+LX1)/2,LYT-13,17,SOFT);
  for(let n=1;n<=6;n++){const y=LY(n),has=rec.includes(n),cur=mode==='wave'&&nearN()===n;
    if(cur){c.fillStyle=YEL;c.fillRect(LX0,y-6,LX1-LX0,12);}
    c.setLineDash(has?[]:[6,9]);c.strokeStyle=has?INK:'#b9bdc7';c.lineWidth=has?2.8:1.6;NK.wl(c,LX0,y,LX1,y,n);c.setLineDash([]);
    /* horní hladiny jsou blízko sebe: popisek jen u těch, kde se vejde */
    if(n<=(scaled?3:4)){NK.txt(c,'n = '+n,LX0-6,y,n<4?21:18,has?INK:GRAY,'right');if(has)NK.txt(c,fmt(energy(n),2),LX1+10,y,n<4?20:17,INK,'left');}
  }
  NK.txt(c,scaled?'n = 4, 5, 6':'n = 5, 6',LX0-6,LY(6)-4,16,GRAY,'right');
}
function drawJumpArrows(c){
  made.forEach(k=>{const[a,b]=k.split('-').map(Number);
    const X=LX0+20+(b===1?0:b===2?90:200)+(a-b-1)*17,col=rgb(lambda(a,b));
    c.strokeStyle=col;c.lineWidth=2.6;NK.wl(c,X,LY(a),X,LY(b)-2,a+b,0.8);NK.chev(c,X,LY(b)-1,Math.PI/2,10,0.5);});
}
function drawJumpAtom(c){
  const flying=photon&&T-photon.t<2.2;
  const n=photon?(T-photon.t<0.5?photon.a:photon.b):(from||rec[rec.length-1]||1);
  const R=radius(n),A=Math.min(24,R*0.32),osc=Math.cos(T*3);
  orbit(c,R);
  wavePath(c,R,A*osc,n,0,TAU,0);c.strokeStyle=BLUE;c.lineWidth=3.6;c.stroke();
  nucleus(c);
  NK.txt(c,'n = '+n,CX,450,27,INK);
  if(flying){const u=Math.max(0,T-photon.t-0.4)/1.8,l=lambda(photon.a,photon.b),col=rgb(l),px=Math.min(CX+R*0.7+u*150,455),py=CY-R*0.7-u*40;
    const wl=Math.max(12,Math.min(60,l/22));
    c.strokeStyle=col;c.lineWidth=3.4;c.beginPath();for(let s=0;s<=70;s+=2){const X=px+s,Y=py+9*Math.sin(s/wl*TAU)*Math.sin(Math.PI*s/70);s?c.lineTo(X,Y):c.moveTo(X,Y);}c.stroke();NK.chev(c,px+78,py,0,11,0.5);
    NK.txt(c,fmt(l,0)+' nm',px+40,py-24,22,INK);}
  if(!rec.some(a=>rec.some(b=>a>b&&b<=3)))NK.txt(c,TX.cv.needLevels,CX,26,25,RED);
}
/* spektrum */
const SX0=170,SX1=880,SL0=380,SL1=700,SX=l=>SX0+(l-SL0)/(SL1-SL0)*(SX1-SX0);
function strip(c,y,h,label,list){
  c.fillStyle='#17171c';c.fillRect(SX0,y,SX1-SX0,h);
  list.forEach(l=>{c.fillStyle=rgb(l);c.fillRect(SX(l)-2.5,y,5,h);});
  NK.wrect(c,SX0,y,SX1,y+h,null,y,2.2);NK.txt(c,label,SX0-12,y+h/2,21,INK,'right');
}
function drawSpectrum(c){
  strip(c,492,40,TX.cv.lamp,LAMP.map(L=>L.l));
  strip(c,546,40,TX.cv.yours,made.map(k=>lambda(...k.split('-').map(Number))).filter(l=>l>=SL0&&l<=SL1));
  LAMP.forEach(L=>{const has=made.includes(key(L.n,2));NK.txt(c,fmt(L.l,0),SX(L.l),478,19,has?GREEN:INK);if(has)NK.txt(c,'✓',SX(L.l),539,20,GREEN);});
  [400,500,600,700].forEach(l=>{c.strokeStyle=INK;c.lineWidth=1.6;NK.wl(c,SX(l),588,SX(l),595,l);NK.txt(c,String(l),SX(l),610,18,GRAY);});
  NK.txt(c,'nm',SX1+28,610,18,GRAY);
  const uv=made.filter(k=>lambda(...k.split('-').map(Number))<SL0).length,ir=made.filter(k=>lambda(...k.split('-').map(Number))>SL1).length;
  NK.txt(c,TX.cv.uv,SX0-12,610,17,SOFT,'right');if(uv)NK.txt(c,'+'+uv,SX0+14,610,20,INK);
  NK.txt(c,TX.cv.ir,SX1+52,566,17,SOFT,'left');if(ir)NK.txt(c,'+'+ir,SX1+28,566,20,INK);
}
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(!paused){T+=dt;dirty=true;}
  /* plátno se mohlo změnit */
  if(dirty||st.dirty){const c=st.begin();
    if(mode==='wave')drawWave(c);else drawJumpAtom(c);
    drawLevels(c);if(mode==='jump')drawJumpArrows(c);drawSpectrum(c);dirty=false;st.dirty=false;}
  requestAnimationFrame(frame);
}

/* ---------- ovládání ---------- */
function setMode(m){mode=m;photon=null;
  try{history.replaceState(null,'','#'+(m==='wave'?'vlna':'skoky'));}catch(e){}  /* v uzavřeném náhledu adresu měnit nejde */
  render();}
function emit(){
  if(from==null||to==null)return;
  /* při pauze ukaž rovnou výsledek uprostřed letu */
  photon={a:from,b:to,t:paused?T-1.2:T};
  if(!made.includes(key(from,to)))made.push(key(from,to));save();render();
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.m)setMode(b.dataset.m);
  else if(b.id==='rec'){const n=nearN();if(n&&!rec.includes(n)){rec.push(n);x=n;save();render();}}
  else if(b.dataset.from){from=+b.dataset.from;if(to!=null&&to>=from)to=null;photon=null;render();}
  else if(b.dataset.to){to=+b.dataset.to;photon=null;render();}
  else if(b.id==='go')emit();
  else if(b.id==='pause'){paused=!paused;render();}
  else if(b.dataset.quiz){quiz[b.dataset.quiz]=+b.dataset.v;save();render();}
  else if(b.id==='reset'){rec=[];made=[];quiz={q1:null,q2:null};from=to=null;photon=null;x=1.45;try{localStorage.removeItem(KEY);}catch(x){}setMode('wave');}
});
$('stage').addEventListener('click',()=>{paused=!paused;render();});
$('scale').addEventListener('change',e=>{scaled=e.target.checked;dirty=true;});
$('scaleLab').textContent=TX.lScale;$('ion').innerHTML=TX.ion;$('cmp').innerHTML=TX.cmp;
$('sR').addEventListener('input',e=>{x=+e.target.value;render();});
addEventListener('hashchange',()=>{const m=location.hash==='#skoky'?'jump':'wave';if(m!==mode)setMode(m);});
if(location.hash==='#skoky')mode='jump';
render();requestAnimationFrame(frame);
