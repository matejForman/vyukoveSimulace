/* 6 Pravítko: logaritmické pravítko se šoupátkem a běžcem */
'use strict';
let s=0,c=lg(2),anim=null,done=null;
const X0=80,L=880;
function ticks(segs){const out=[];segs.forEach(([a,b,st])=>{for(let i=0;i<Math.round((b-a)/st);i++)out.push(+(a+i*st).toFixed(3))});return out}
const TC=[...ticks([[1,2,.01],[2,4,.02],[4,10,.05]]),10];
const TA=ticks([[1,2,.02],[2,5,.05],[5,10,.1]]),TK=ticks([[1,3,.05],[3,6,.1],[6,10,.2]]);
const is=(v,st)=>Math.abs(v/st-Math.round(v/st))<1e-6;
/* jedna stupnice; y = hrana s ryskami, d = směr rysek */
function scale(x,name,y,d,off,narrow){const sh=off*L;
 text(x,name,45+sh,y+d*18,28,name==='CI'?RED:INK);
 const T=(px,len,w=1.3)=>{x.strokeStyle=INK;x.lineWidth=w;x.beginPath();x.moveTo(px+sh,y);x.lineTo(px+sh,y+d*len);x.stroke()};
 const N=(t,px,len,size=22,col=INK)=>text(x,t,px+sh,y+d*(len+11),size,col);
 if(name==='C'||name==='D'||name==='CI'){TC.forEach(v=>{const px=X0+L*(name==='CI'?1-lg(v):lg(v));const one=is(v,1),half=is(v,.5),ten=is(v,.1);T(px,one?20:half||(v<2&&ten)?15:ten?12:7,one?2:1.1);
   if(one)N(v===10?'10':v,px,17,26,name==='CI'?RED:INK);else if(v<2&&ten&&!narrow&&name!=='CI')N(Math.round((v-1)*10),px,13,16,GRAY)})}
 else if(name==='A'||name==='B'||name==='K'){const k=name==='K'?3:2,set=k===3?TK:TA;for(let dec=0;dec<k;dec++)set.forEach(v=>{const px=X0+L*(dec+lg(v))/k;const one=is(v,1);T(px,one?18:is(v,.5)?13:8,one?2:1);if((one&&(k===2||v===1)&&!(k===3&&dec&&narrow))||(v===5&&k===2)||(k===3&&(v===2||v===3||v===5)))N(v*10**dec,px,13,k===3?17:20)});
   const px=X0+L;T(px,18,2);N(10**k,px,13,20)}
 else{for(let i=0;i<=500;i++){const px=X0+L*i/500;T(px,i%50===0?18:i%10===0?13:6,1);if(i%50===0)N(fx(i/500,1),px,13,20)}}}
function readings(){const cs=c-s,onC=cs>=-1e-4&&cs<=1.0001;return{D:10**c,A:10**(2*c),K:10**(3*c),L:c,C:onC?10**cs:null,B:onC?10**(2*cs):null,CI:onC?10**(1-cs):null}}
function body(x,narrow){
 box(x,18,178,1004,440,'#fff');
 x.fillStyle='#eef2fb';x.fillRect(18+s*L,300,1004,196);box(x,18+s*L,300,1004,196);
 scale(x,'K',232,-1,0,narrow);scale(x,'A',298,-1,0,narrow);
 scale(x,'B',302,1,s,narrow);scale(x,'CI',400,1,s,narrow);scale(x,'C',494,-1,s,narrow);
 scale(x,'D',498,1,0,narrow);scale(x,'L',612,-1,0,narrow)}
function drawRule(){straight=true;try{drawRule_()}finally{straight=false}}
function drawRule_(){const x=ctxOf($('cRule'));body(x,x.narrow);
 const cx=X0+c*L;
 x.fillStyle='rgba(185,208,255,.18)';x.fillRect(cx-42,170,84,456);box(x,cx-42,170,84,456);line(x,cx,170,cx,626,RED,2,0);
 /* lupa */
 const z=1.55,lw=600,lx=clamp(cx-lw/2,20,1020-lw);
 x.save();x.beginPath();x.rect(lx,8,lw,150);x.clip();x.fillStyle=PAPER;x.fillRect(lx,8,lw,150);
 x.translate(lx+lw/2-cx*z,83-496*z);x.scale(z,z);x.fillStyle='#eef2fb';x.fillRect(18+s*L,456,1004,40);line(x,18+s*L,496,1022+s*L,496,INK,1,0);
 scale(x,'C',494,-1,s,false);scale(x,'D',498,1,0,false);x.restore();
 line(x,lx+lw/2,8,lx+lw/2,158,RED,2,0);box(x,lx,8,lw,150);if(lx>130)text(x,TX.rule.loupe,lx-10,24,22,GRAY,'right');else text(x,TX.rule.loupe,lx+lw+10,24,22,GRAY,'left');
 const r=readings(),v=q=>q===null?'–':nf(q);
 text(x,`D = ${v(r.D)}    C = ${v(r.C)}`,520,644,30,BLUE);
 $('fRule').innerHTML=(done?`<div>${done}</div>`:'')+`<div style="font-size:.72em">D ${v(r.D)} · C ${v(r.C)} · CI ${v(r.CI)}<br>A ${v(r.A)} · B ${v(r.B)} · K ${v(r.K)}<br>L ${fx(r.L,3)}</div>`;
 $('rs').value=s;$('rc').value=c}
function plan(){const op=$('op').value,a=+$('ra').value,b=+$('rb').value,max=op==='sqrt'?100:10;
 if(!(a>=1&&a<=max)||((op==='mul'||op==='div')&&!(b>=1&&b<=10)))return{err:TX.rule.err(max)};
 const A=`<span class="a">${nf(a)}</span>`,B=`<span class="b">${nf(b)}</span>`,R=v=>`<b class="r res">${nf(v)}</b>`;
 if(op==='mul'){const right=lg(a)+lg(b)>1+1e-9,s1=lg(a)-(right?1:0);return{steps:[[s1,lg(a),TX.rule.mul1(right,a)],[s1,s1+lg(b),TX.rule.mul2(right,b)]],done:`${A} · ${B} ≈ ${R(a*b)}`}}
 if(op==='div'){const s1=lg(a)-lg(b);return{steps:[[s1,lg(a),TX.rule.div1(a,b)],[s1,s1>=0?s1:s1+1,TX.rule.div2(s1>=0)]],done:`${A} : ${B} ≈ ${R(a/b)}`}}
 if(op==='sq')return{steps:[[0,lg(a),TX.rule.sq(a)]],done:`${A}² ≈ ${R(a*a)}`};
 return{steps:[[0,lg(a)/2,TX.rule.sqrt(a)]],done:`√${A} ≈ ${R(Math.sqrt(a))}`}}
$('show').onclick=()=>{const p=plan();done=null;if(p.err){$('rCap').textContent=p.err;return}anim={p,i:0,t:performance.now(),s,c};$('rCap').textContent='1. '+p.steps[0][2];loop()};
function tickRule(now){if(anim){const st=anim.p.steps[anim.i],t=still?9:(now-anim.t)/1000,q=ease(clamp(t/1.6,0,1));s=anim.s+(st[0]-anim.s)*q;c=anim.c+(st[1]-anim.c)*q;
  if(t>(still?0:3)){if(anim.i<anim.p.steps.length-1){anim.i++;anim.t=now;anim.s=s;anim.c=c;$('rCap').textContent=(anim.i+1)+'. '+anim.p.steps[anim.i][2]}else{done=anim.p.done;anim=null}}}
 drawRule();return!!anim}
function manual(){anim=null;done=null;drawRule()}
$('rs').oninput=e=>{s=+e.target.value;manual()};$('rc').oninput=e=>{c=+e.target.value;manual()};
$('op').onchange=()=>{$('lb').hidden=!['mul','div'].includes($('op').value);done=null;drawRule()};
let drag=null;const rule=$('rule');
rule.onpointerdown=e=>{const r=rule.getBoundingClientRect(),k=1040/r.width,px=(e.clientX-r.left)*k,py=(e.clientY-r.top)*k;const onSlide=py>300&&py<496&&Math.abs(px-(X0+c*L))>45;drag={slide:onSlide,k,x:e.clientX,s,c};rule.setPointerCapture(e.pointerId);if(!onSlide&&py>170){c=clamp((px-X0)/L,0,1);drag.c=c}manual()};
rule.onpointermove=e=>{if(!drag)return;const d=(e.clientX-drag.x)*drag.k/L;if(drag.slide)s=clamp(drag.s+d,-1,1);else c=clamp(drag.c+d,0,1);manual()};
rule.onpointerup=rule.onpointercancel=()=>drag=null;

