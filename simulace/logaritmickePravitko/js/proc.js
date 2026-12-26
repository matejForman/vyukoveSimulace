/* 2 Proč: násobení jako sčítání exponentů */
'use strict';
let t0=performance.now();
function drawProc(now){const x=ctxOf($('cProc')),i=+$('p1').value,j=+$('p2').value,t=still?9:(now-t0)/1000,X=n=>46+n*79;
 text(x,TX.proc.exp,46,170,28,GRAY,'left');text(x,TX.proc.num,46,500,28,GRAY,'left');
 for(let n=0;n<=12;n++){const hiT=n===i?RED:n===j?GREEN:n===i+j&&t>2.2?BLUE:null;
  if(n===i+j&&t>2.2){x.fillStyle=YEL;x.fillRect(X(n)-30,395,60,52)}
  box(x,X(n)-34,220,68,60);text(x,n,X(n),250,36,hiT||INK);text(x,2**n,X(n),420,x.narrow?32:28,hiT||INK);line(x,X(n),292,X(n),385,GRAY,1.6)}
 arc(x,X(0),X(i),215,55,RED,ease(clamp(t,0,1)),'+'+i);
 arc(x,X(i),X(i+j),215,80,GREEN,ease(clamp(t-1.1,0,1)),'+'+j);
 if(t>2.2)text(x,2**i+' · '+2**j+' = '+2**(i+j),520,580,56,BLUE);
 $('fProc').innerHTML=`<span class="a">${2**i}</span> · <span class="b">${2**j}</span><br>= 2<sup class="a">${i}</sup> · 2<sup class="b">${j}</sup><br>= 2<sup>${i}+${j}</sup> = <b class="r res">${2**(i+j)}</b>`;
 return t<2.4}

