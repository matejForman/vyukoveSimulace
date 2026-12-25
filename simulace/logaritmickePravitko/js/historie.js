/* 4 Historie: časová osa a medailonky */
'use strict';
const HD=[[1614,'Napier'],[1617,'Briggs'],[1620,'Gunter'],[1622,'Oughtred'],[1850,'Mannheim'],[1969,'Apollo'],[1972,'HP-35']];
const H=HD.map((e,i)=>[e[0],e[1],TX.hist.desc[i]]);
let hi=0;
const M=TX.med;
(function(){const w=$('med');M.forEach((m,i)=>{const c=document.createElement('div');c.className='card';c.tabIndex=0;c.setAttribute('role','button');c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.onclick()}};c.innerHTML=`<h4>${m[0]}</h4><small>${m[1]}</small><span class="tag">${m[2]}</span><p>${m[3]}</p>`;c.onclick=()=>{hi=i;drawHist()};w.appendChild(c)})})();
function drawHist(){const x=ctxOf($('cHist')),X=y=>80+(y-1600)/390*880;
 line(x,50,400,1000,400,INK,3);chev(x,1002,400,0,INK);
 [1600,1700,1800,1900].forEach(y=>{line(x,X(y),392,X(y),410);text(x,y,X(y),440,26,GRAY)});
 const lay=[[1614,90,300],[1617,150,220],[1620,200,140],[1622,260,70],[1850,0,250],[1969,-90,170],[1972,-10,290]];
 H.forEach((h,i)=>{const bx=X(h[0])+lay[i][1],by=lay[i][2],on=i===hi;line(x,X(h[0]),400,bx,by+26,on?BLUE:GRAY,on?3.4:1.6);
  box(x,bx-62,by-26,124,52,on?YEL:'#fff');text(x,h[1],bx,by+1,30);x.fillStyle=on?BLUE:INK;x.beginPath();x.arc(X(h[0]),400,on?9:5,0,7);x.fill()});
 text(x,String(H[hi][0]),520,555,110,BLUE);
 document.querySelectorAll('#med .card').forEach((e,i)=>e.classList.toggle('on',i===hi));
 $('hCap').textContent=H[hi][2];$('hBig').innerHTML=`${H[hi][0]} · <span class="res">${H[hi][1]}</span>`;$('hSmall').textContent=(hi+1)+' / '+H.length+TX.hist.hint}
$('hPrev').onclick=()=>{hi=(hi+H.length-1)%H.length;drawHist()};$('hNext').onclick=()=>{hi=(hi+1)%H.length;drawHist()};
$('cHist').onclick=e=>{const r=e.target.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*1040,py=(e.clientY-r.top)/r.height*660;
 const pts=[[201,300],[268,220],[325,140],[390,70],[646,250],[826,170],[912,290]];let best=0,d=1e9;pts.forEach((p,i)=>{const q=Math.hypot(p[0]-px,p[1]-py);if(q<d){d=q;best=i}});hi=best;drawHist()};

