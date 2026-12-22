'use strict';
/* Spor s Vídní: slepý test počítání záblesků. Všechny texty jsou v texty-cs.js / texty-en.js. */
const $=id=>document.getElementById(id);
const fmt=(x,d=0)=>x.toLocaleString(TX.LOCALE,{minimumFractionDigits:d,maximumFractionDigits:d});
document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=TX[e.dataset.i];});
document.title=TX.h1;
const {INK,PAPER,BLUE,RED,GREEN,GRAY,YEL,SOFT,TAU}=NK;

/* ---------- model ---------- */
const NT=8, NN=24, DUR=20, TH0=0.42, SHIFT=0.25, EXPECT=20;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const gauss=r=>Math.sqrt(-2*Math.log(r()||1e-9))*Math.cos(TAU*r());
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x));};
const tail=(th,mu,sd)=>0.5*(1-erf((th-mu)/(sd*Math.SQRT2)));
const expected=th=>NT*tail(th,.55,.15)+NN*tail(th,.28,.12);
const makeEvents=r=>{const L=[];for(let i=0;i<NT;i++)L.push({real:true,b:clamp(.55+.15*gauss(r),.05,1)});for(let i=0;i<NN;i++)L.push({real:false,b:clamp(.28+.12*gauss(r),.03,1)});return L;};

/* ---------- stav ---------- */
let mode='solo', cond='blind', beta=0.6, nObs=30, seed=1, T=0, trial=null, results=[], visitedZero=false, quiz=null;
const KEY='viden-v1';
function runGroup(){
  const r=rng(seed*7919+13),ev=makeEvents(r),cnt=th=>ev.reduce((s,e)=>s+(e.b>th?1:0),0),blind=[],told=[];
  for(let i=0;i<nObs;i++){const p=0.05*gauss(r);blind.push(cnt(TH0+p));told.push(cnt(TH0-beta*SHIFT+p));}
  return {blind,told,auto:cnt(TH0)};
}
let G=runGroup();
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;

function startTrial(){
  const r=rng((Math.random()*1e9)|0),ev=makeEvents(r);
  ev.forEach(e=>{const a=r()*TAU,q=Math.sqrt(r())*0.9;e.t=0.6+r()*(DUR-1.4);e.x=q*Math.cos(a);e.y=q*Math.sin(a);e.counted=false;});
  trial={cond,ev,el:0,count:0,real:0,noise:0,none:0,running:true};
  render();
}
function countClick(){
  if(!trial||!trial.running)return;
  const c=trial.ev.filter(e=>!e.counted&&e.t<=trial.el&&trial.el-e.t<0.9).sort((a,b)=>b.t-a.t)[0];
  trial.count++;
  if(c){c.counted=true;c.real?trial.real++:trial.noise++;}else trial.none++;
}
function endTrial(){
  trial.running=false;
  results.push({cond:trial.cond,count:trial.count,real:trial.real,noise:trial.noise,none:trial.none});
  try{localStorage.setItem(KEY,JSON.stringify({results,quiz}));}catch(e){}
  render();
}
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){results=o.results||[];quiz=o.quiz??null;}}catch(e){}

/* ---------- úkoly a texty ---------- */
const OK=()=>[results.some(r=>r.cond==='blind'),results.some(r=>r.cond==='told'),mode==='group',visitedZero,quiz===0];
function renderTask(){
  const ok=OK(),all=ok.every(Boolean);
  $('task').className='task'+(all?' done':'');
  $('task').innerHTML=`<b class="t">${all?TX.taskDone:TX.taskTitle}</b><ol>${TX.tasks.map((t,i)=>`<li class="${ok[i]?'ok':''}">${t}</li>`).join('')}</ol>`+
   `<div class="choices">${TX.quiz.map((q,i)=>`<button data-q="${i}" aria-pressed="${quiz===i}">${q}</button>`).join('')}</div>`+
   (quiz!==null?`<p>${TX.quizFb[quiz]}</p>`:'')+(all?TX.story:'');
}
function renderFm(){
  const tb=TH0,tt=TH0-beta*SHIFT;
  $('fm').innerHTML=TX.fm({tb:fmt(tb,2),tt:fmt(tt,2),eb:fmt(expected(tb),1),et:fmt(expected(tt),1),
    pb:fmt(tail(tb,.55,.15),2),sb:fmt(tail(tb,.28,.12),2),pt:fmt(tail(tt,.55,.15),2),st:fmt(tail(tt,.28,.12),2),NT,NN,beta:fmt(beta,2)});
}
function render(){
  document.querySelectorAll('[data-m]').forEach(e=>{e.hidden=e.dataset.m!==mode;});
  document.querySelectorAll('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  $('hint').textContent=mode==='solo'?TX.hintSolo:'';
  $('meta').textContent=mode==='solo'?TX.metaSolo:TX.metaGroup(nObs);
  $('oN').textContent=nObs;$('oB').textContent=fmt(beta,2);
  $('cap').innerHTML=mode==='solo'?TX.capSolo:TX.capGroup;
  $('legend').innerHTML=(mode==='solo'?TX.legSolo:TX.legGroup).map(([c,t,r])=>`<li><span class="sw" style="background:${c};${r?'border-radius:50%':''}"></span><span>${t}</span></li>`).join('');
  $('go').disabled=!!(trial&&trial.running);
  renderTask();renderFm();
}

/* ---------- kreslení ---------- */
const st=NK.stage($('stage'),$('cv'));
function lines(c,s,x,y,size,col,align,lh){String(s).split('\n').forEach((l,i)=>NK.txt(c,l,x,y+i*(lh||size*1.2),size,col,align));}
function drawSolo(c){
  const cx=300,cy=340,R=250;
  NK.ring(c,cx,cy,R,'#14161c',3,3);
  if(trial){
    trial.ev.forEach(e=>{const age=trial.el-e.t;if(age<0||age>0.45)return;
      c.globalAlpha=clamp(e.b*1.25,0.12,1)*(1-age/0.45);c.fillStyle='#d9ffb0';c.beginPath();c.arc(cx+e.x*(R-12),cy+e.y*(R-12),6.5,0,TAU);c.fill();});
    c.globalAlpha=1;
  }
  NK.txt(c,TX.cv.eye,cx,60,24,INK);
  if(!trial)NK.txt(c,TX.cv.start,cx,cy,26,'#9aa4b5');
  /* pravý panel */
  const x0=600;
  const told=(trial?trial.cond:cond)==='told';
  NK.wrect(c,x0,50,1020,150,told?'#fff3c4':'#eef2fb',4);
  lines(c,told?TX.cv.told(EXPECT):TX.cv.blindMsg,x0+210,86,24,INK,'center',28);
  if(trial){
    const f=trial.el/DUR;NK.wrect(c,x0,176,1020,194,'#fff',5,2);c.fillStyle=BLUE;c.fillRect(x0+2,178,(420-4)*clamp(f,0,1),14);
    NK.txt(c,TX.cv.count(trial.count),x0+210,236,34,INK);
    if(!trial.running){lines(c,TX.cv.truth(NT,trial.noise,trial.real,trial.none),x0+210,282,22,RED,'center',26);}
  }
  NK.txt(c,TX.cv.tableHead,x0,375,24,INK,'left');
  results.slice(-6).forEach((r,i)=>{const y=410+i*34;
    NK.txt(c,(r.cond==='told'?TX.cv.condT:TX.cv.condB),x0,y,20,r.cond==='told'?RED:BLUE,'left');
    NK.txt(c,TX.cv.row(r.count,r.real,r.noise,r.none),x0+215,y,20,INK,'left');});
  if(!results.length)NK.txt(c,TX.cv.noTrials,x0,420,20,GRAY,'left');
}
function drawGroup(c){
  const x0=130,y0=90,w=860,h=470,vmax=Math.max(40,Math.ceil((Math.max(...G.told,...G.blind)+3)/10)*10),Y=v=>y0+h-v/vmax*h;
  c.strokeStyle=INK;c.lineWidth=2.4;NK.wl(c,x0,y0,x0,y0+h,1);NK.wl(c,x0,y0+h,x0+w,y0+h,2);
  for(let v=0;v<=vmax;v+=10){NK.txt(c,fmt(v),x0-14,Y(v),20,GRAY,'right');if(v){c.strokeStyle='#e3e5ea';c.lineWidth=1;c.beginPath();c.moveTo(x0,Y(v));c.lineTo(x0+w,Y(v));c.stroke();}}
  NK.txt(c,TX.cv.yAxis,x0,60,22,GRAY,'left');
  c.setLineDash([9,8]);c.strokeStyle=GREEN;c.lineWidth=3;c.beginPath();c.moveTo(x0,Y(NT));c.lineTo(x0+w,Y(NT));c.stroke();
  c.strokeStyle=GRAY;c.beginPath();c.moveTo(x0,Y(EXPECT));c.lineTo(x0+w,Y(EXPECT));c.stroke();c.setLineDash([]);
  NK.txt(c,TX.cv.trueLine(NT),x0+w-4,Y(NT)-18,22,GREEN,'right');NK.txt(c,TX.cv.expLine(EXPECT),x0+w-4,Y(EXPECT)-16,22,SOFT,'right');
  const cols=[[TX.cv.colT,G.told,RED],[TX.cv.colB,G.blind,BLUE]],cw=w/3;
  cols.forEach(([lab,arr,col],k)=>{const cx=x0+cw*(k+0.5)-10;
    arr.forEach((v,i)=>{const jx=((i*37)%19-9)*(cw/60);c.globalAlpha=.8;NK.ring(c,cx+jx,Y(v+((i*7)%5-2)*0.0),7,col,i+k*50,1.6,PAPER);});c.globalAlpha=1;
    const m=mean(arr);c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(cx-80,Y(m));c.lineTo(cx+80,Y(m));c.stroke();
    NK.txt(c,TX.cv.mean(fmt(m,1)),cx+84,Y(m),24,INK,'left');
    lines(c,lab,cx,y0+h+38,22,INK,'center',24);});
  const ax=x0+cw*2.5-10;c.fillStyle=GRAY;c.save();c.translate(ax,Y(G.auto));c.rotate(Math.PI/4);c.fillRect(-9,-9,18,18);c.restore();
  NK.txt(c,TX.cv.autoV(G.auto),ax+24,Y(G.auto)+6,24,INK,'left');lines(c,TX.cv.colA,ax,y0+h+38,22,INK,'center',24);
}
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(trial&&trial.running){trial.el+=dt;if(trial.el>=DUR)endTrial();}
  const c=st.begin();
  if(mode==='solo')drawSolo(c);else drawGroup(c);
  requestAnimationFrame(frame);
}

/* ---------- ovládání ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(b&&!b.disabled){
    if(b.dataset.mode){mode=b.dataset.mode;render();}
    else if(b.id==='go'){cond=$('cond').value;startTrial();}
    else if(b.id==='again'){seed++;G=runGroup();render();}
    else if(b.dataset.q){quiz=+b.dataset.q;try{localStorage.setItem(KEY,JSON.stringify({results,quiz}));}catch(x){}render();}
    else if(b.id==='reset'){results=[];quiz=null;visitedZero=false;trial=null;try{localStorage.removeItem(KEY);}catch(x){}render();}
  }
});
$('stage').addEventListener('pointerdown',()=>{if(mode==='solo')countClick();});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&mode==='solo'&&trial&&trial.running){e.preventDefault();if(!e.repeat)countClick();}});
$('cond').addEventListener('change',()=>{cond=$('cond').value;});
$('sN').addEventListener('input',e=>{nObs=+e.target.value;G=runGroup();render();});
$('sB').addEventListener('input',e=>{beta=+e.target.value;if(beta<0.05)visitedZero=true;G=runGroup();render();});
render();requestAnimationFrame(frame);
