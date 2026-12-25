/* společné pomůcky: barvy, kreslení, formátování čísel */
'use strict';
const INK='#1d1d1f',PAPER='#fbfbfa',BLUE='#2c5fd6',RED='#e5483b',GREEN='#23875a',GRAY='#7d8493',YEL='#ffe36e';
const F='"Patrick Hand","Comic Sans MS",cursive',lg=Math.log10,$=id=>document.getElementById(id);
const nf=(x,d=3)=>Number(x.toPrecision(d)).toLocaleString(TX.LOCALE,{maximumFractionDigits:6});
const fx=(x,d)=>x.toFixed(d).replace('.',TX.DEC);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode='uvod';
function ctxOf(c){const w=c.parentNode.clientWidth,k=Math.min(devicePixelRatio||1,2),W=Math.round(w*k),H=Math.round(W*(+c.dataset.h||660)/1040);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.setTransform(W/1040,0,0,W/1040,0,0);x.clearRect(0,0,1040,660);x.lineCap='round';x.lineJoin='round';x.narrow=w<560;return x}
/* čáry: stabilní vlnění podle polohy (straight = rovné) */
let straight=false;
function line(x,x1,y1,x2,y2,col=INK,w=2.4,amp=1.1){if(straight)amp=0;const L=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.ceil(L/8)),nx=-(y2-y1)/(L||1),ny=(x2-x1)/(L||1);x.strokeStyle=col;x.lineWidth=w;x.beginPath();for(let i=0;i<=n;i++){const s=L*i/n,o=amp*(Math.sin(s/37+y1)+.6*Math.sin(s/13+x1*.01));const px=x1+(x2-x1)*i/n+nx*o,py=y1+(y2-y1)*i/n+ny*o;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
function box(x,a,b,w,h,fill){if(fill){x.fillStyle=fill;x.fillRect(a,b,w,h)}line(x,a,b,a+w,b);line(x,a+w,b,a+w,b+h);line(x,a+w,b+h,a,b+h);line(x,a,b+h,a,b)}
function text(x,t,px,py,size=28,col=INK,al='center'){x.font=size+'px '+F;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(t,px,py)}
function chev(x,px,py,a,col,len=13){x.strokeStyle=col;x.lineWidth=3.2;x.beginPath();x.moveTo(px-len*Math.cos(a-.5),py-len*Math.sin(a-.5));x.lineTo(px,py);x.lineTo(px-len*Math.cos(a+.5),py-len*Math.sin(a+.5));x.stroke()}
function arc(x,x1,x2,y,h,col,p,label){if(p<=0)return;const cx=(x1+x2)/2,cy=y-h*2;let last=[x1,y],prev=last;x.strokeStyle=col;x.lineWidth=3.4;x.beginPath();x.moveTo(x1,y);for(let i=1;i<=40;i++){const t=i/40*p,u=1-t;prev=last;last=[u*u*x1+2*u*t*cx+t*t*x2,u*u*y+2*u*t*cy+t*t*y];x.lineTo(...last)}x.stroke();chev(x,last[0],last[1],Math.atan2(last[1]-prev[1],last[0]-prev[0]),col);if(p>.6&&label)text(x,label,cx,y-h-22,30,col)}


/* animační smyčka: frame() je v start.js */
let raf=0;
function loop(){if(!raf)raf=requestAnimationFrame(frame)}
