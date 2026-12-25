/* 1 Úvod: počítadlo (soroban), návod krok za krokem a interaktivní počítadlo */
'use strict';
let abv=0,abTimer=0;const RODS=7;
const digits=()=>String(abv).padStart(RODS,'0').split('').map(Number);
function abMk(o){const g=Object.assign({T:24,travel:Math.round(o.ry*1.1)},o);g.p=2*g.ry+4;g.bt=g.y0+10+2*g.ry+g.travel;g.y1=g.bt+g.T+4+4*g.p+g.travel+10;
 g.rx=i=>g.x0+(g.x1-g.x0)*(i+.5)/g.n;
 g.by=(d,k)=>k===0?(d>=5?g.bt-4-g.ry:g.y0+6+g.ry):((d%5)>=k?g.bt+g.T+4+g.ry+(k-1)*g.p:g.y1-6-g.ry-(4-k)*g.p);
 return {g,pos:null}}
function rrect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.lineTo(a+w-r,b);x.quadraticCurveTo(a+w,b,a+w,b+r);x.lineTo(a+w,b+h-r);x.quadraticCurveTo(a+w,b+h,a+w-r,b+h);x.lineTo(a+r,b+h);x.quadraticCurveTo(a,b+h,a,b+h-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b)}
function beadPath(x,px,py,rx,ry){x.beginPath();x.ellipse(px,py,rx*.86,ry,0,0,6.2832);x.closePath()}
/* A = {g,pos}, D = číslice drátků, o = {v,names,namesTop,hl,tags,arrow} */
function abDraw(x,A,D,o){const g=A.g,n=g.n,ry=g.ry,sp=(g.x1-g.x0)/n,rx=Math.min(.3*sp,ry*1.45);let more=false;
 if(!A.pos||A.pos.length!==n)A.pos=D.map((d,i)=>[0,1,2,3,4].map(k=>g.by(d,k)));
 rrect(x,g.x0,g.y0,g.x1-g.x0,g.y1-g.y0,12);x.fillStyle='#fff';x.fill();
 (o.hl||[]).forEach(i=>{x.fillStyle='rgba(255,227,110,.6)';x.fillRect(g.rx(i)-sp/2+8,g.y0+4,sp-16,g.y1-g.y0-8)});
 x.lineCap='butt';x.strokeStyle=GRAY;x.lineWidth=3;for(let i=0;i<n;i++){x.beginPath();x.moveTo(g.rx(i),g.y0+3);x.lineTo(g.rx(i),g.y1-3);x.stroke()}x.lineCap='round';
 rrect(x,g.x0,g.bt,g.x1-g.x0,g.T,4);x.fillStyle='#eef2fb';x.fill();x.strokeStyle=INK;x.lineWidth=2.2;x.stroke();
 for(let i=n-1;i>=0;i-=3){x.beginPath();x.arc(g.rx(i),g.bt+g.T/2,3.4,0,7);x.fillStyle=INK;x.fill()}
 rrect(x,g.x0,g.y0,g.x1-g.x0,g.y1-g.y0,12);x.strokeStyle=INK;x.lineWidth=2.8;x.stroke();
 for(let i=0;i<n;i++){const px=g.rx(i);for(let k=0;k<5;k++){const on=k===0?D[i]>=5:(D[i]%5)>=k,t=g.by(D[i],k);let c=A.pos[i][k];
   if(still||Math.abs(t-c)<.6)c=t;else{c+=(t-c)*.3;more=true}A.pos[i][k]=c;
   beadPath(x,px,c,rx,ry);x.fillStyle=on?'#b9d0ff':'#f1f2f5';x.fill();x.strokeStyle=on?INK:'#a4abb8';x.lineWidth=on?2.1:1.6;x.stroke();
   if(on){x.beginPath();x.ellipse(px-rx*.3,c-ry*.4,rx*.24,ry*.16,-.15,0,7);x.fillStyle='rgba(255,255,255,.75)';x.fill()}}
  text(x,D[i],px,g.y1+ry*2.1,ry*2.3,o.v>=10**(n-1-i)?BLUE:GRAY);
  if(o.names)text(x,o.names[i],px,o.namesTop?g.y0-ry*1.5:g.y1+ry*4.1,Math.max(22,ry*1.55),(o.hl||[]).includes(i)?INK:GRAY)}
 (o.tags||[]).forEach(t=>text(x,t.t,g.rx(t.i),g.y0-24,36,RED));
 if(o.arrow)arc(x,g.rx(o.arrow.from),g.rx(o.arrow.to),g.y0-58,34,RED,1,o.arrow.label);
 return more}
const AB=abMk({n:7,x0:100,x1:940,y0:60,ry:15,T:18});
const NAMES=['10⁶','10⁵','10⁴','1000','100','10','1'];
function drawAbc(){const x=ctxOf($('cAbc')),more=abDraw(x,AB,digits(),{v:abv,names:NAMES,namesTop:true});
 $('fAbc').innerHTML=TX.abc.on+`<b class="r res">${abv.toLocaleString(TX.LOCALE)}</b>`;return more}
const abGo=()=>{if(drawAbc())loop()};
function abStop(){clearTimeout(abTimer);abTimer=0}
$('cAbc').onclick=e=>{abStop();const r=e.target.getBoundingClientRect(),g=AB.g,px=(e.clientX-r.left)/r.width*1040,py=(e.clientY-r.top)/r.height*370,i=Math.floor((px-g.x0)/((g.x1-g.x0)/g.n));if(i<0||i>=g.n)return;
 const D=digits(),d=D[i];let best=0,m=1e9;for(let k=0;k<5;k++){const q=Math.abs(g.by(d,k)-py);if(q<m){m=q;best=k}}if(m>g.ry+16)return;
 let low=d%5,high=d>=5?5:0;if(best===0)high=5-high;else low=low>=best?best-1:best;D[i]=high+low;abv=+D.join('');$('aCap').textContent=TX.abc.digit(D[i]);abGo()};
function abSteps(list,end){abStop();let n=0;const next=()=>{const st=list[n];abv+=st[0];n++;abGo();$('aCap').textContent=TX.stepOf(n,list.length)+': '+st[1]+(n===list.length?' '+end():'');if(n<list.length)abTimer=setTimeout(next,still?0:1100)};next()}
const whole=(id,min,max)=>{const v=+$(id).value;return Number.isInteger(v)&&v>=min&&v<=max?v:null};
$('aAdd').onclick=()=>{const a=whole('aa',0,9999);if(a===null||abv+a>9999999){$('aCap').textContent=TX.abc.errAdd;return}abSteps([[a,TX.abc.added(a)]],()=>'')};
$('aSub').onclick=()=>{const a=whole('aa',0,9999);if(a===null||a>abv){$('aCap').textContent=TX.abc.errSub(abv,Math.min(abv,9999));return}abSteps([[-a,TX.abc.subtracted(a)]],()=>'')};
$('aMul').onclick=()=>{const a=whole('aa',1,9999),b=whole('ab',1,99);if(a===null||b===null){$('aCap').textContent=TX.abc.errMul;return}
 abv=0;const list=[];for(let i=0;i<b%10;i++)list.push([a,TX.abc.added(a)]);for(let i=0;i<Math.floor(b/10);i++)list.push([a*10,TX.abc.addedShift(a*10)]);
 abSteps(list,()=>TX.abc.mulDone(a,b,a*b))};
$('aClr').onclick=()=>{abStop();abv=0;$('aCap').textContent=TX.abc.cleared;abGo()};


/* ---------- návod: čtení, sčítání, odčítání ---------- */
/* číselná data kroků: v = hodnota, hl = zvýrazněné drátky, tags = popisky nad drátky, arrow = přenos / výpůjčka. Texty jsou v texty-cs.js a texty-en.js. */
const TUTD=[
[{"v":0},
 {"v":3,"hl":[2]},
 {"v":7,"hl":[2],"tags":[{"i":2,"t":"5 + 2"}]},
 {"v":346,"hl":[0,1,2],"tags":[{"i":0,"t":"3 · 100"},{"i":1,"t":"4 · 10"},{"i":2,"t":"6 · 1"}]}],
[{"v":31,"hl":[2]},
 {"v":36,"hl":[2],"tags":[{"i":2,"t":"+ 5"}]},
 {"v":38,"hl":[2],"tags":[{"i":2,"t":"+ 2"}]},
 {"v":34,"hl":[2]},
 {"v":39,"hl":[2],"tags":[{"i":2,"t":"+ 5"}]},
 {"v":37,"hl":[2],"tags":[{"i":2,"t":"− 2"}]},
 {"v":37,"hl":[2]},
 {"v":47,"hl":[1,2],"tags":[{"i":1,"t":"+ 1"}],"arrow":{"from":2,"to":1,"label":"carry"}},
 {"v":42,"hl":[2],"tags":[{"i":2,"t":"− 5"}]},
 {"v":95,"hl":[1,2]},
 {"v":105,"hl":[0,1],"tags":[{"i":0,"t":"+ 1"},{"i":1,"t":"→ 0"}],"arrow":{"from":1,"to":0,"label":"carry"}},
 {"v":102,"hl":[2],"tags":[{"i":2,"t":"− 3"}]},
 {"v":102}],
[{"v":38,"hl":[2]},
 {"v":33,"hl":[2],"tags":[{"i":2,"t":"− 5"}]},
 {"v":31,"hl":[2],"tags":[{"i":2,"t":"− 2"}]},
 {"v":37,"hl":[2]},
 {"v":32,"hl":[2],"tags":[{"i":2,"t":"− 5"}]},
 {"v":34,"hl":[2],"tags":[{"i":2,"t":"+ 2"}]},
 {"v":42,"hl":[2]},
 {"v":32,"hl":[1,2],"tags":[{"i":1,"t":"− 1"}],"arrow":{"from":1,"to":2,"label":"borrow"}},
 {"v":37,"hl":[2],"tags":[{"i":2,"t":"+ 5"}]},
 {"v":102,"hl":[0,1,2]},
 {"v":92,"hl":[0,1],"tags":[{"i":0,"t":"− 1"},{"i":1,"t":"+ 9"}],"arrow":{"from":0,"to":1,"label":"borrow"}},
 {"v":95,"hl":[2],"tags":[{"i":2,"t":"+ 3"}]},
 {"v":95}]];
const TUT=TX.tut.map((l,a)=>l.map((s,i)=>Object.assign({},s,TUTD[a][i])));
let tt=1,ts=0;
const TUA=abMk({n:3,x0:190,x1:850,y0:128,ry:18,T:20});
function drawTut(){const st=TUT[tt][ts],x=ctxOf($('cTut'));return abDraw(x,TUA,String(st.v).padStart(3,'0').split('').map(Number),{v:st.v,names:TX.abc.rods,hl:st.hl,tags:st.tags,arrow:st.arrow&&Object.assign({},st.arrow,{label:TX.lbl[st.arrow.label]})})}
function tutShow(){const L=TUT[tt],st=L[ts];
 document.querySelectorAll('#tTabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===tt));
 const ch=$('tChips');ch.innerHTML='';const seen=[];L.forEach((q,i)=>{if(!seen.includes(q.short)){seen.push(q.short);const b=document.createElement('button');b.textContent=q.short;b.setAttribute('aria-pressed',q.short===st.short);b.onclick=()=>{ts=i;tutShow()};ch.appendChild(b)}});
 ch.hidden=seen.length<2;
 $('tEq').textContent=st.ex;$('tCap').textContent=st.t;$('tFm').innerHTML=st.f;$('tPos').textContent=TX.stepOf(ts+1,L.length);$('tPrev').disabled=ts===0;$('tNext').disabled=ts===L.length-1;loop()}
document.querySelectorAll('#tTabs button').forEach(b=>b.onclick=()=>{tt=+b.dataset.t;ts=0;tutShow()});
$('tPrev').onclick=()=>{if(ts>0){ts--;tutShow()}};$('tNext').onclick=()=>{if(ts<TUT[tt].length-1){ts++;tutShow()}};

