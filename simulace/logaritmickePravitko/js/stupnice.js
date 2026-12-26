/* 3 Stupnice: od sčítání k logaritmické stupnici */
'use strict';
let stage=0,morph=0,slideP=0,st0=0;
const stCaps=TX.st.caps;
function drawScale(){straight=true;try{drawScale_()}finally{straight=false}}
function drawScale_(){const x=ctxOf($('cScale')),a=+$('sa').value,b=+$('sb').value,m=ease(morph),L=900,X0=70;
 const mul=stage===2,max=mul?25:10;
 /* poloha na stupnici 0..1 */
 const pos=v=>(1-m)*(v/10)+m*(v>0?lg(v):0);
 const posMul=v=>lg(v)/lg(30);
 const P=v=>mul?posMul(v):pos(v);
 const off=slideP*P(a);
 const ruler=(y,dx,up)=>{box(x,X0+dx-18,y,(mul?L:L*pos(10))+36,80,up?'#eef2fb':'#fff');
  const vals=mul?[1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,9,10,12,15,20,25,30]:[0,1,2,3,4,5,6,7,8,9,10];
  vals.forEach(v=>{if(!mul&&v===0&&m>.02)return;const px=X0+dx+L*P(v),maj=!mul||Number.isInteger(v);const ty=up?y+80:y;line(x,px,ty,px,ty+(up?-1:1)*(maj?24:14),INK,2);
   if(Number.isInteger(v))text(x,v,px,y+(up?32:50),v>10&&x.narrow?22:30)})};
 ruler(210,L*off,true);ruler(292,0,false);
 if(stage!==1){const r=mul?a*b:a+b;const q=ease(clamp(slideP*1.0,0,1));
  arc(x,X0+L*P(mul?1:0),X0+L*P(a),400+0,-45,RED,q,'');
  text(x,(mul?'·':'+')+fx(a,a%1?1:0),X0+L*(P(a)+P(mul?1:0))/2,478,32,RED);
  if(slideP>.98){arc(x,X0+off*L+L*P(mul?1:0),X0+off*L+L*P(b),200,45,GREEN,1,(mul?'·':'+')+fx(b,b%1?1:0));
   const px=X0+L*P(r);if(px<1010){[[205,224],[260,306],[342,540]].forEach(q=>line(x,px,q[0],px,q[1],BLUE,3.4,0));x.fillStyle=YEL;x.fillRect(px-45,545,90,46);text(x,nf(r),px,568,38,BLUE)}}
 }else{[1,2,4].forEach((v,k)=>{if(m>.9)arc(x,X0+L*pos(v),X0+L*pos(v*2),200,40,BLUE,1,'·2')})}
 $('stStep').textContent=TX.st.step(stage+1);$('stCap').textContent=stCaps[stage];
 $('fScale').innerHTML=stage===0?`<span class="a">${nf(a)}</span> + <span class="b">${nf(b)}</span> = <b class="r res">${nf(a+b)}</b>`:stage===1?`log 2 ≈ ${fx(lg(2),3)}<br>log 4 = 2 · log 2<br>log 8 = 3 · log 2`:`log <span class="a">${nf(a)}</span> + log <span class="b">${nf(b)}</span><br>= ${fx(lg(a),3)} + ${fx(lg(b),3)} = ${fx(lg(a*b),3)}<br>→ <span class="a">${nf(a)}</span> · <span class="b">${nf(b)}</span> = <b class="r res">${nf(a*b)}</b>`;
 document.querySelectorAll('[data-st]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.st===stage))}
function tickScale(now){const t=still?9:(now-st0)/1000;
 if(stage===0){morph=0;slideP=ease(clamp((t-.3)/1.4,0,1))}else if(stage===1){morph=clamp(t/2.2,0,1);slideP=0}else{morph=1;slideP=ease(clamp((t-.3)/1.4,0,1))}
 drawScale();return t<2.4}

