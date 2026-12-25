/* 7 Dnes: logaritmy v počítači */
'use strict';
const sup=n=>String(n).replace(/-/g,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
function fp(v){let e=Math.floor(Math.log2(v)),m=v/2**e;if(m>=2){m/=2;e++}else if(m<1){m*=2;e--}return{m,e}}
const sci=v=>{if(v===0)return '0';const q=v.toExponential(2).split('e');return fx(+q[0],2)+' · 10<sup>'+String(+q[1]).replace('-','−')+'</sup>'};
function texp(x,base,e,px,py,size,col,al='center'){x.font=size+'px '+F;const w1=x.measureText(base).width;x.font=(size*.64)+'px '+F;const es=String(e).replace('-','−'),w2=x.measureText(es).width,tot=w1+w2+2,sx=al==='right'?px-tot:al==='left'?px:px-tot/2;text(x,base,sx,py,size,col,'left');text(x,es,sx+w1+2,py-size*.36,size*.64,col,'left')}
const stt=fn=>{straight=true;try{return fn()}finally{straight=false}};
function drawFl(){return stt(()=>{const x=ctxOf($('cFl')),a=+$('fa').value,b=+$('fb').value;
 if(!(a>=1&&b>=1&&a<=1e6&&b<=1e6)){$('flCap').textContent=TX.fl.err;return false}
 const A=fp(a),B=fp(b),la=Math.log2(a),lb=Math.log2(b),lr=la+lb,N=Math.ceil(lr)+1,X0=60,W=920,sp=W/N,Y=200,P=t=>X0+sp*t,k=Math.ceil(N/9);
 line(x,X0-12,Y,X0+W+12,Y,INK,2.4);
 for(let n=0;n<=N;n++){line(x,P(n),Y-9,P(n),Y+9,INK,2);if(n%k===0)texp(x,'2',n,P(n),Y+32,24,GRAY)}
 arc(x,P(0),P(la),Y-14,50,RED,1,'');arc(x,P(la),P(lr),Y-14,85,GREEN,1,'');
 text(x,'log₂ a = '+fx(la,2),P(la/2),Y-98,26,RED);text(x,'log₂ b = '+fx(lb,2),P(la+lb/2),Y-146,26,GREEN);
 line(x,P(lr),Y-48,P(lr),Y+14,BLUE,3.4,0);
 const mx=clamp(P(lr),200,840);x.fillStyle=YEL;x.fillRect(mx-150,Y+70,300,46);text(x,'a · b = '+nf(a*b,6),mx,Y+93,36,BLUE);
 text(x,'a = '+nf(a,6),clamp(P(la),90,950),Y+142,26,RED);text(x,'b = '+nf(b,6),clamp(P(lb),90,950),Y+176,26,GREEN);
 let pm=A.m*B.m,pe=A.e+B.e,norm=pm>=2;if(norm){pm/=2;pe++}
 $('flCap').textContent=TX.fl.cap(A,B,norm);
 $('flFm').innerHTML=`<span class="a">${nf(a,6)}</span> = ${fx(A.m,3)} · 2<sup>${A.e}</sup><br><span class="b">${nf(b,6)}</span> = ${fx(B.m,3)} · 2<sup>${B.e}</sup><br>a · b = ${fx(pm,3)} · 2<sup>${pe}</sup> = <b class="r res">${nf(a*b,6)}</b>`;
 return false})}
function drawLg(){return stt(()=>{const x=ctxOf($('cLg')),n=+$('pn').value,p=+$('pp').value,f32=$('pprec').value==='32';
 if(!(p>0&&p<1)){$('lgCap').textContent=TX.lgx.err;return false}
 let q=1;const pr=f32?Math.fround(p):p;for(let i=0;i<n;i++)q=f32?Math.fround(q*pr):q*pr;
 const lp=Math.log10(p),sum=n*lp,lim=f32?-38:-308,YM=-450,X0=110,X1=1000,Y0=40,Y1=370,xn=k=>X0+(X1-X0)*k/400,yv=v=>Y0+(Y1-Y0)*clamp(-v,0,-YM)/-YM;
 x.fillStyle='rgba(229,72,59,.12)';x.fillRect(X0,yv(lim),X1-X0,Y1-yv(lim));
 [0,-100,-200,-300,-400].forEach(v=>{line(x,X0,yv(v),X1,yv(v),'#d6d9df',1.2,0);texp(x,'10',v,X0-10,yv(v),24,GRAY,'right')});
 [0,100,200,300,400].forEach(k=>{line(x,xn(k),Y1,xn(k),Y1+8,INK,2);text(x,k,xn(k),Y1+28,24,GRAY)});
 line(x,X0,Y0-6,X0,Y1,INK,2.4);line(x,X0,Y1,X1+6,Y1,INK,2.4);
 line(x,X0,yv(lim),X1,yv(lim),RED,2,0);texp(x,'10',lim,X1,yv(lim)-16,24,RED,'right');
 text(x,TX.lgx.zero,X1-10,Y1-22,28,RED,'right');
 const nEnd=Math.min(400,YM/lp);line(x,xn(0),yv(0),xn(nEnd),yv(lp*nEnd),BLUE,3.4,0);
 text(x,TX.lgx.prod,X0+10,Y0-18,26,GRAY,'left');text(x,TX.lgx.nAxis,(X0+X1)/2,Y1+56,26,GRAY);
 x.beginPath();x.arc(xn(n),yv(sum),8,0,7);x.fillStyle=q===0?RED:BLUE;x.fill();x.strokeStyle=PAPER;x.lineWidth=3;x.stroke();
 const ms=v=>fx(v,1).replace('-','−');
 $('lgCap').textContent=q===0?TX.lgx.capZero(n,fx(p,2),f32?32:64,ms(sum)):TX.lgx.capOk(n,fx(p,2));
 $('lgFm').innerHTML=`${TX.lgx.product}<b class="a">${sci(q)}</b><br>${TX.lgx.sumLog}<br><b class="r res">${ms(sum)}</b>`;
 return false})}
$('fa').oninput=$('fb').oninput=$('pn').oninput=$('pp').oninput=$('pprec').onchange=loop;

