'use strict';
const INK='#1d1d1f',PAPER='#fbfbfa',BLUE='#2c5fd6',RED='#e5483b',GRAY='#7d8493',GREEN='#2f9e44',YEL='#ffe36e';
const cv=$('cv'),ctx=cv.getContext('2d');
let FS=1;
/* ---------- kreslení ---------- */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function line(x1,y1,x2,y2,col=INK,w=2.4){
  const L=Math.hypot(x2-x1,y2-y1),n=Math.max(2,L/8|0),nx=-(y2-y1)/(L||1),ny=(x2-x1)/(L||1);
  ctx.beginPath();for(let i=0;i<=n;i++){const s=i/n,o=1.2*(Math.sin(s*L/37+x1)+0.6*Math.sin(s*L/13+y1));
    ctx[i?'lineTo':'moveTo'](x1+(x2-x1)*s+nx*o,y1+(y2-y1)*s+ny*o);}
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();
}
function circle(x,y,r,fill,col=INK,w=2.4){
  ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=r+Math.min(1.4,r*0.08)*Math.sin(a*3+x);ctx[i?'lineTo':'moveTo'](x+q*Math.cos(a),y+q*Math.sin(a));}
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
}
function text(t,x,y,size=24,col=INK,al='center'){
  ctx.font=Math.round(size*FS)+'px "Patrick Hand","Comic Sans MS",cursive';ctx.textAlign=al;ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.strokeStyle=col==='#fff'?'transparent':PAPER;ctx.lineWidth=5;ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y);
}
function diamond(x,y,r,fill){ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=PAPER;ctx.lineWidth=2;ctx.stroke();}
/* graf záblesků: logaritmická svislá osa */
function graph(x,y,w,h,pred){
  const lo=0,hi=5,X=t=>x+t/165*w,Y=n=>y+h-(Math.log10(Math.max(1,n))-lo)/(hi-lo)*h;
  [1,10,100,1000,10000,100000].forEach((n,i)=>{line(x,Y(n),x+w,Y(n),'#e3e5ea',1.2);text(fmt(n),x-8,Y(n),17,GRAY,'right');});
  line(x,y+h,x+w,y+h);line(x,y,x,y+h);
  [0,30,60,90,120,150].forEach(t=>text(t+'°',X(t),y+h+20,18,GRAY));
  text(TX.cv.angleAxis,x+w/2,y+h+48,20,GRAY);text(TX.cv.rateAxis,x,y-22,20,GRAY,'left');
  if(pred){ctx.save();ctx.beginPath();ctx.rect(x,y-4,w,h+8);ctx.clip();ctx.beginPath();
    pred.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));ctx.strokeStyle=BLUE;ctx.lineWidth=3.4;ctx.stroke();ctx.restore();}
  Object.entries(S.data).forEach(([t,n])=>diamond(X(+t),Y(n),10,GREEN));
}

