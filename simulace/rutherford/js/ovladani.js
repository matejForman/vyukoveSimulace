'use strict';
const TX_KEYS=[0,1,2,3,4,5,6,7,8,9];
/* ---------- ovládání ---------- */
let hintOpen=false;
function ui(){
  const k=S.step,s=STEPS[k],t=TX.steps[k];
  $('steps').innerHTML=TX_KEYS.map(n=>`<button data-go="${n}" ${n===k?'aria-current="step"':''} ${n>S.max?'disabled':''} title="${TX.steps[n].name}">${S.done[n]&&n?'✓ ':''}${n>6?'★'+(n-6):n||TX.ui.intro}</button>`).join('');
  let todo='';
  if(CHECKS[k]){const ok=CHECKS[k]();
    const items=TX.todo[k].map((x,i)=>`<li class="${ok[i]===true||(ok[i]===null&&S.done[k])?'ok':''}">${typeof x==='function'?x(Object.keys(S.data).length):x}</li>`).join('');
    todo=`<div class="task${S.done[k]?' done':''}"><b>${S.done[k]?TX.ui.done:TX.ui.todo}</b><ol>${items}</ol>${ACT[k]?ACT[k]():''}${t.hint&&!S.done[k]?`<details${hintOpen?' open':''}><summary>${TX.ui.stuck}</summary>${t.hint}</details>`:''}</div>`;}
  $('intro').innerHTML=t.intro?t.intro()+todo:todo;
  $('ctl').innerHTML=s.ctl();$('ctl').hidden=!$('ctl').innerHTML;
  $('title').textContent=t.title;$('meta').textContent=t.meta;
  $('story').innerHTML=t.story()+(k&&k<9?nextBtn(k):'');$('fm').innerHTML=t.fm();
  cv.setAttribute('aria-label',t.title);
  const d=$('intro').querySelector('details');if(d)d.addEventListener('toggle',()=>hintOpen=d.open);
}
function go(k){if(k>S.max||!STEPS[k])return;hintOpen=false;S.step=k;meas=null;flashes=[];shots=[];fall=null;save();try{history.replaceState(null,'','#k'+k);}catch(e){}ui();}
function measure(hand){
  if(meas)return;flashes=[];
  meas={th:det,hand,end:T+(hand?20:1.6),you:0,real:0};ui();
}
function finish(){
  const m=meas;meas=null;
  if(m.hand){S.hand={you:m.you,real:m.real};}
  else S.data[m.th]=poisson(ruth(m.th));
  save();
  const k=Object.keys(S.data);
  if(S.hand&&k.length>=5&&k.includes('150')&&k.some(t=>+t<=30))setDone(2);
  ui();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.go){go(+d.go);if(b.classList.contains('next'))document.querySelector('.slide').scrollIntoView();}
  else if(b.id==='start'){S.done[0]=true;S.max=Math.max(S.max,1);go(1);}
  else if(d.guess){S.guess=+d.guess;save();ui();}
  else if(d.ans){S.ans=+d.ans;save();if(S.ans===1&&Object.keys(S.data).length)setDone(3);ui();}
  else if(d.scale){S.scale=+d.scale;save();ui();}
  else if(d.z){S.Z=+d.z;save();ui();}
  else if(b.id==='fire'){shots=[];for(let i=0;i<14;i++)shots.push({y:110+i*34,t:-Math.random(),dev:(Math.random()-0.5)*30});paused=false;S.fired=true;save();ui();setTimeout(()=>{if(S.step===1)setDone(1);},3000);}
  else if(b.id==='hand'){measure(true);paused=false;}
  else if(b.id==='auto'){measure(false);paused=false;}
  else if(b.id==='click'&&meas){meas.you++;}
  else if(b.id==='m5'){
    const R=S.Z===79?7:3.6,over=Math.max(0,R+1.9-rmin(headOn(S.Z,S.E),150));
    const ratio=Math.exp(-Math.pow(over/2.2,2))*(1+(Math.random()-0.5)*0.08);
    S.sizePts[S.Z][S.E]=ratio;save();if(ratio<0.7)setDone(5);}
  else if(b.id==='fall'){fall=T;paused=false;}
  else if(d.bq){S.bq=+d.bq;save();if(S.bq===1)setDone(7);ui();}
  else if(d.fix){const [i,j]=d.fix.split(':').map(Number);S.fix[i]=j;if(!fixedAll())S.on=false;save();ui();}
  else if(b.id==='run'){S.on=true;paused=false;save();if(S.n>=2)setDone(8);ui();}
  else if(b.id==='li'){S.li=true;paused=false;save();ui();}
  else if(d.mc){S.mc=+d.mc;save();if(S.mc===1&&S.li)setDone(9);ui();}
  else if(b.id==='unlock'){S.max=9;save();ui();}
  else if(b.id==='reset'){try{localStorage.removeItem(KEY);}catch(x){}Object.assign(S,{step:0,max:0,fired:false,done:{},data:{},hand:null,guess:null,lnR:Math.log10(ATOM),sizePts:{79:{},13:{}},Z:79,E:8,scale:null,ans:null},EXTRA());go(0);}
});
document.addEventListener('input',e=>{
  const t=e.target,v=+t.value;
  if(t.id==='det'){det=ANG[v];if(meas){meas=null;ui();return;}$('deto').textContent=det+'°';}
  else if(t.id==='lnr'){S.lnR=v;$('lnro').textContent=fmt(Rfm())+' fm';$('fm').innerHTML=TX.steps[4].fm();save();}
  else if(t.id==='aim'){aim=v;$('aimo').textContent=fmt(aim*D0)+' fm';}
  else if(t.id==='en'){S.E=v;$('eno').textContent=v+' MeV';$('fm').innerHTML=TX.steps[5].fm();save();}
});
document.addEventListener('input',e=>{
  const t=e.target,v=+t.value,out=(u)=>$(t.id+'o').textContent=v+u;
  if(t.id==='e7'){S.E7=v;out(' keV');$('fm').innerHTML=TX.steps[7].fm();save();}
  else if(t.id==='nst'){S.n=v;S.on=false;out('');$('fm').innerHTML=TX.steps[8].fm();save();}
  else if(t.id==='u9'){S.U9=v;out(' kV');if(S.li&&v>=100&&v<=150)S.low=true;save();}
});
document.addEventListener('change',e=>{if(['e7','nst','u9'].includes(e.target.id))ui();});
/* úkol 4 se vyhodnotí po puštění táhla */
document.addEventListener('change',e=>{if(e.target.id==='lnr'&&fits()&&!S.done[4])setDone(4);});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&meas&&meas.hand){e.preventDefault();if(!e.repeat)meas.you++;}});
let drag=false;
function pointer(e){
  if(S.step!==2||!drag||meas)return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*1040-360,y=(e.clientY-b.top)/b.height*660-350;
  const th=Math.abs(Math.atan2(y,x))/RAD;det=ANG.reduce((p,c)=>Math.abs(c-th)<Math.abs(p-th)?c:p);
  if($('det')){$('det').value=ANG.indexOf(det);$('deto').textContent=det+'°';}
}
cv.addEventListener('pointerdown',e=>{drag=true;pointer(e);if(S.step!==2)paused=!paused;});
cv.addEventListener('pointermove',pointer);
addEventListener('pointerup',()=>drag=false);

let last=performance.now();
function frame(now){
  const dt=Math.max(0,Math.min(0.05,(now-last)/1000));last=now;
  if(!paused){T+=dt;shots.forEach(s=>s.t+=dt);}
  if(meas){
    let n=ruth(meas.th)/60*dt,k=Math.min(25,poisson(n));
    if(!paused){for(let i=0;i<k;i++){const a=Math.random()*TAU,q=Math.sqrt(Math.random());flashes.push({x:q*Math.cos(a),y:q*Math.sin(a),t:T});}meas.real+=k;}
    if(T>=meas.end)finish();
  }
  if(S.step===9&&!paused){const n=Math.min(8,poisson(rate9()*dt));for(let i=0;i<n;i++){const a=Math.random()*TAU,q=Math.sqrt(Math.random());flashes.push({x:q*Math.cos(a),y:q*Math.sin(a),t:T});}}
  flashes=flashes.filter(f=>T-f.t<0.45);
  const w=cv.clientWidth||1040,dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(w*dpr),ph=Math.round(pw*660/1040);
  if(cv.width!==pw){cv.width=pw;cv.height=ph;}
  FS=Math.max(1,Math.min(1.6,640/w));
  ctx.setTransform(pw/1040,0,0,pw/1040,0,0);ctx.clearRect(0,0,1040,660);ctx.lineCap='round';ctx.lineJoin='round';
  STEPS[S.step].draw();
  if(paused)text(TX.cv.paused,1025,22,19,GRAY,'right');
  requestAnimationFrame(frame);
}
const h=+(location.hash.match(/^#k([0-9])$/)||[])[1];if(h&&h<=S.max)S.step=h;
ui();requestAnimationFrame(frame);
