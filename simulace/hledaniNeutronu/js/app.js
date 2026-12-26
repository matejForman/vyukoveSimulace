'use strict';
/* Hledání neutronu: Chadwick 1932. Všechny texty jsou v texty-cs.js / texty-en.js. */
const $=id=>document.getElementById(id);
const fmt=(x,d=0)=>x.toLocaleString(TX.LOCALE,{minimumFractionDigits:d,maximumFractionDigits:d});
document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=TX[e.dataset.i];});
document.title=TX.h1;
const {INK,PAPER,BLUE,RED,GREEN,GRAY,YEL,SOFT,ORANGE,TAU}=NK;

/* ---------- fyzika ---------- */
const MP=1.0078, MNIT=14.003, MN_TRUE=1.0087, EN_TRUE=5.7, U=931.494;   /* u, u, u, MeV */
const recoil=(m,M)=>4*m*M/((m+M)*(m+M));                                    /* podíl energie při čelní srážce */
const eIn=(ER,m,M)=>ER/recoil(m,M);                                         /* potřebná energie dopadajícího záření */
const ePhoton=(ER,M)=>{const Mc=M*U;return(ER+Math.sqrt(ER*ER+2*ER*Mc))/2;};/* foton: ER = 2E²/(Mc²+2E) */
/* „skutečná“ maxima, z nichž se měří; 2 % šumu, pevný pro tuto stránku */
const MHE=4.0026;
const EMAX={H:EN_TRUE*recoil(MN_TRUE,MP)*1.012, N:EN_TRUE*recoil(MN_TRUE,MNIT)*0.985, He:EN_TRUE*recoil(MN_TRUE,MHE)*0.995};

/* ---------- stav ---------- */
let target='H', Et=0, lm=0.5, rec={H:null,N:null}, quiz=null, T=0;
const rad=[], rcl=[], hits=[];
let ph=null, shown=false, bad=false, unc=false, since=0, recHe=null;   /* ph: verdikt o fotonu, shown: předpověď pro dusík ukázána */
const KEY='neutron-v1';
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){rec=o.rec||rec;quiz=o.quiz??null;ph=o.ph??null;shown=ph!=null;recHe=o.he??null;}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({rec,quiz,ph,he:recHe}));}catch(e){}};
const mHyp=()=>Math.pow(10,lm);
const near=(a,b)=>a!=null&&Math.abs(a-b)<0.08*b;
const recOK=k=>near(rec[k],EMAX[k]);
const both=()=>rec.H!=null&&rec.N!=null;
const eH=m=>eIn(rec.H,m,MP), eN=m=>eIn(rec.N,m,MNIT);
const agree=()=>both()&&Math.abs(eH(mHyp())/eN(mHyp())-1)<0.08;

/* ---------- úkoly ---------- */
const OKS=()=>[recOK('H'),recOK('N'),both()&&ph==='no',both()&&agree(),quiz===2];
function renderTask(){
  const ok=OKS(),all=ok.every(Boolean);
  $('task').className='task'+(all?' done':'');
  $('task').innerHTML=`<b class="t">${all?TX.taskDone:TX.taskTitle}</b><ol>${TX.tasks.map((t,i)=>`<li class="${ok[i]?'ok':''}">${t}</li>`).join('')}</ol>`+
    (bad?`<p>${TX.recBad}</p>`:'')+photonTest()+
    `<div class="choices">${TX.quiz.map((q,i)=>`<button data-q="${i}" aria-pressed="${quiz===i}">${q}</button>`).join('')}</div>`+(quiz!==null?`<p>${TX.quizFb[quiz]}</p>`:'')+(all?TX.story+TX.hist:'');
}
/* zkouška fotonové hypotézy: předpověď pro dusík z energie fotonu určené na vodíku */
function photonTest(){
  if(!both())return'';
  const Eg=ePhoton(rec.H,MP),pred=2*Eg*Eg/(MNIT*U+2*Eg);
  let h=`<div class="test"><p>${TX.test.q(fmt(Eg,0))}</p>`;
  if(!shown)return h+`<button data-act="show">${TX.test.show}</button></div>`;
  h+=`<p>${TX.test.res(fmt(pred,2),fmt(rec.N,2),fmt(rec.N/pred,1))}</p><p>${TX.test.ask}</p><div class="choices"><button data-ph="yes" aria-pressed="${ph==='yes'}">${TX.test.yes}</button><button data-ph="no" aria-pressed="${ph==='no'}">${TX.test.no}</button></div>`;
  return h+(ph?`<p>${ph==='no'?TX.test.fbNo:TX.test.fbYes}</p>`:'')+'</div>';
}
function renderFm(){
  const m=mHyp(),f=k=>rec[k]!=null?fmt(rec[k],1):'–';
  const row=(k,M,nm)=>rec[k]==null?`<div class="fm-row sub"><span>${nm}: –</span></div>`:`<div class="fm-row sub"><span>${nm}:</span><span>${fmt(rec[k],2)}·(${fmt(m,2)}+${fmt(M,2)})² / (4·${fmt(m,2)}·${fmt(M,2)}) =</span><b class="res" style="font-weight:400">${fmt(eIn(rec[k],m,M),1)} MeV</b></div>`;
  $('fm').innerHTML=TX.fm({rows:row('H',MP,TX.tH)+row('N',MNIT,TX.tN),
    ph:ph==='no'&&both()?TX.fmPhoton(fmt(ePhoton(rec.H,MP),0),fmt(ePhoton(rec.N,MNIT),0)):TX.fmNoPhoton});
}
function render(){
  document.querySelectorAll('#tgSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===target));
  renderHe();
  $('oE').textContent=fmt(Et,2)+' MeV';$('oM').textContent=fmt(mHyp(),2)+' u';
  $('meta').textContent=TX.meta;$('hint').textContent=TX.hint;
  $('cap').innerHTML=TX.cap;
  $('legend').innerHTML=TX.leg.map(([c,t,r])=>`<li><span class="sw" style="background:${c};${r?'border-radius:50%':''}"></span><span>${t}</span></li>`).join('');
  renderTask();renderFm();
}

/* ---------- kreslení ---------- */
const st=NK.stage($('stage'),$('cv'));
function lines(c,s,x,y,size,col,align,lh){String(s).split('\n').forEach((l,i)=>NK.txt(c,l,x,y+i*(lh||size*1.2),size,col,align));}
const GX0=140,GW=480,GY0=330,GH=215,XM=m=>GX0+90+(Math.log10(m)+0.5)/2*(GW-90),YE=e=>GY0+GH-(Math.log10(Math.max(e,1))/2)*GH;
function drawApparatus(c){
  const y=150;
  /* polonium a berylium */
  NK.ring(c,70,y,24,'#d8dbe3',2,2.4);NK.txt(c,'Po',70,y,22);
  NK.ring(c,200,y,24,'#c8e6c9',3,2.4);NK.txt(c,'Be',200,y,22);
  NK.arrow(c,98,y,172,y,RED,3,0);NK.txt(c,'α',135,y-20,26,RED);
  /* neznámé záření */
  c.setLineDash([8,8]);c.strokeStyle=GRAY;c.lineWidth=2.4;c.beginPath();c.moveTo(228,y);c.lineTo(470,y);c.stroke();c.setLineDash([]);
  NK.txt(c,TX.cv.unknown,350,y-30,26,SOFT);
  /* cíl */
  if(target==='H'){NK.wrect(c,470,y-45,540,y+45,'#fff3c4',4);NK.txt(c,'H',505,y,28);lines(c,TX.cv.paraffin,505,y+68,20,INK,'center',22);}
  else if(target==='He'){NK.wrect(c,470,y-45,540,y+45,'#e6f6e8',5);NK.txt(c,'He',505,y,28);lines(c,TX.cv.helium,505,y+68,20,INK,'center',22);}
  else{NK.wrect(c,470,y-45,540,y+45,'#e1ecfb',5);NK.txt(c,'N',505,y,28);lines(c,TX.cv.nitrogen,505,y+68,20,INK,'center',22);}
  /* fólie */
  const fw=Math.min(40,3+Et*4.5);c.fillStyle='#b8bcc6';c.fillRect(690,y-40,fw,80);NK.wrect(c,690,y-40,690+fw,y+40,null,6,1.8);
  lines(c,TX.cv.foil(fmt(Et,1)),700,y+70,20,INK,'center',22);
  /* detektor */
  NK.wrect(c,800,y-30,880,y+30,'#eef2fb',7);NK.txt(c,TX.cv.counter,840,y-50,20,INK);
  const n10=hits.filter(h=>T-h<10).length;
  NK.txt(c,String(n10),840,y,34,RED);NK.txt(c,TX.cv.per10,840,y+52,20,SOFT);NK.txt(c,TX.cv.since(fmt(Math.min(10,T-since),0)),840,y+76,17,SOFT);
  /* částice */
  rad.forEach(p=>{c.fillStyle='#9aa0ad';c.beginPath();c.arc(p.x,y,5,0,TAU);c.fill();});
  rcl.forEach(p=>{c.globalAlpha=p.fade!=null?Math.max(0,1-p.fade/0.6):1;c.fillStyle=target==='H'?RED:target==='He'?GREEN:BLUE;c.beginPath();c.arc(p.x,y+p.dy,6,0,TAU);c.fill();});c.globalAlpha=1;
  /* energie zastavená fólií */
}
function drawGraph(c){
  const X0=GX0,Y0=GY0;
  c.strokeStyle=INK;c.lineWidth=2.4;NK.wl(c,X0,Y0,X0,Y0+GH,1);NK.wl(c,X0,Y0+GH,X0+GW,Y0+GH,2);
  [1,10,100].forEach(e=>{NK.txt(c,String(e),X0-14,YE(e),20,GRAY,'right');if(e>1){c.strokeStyle='#e3e5ea';c.lineWidth=1;c.beginPath();c.moveTo(X0,YE(e));c.lineTo(X0+GW,YE(e));c.stroke();}});
  [0.3,1,3,10,30].forEach(m=>{NK.txt(c,String(m).replace('.',TX.LOCALE==='cs-CZ'?',':'.'),XM(m),Y0+GH+20,20,GRAY);});
  NK.txt(c,TX.cv.yAxis,X0-100,Y0-48,21,GRAY,'left');NK.txt(c,TX.cv.xAxis,X0+GW/2+45,Y0+GH+44,21,GRAY);
  /* foton: sloupec vlevo */
  c.fillStyle='#f1f2f5';c.fillRect(X0+6,Y0,70,GH);NK.txt(c,TX.cv.photon,X0+41,Y0+GH+20,20,INK);
  if(!both()){NK.txt(c,TX.cv.needData,X0+GW/2+45,Y0+GH/2,24,GRAY);return;}
  const eh=ePhoton(rec.H,MP),en=ePhoton(rec.N,MNIT);
  if(ph==='no'){NK.ring(c,X0+41,YE(eh),7,RED,1,2);NK.ring(c,X0+41,YE(en),7,BLUE,2,2);
  NK.txt(c,fmt(eh,0),X0+41,YE(eh)-18,20,RED);NK.txt(c,fmt(en,0),X0+41,YE(en)-18,20,BLUE);}
  if(unc)[[eH,RED],[eN,BLUE]].forEach(([f,col])=>{c.beginPath();for(let i=0;i<=200;i++){const j=i<=100?i:200-i,m=Math.pow(10,-0.5+j*0.02),y=YE(f(m)*(i<=100?1.1:0.9));i?c.lineTo(XM(m),y):c.moveTo(XM(m),y);}c.closePath();c.globalAlpha=.16;c.fillStyle=col;c.fill();c.globalAlpha=1;});
  [[eH,RED],[eN,BLUE]].forEach(([f,col],k)=>{c.beginPath();for(let i=0;i<=100;i++){const m=Math.pow(10,-0.5+i*0.02),x=XM(m),y=YE(f(m));i?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle=col;c.lineWidth=3.2;c.stroke();});
  const m=mHyp(),x=XM(m);c.setLineDash([6,7]);c.strokeStyle=INK;c.lineWidth=1.8;c.beginPath();c.moveTo(x,Y0);c.lineTo(x,Y0+GH);c.stroke();c.setLineDash([]);
  NK.ring(c,x,YE(eH(m)),7,RED,3,1.6,PAPER);NK.ring(c,x,YE(eN(m)),7,BLUE,4,1.6,PAPER);
  NK.txt(c,'m = '+fmt(m,2)+' u',x,Y0-14,22,INK);
  if(agree())NK.txt(c,TX.cv.agree,X0+GW-10,Y0+26,26,GREEN,'right');
}
function drawInfo(c){
  const x=690;
  NK.txt(c,TX.cv.measured,x,372,24,INK,'left');
  ['H','N'].forEach((k,i)=>NK.txt(c,(k==='H'?TX.tH:TX.tN)+': '+(rec[k]==null?TX.cv.none:fmt(rec[k],2)+' MeV'),x,408+i*32,22,rec[k]==null?GRAY:(recOK(k)?GREEN:RED),'left'));
  if(both()&&ph==='no'){
    NK.txt(c,TX.cv.photonHead,x,500,24,INK,'left');
    lines(c,TX.cv.photonRes(fmt(ePhoton(rec.H,MP),0),fmt(ePhoton(rec.N,MNIT),0)),x,534,21,RED,'left',27);
  }
}
let last=performance.now(),acc=0;
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000);last=now;T+=dt;acc+=dt;
  while(acc>0.28){acc-=0.28;rad.push({x:228});}   /* ~3,5 částic za sekundu */
  rad.forEach(p=>p.x+=dt*240);
  for(let i=rad.length-1;i>=0;i--)if(rad[i].x>=470){rad.splice(i,1);
    const E=Math.random()*EMAX[target];rcl.push({x:540,dy:(Math.random()-0.5)*20,E,fade:null,vx:260});}
  rcl.forEach(p=>{if(p.fade!=null){p.fade+=dt;return;}p.x+=dt*p.vx;
    const fw=Math.min(40,3+Et*4.5);
    if(p.x>=690&&!p.pass){if(p.E>Et)p.pass=true;else{p.fade=0;p.x=690;}}
    if(p.x>=800&&!p.done){p.done=true;hits.push(T);p.fade=0;}});
  for(let i=rcl.length-1;i>=0;i--)if(rcl[i].fade!=null&&rcl[i].fade>0.6)rcl.splice(i,1);
  if(Math.random()<dt*0.15)hits.push(T);              /* pozadí */
  while(hits.length&&T-hits[0]>10)hits.shift();
  const c=st.begin();drawApparatus(c);drawGraph(c);drawInfo(c);
  requestAnimationFrame(frame);
}

/* ---------- ovládání ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.t){target=b.dataset.t;rcl.length=0;rad.length=0;hits.length=0;since=T;bad=false;render();}
  else if(b.id==='rec'){if(near(Et,EMAX[target])){bad=false;if(target==='He')recHe=Et;else rec[target]=Et;save();}else bad=true;render();}
  else if(b.dataset.act==='show'){shown=true;render();}
  else if(b.dataset.ph){ph=b.dataset.ph;save();render();}
  else if(b.dataset.q){quiz=+b.dataset.q;save();render();}
  else if(b.id==='reset'){rec={H:null,N:null};quiz=null;ph=null;shown=false;bad=false;recHe=null;Et=0;$('sE').value=0;try{localStorage.removeItem(KEY);}catch(x){}render();}
});
$('sE').addEventListener('input',e=>{Et=+e.target.value;hits.length=0;rcl.length=0;since=T;$('oE').textContent=fmt(Et,2)+' MeV';});
$('sM').addEventListener('input',e=>{lm=+e.target.value;render();});
$('unc').addEventListener('change',e=>{unc=e.target.checked;$('uncNote').hidden=!unc;});

/* ---------- třetí, nezávislé měření: helium ---------- */
function renderHe(){
  const ready=both()&&agree();
  let h=`<p>${TX.he.intro}</p>`;
  if(!ready)h+=`<p>${TX.he.wait}</p>`;
  else{const m=mHyp(),pred=eH(m)*recoil(m,MHE);
    h+=`<p>${TX.he.pred(fmt(pred,2))}</p>`+(recHe==null?`<p>${TX.he.todo}</p>`:`<p><mark>${TX.he.res(fmt(recHe,2),fmt(Math.abs(recHe/pred-1)*100,0))}</mark></p>`);}
  $('heBox').innerHTML=h;
}

/* ---------- kulečník: kolik energie se předá ---------- */
let ratio=14;
function drawBil(){
  const f=recoil(1,ratio);$('bR').value=ratio;$('bRo').textContent=fmt(ratio,0);
  $('bBar').style.width=(100*f)+'%';$('bOut').textContent=TX.bil.res(fmt(100*f,1),fmt(100*(1-f),1));
}
$('bR').addEventListener('input',e=>{ratio=+e.target.value;drawBil();});
$('bil').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){ratio=+b.dataset.r;drawBil();}});
$('heTitle').textContent=TX.he.title;$('bTitle').textContent=TX.bil.title;$('bText').textContent=TX.bil.text;$('bLab').textContent=TX.bil.ratio;$('uncLab').textContent=TX.unc;$('uncNote').textContent=TX.uncNote;
$('bBtns').innerHTML=TX.bil.targets.map(([n,r])=>`<button type="button" data-r="${r}">${n}</button>`).join('');$('src').innerHTML=TX.sources;drawBil();
render();requestAnimationFrame(frame);
