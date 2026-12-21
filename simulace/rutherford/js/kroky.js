'use strict';
/* logika kroků; všechny texty jsou v texty-cs.js / texty-en.js */
const sup=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]||'⁻').join('');
const sci=x=>{const e=Math.floor(Math.log10(x));return fmt(x/10**e,1)+'·10'+sup(e);};
const rate9=()=>S.li&&S.U9>=100?2300*gam(S.U9):0;
const FIX_OK=[1,1,0];
const fixedAll=()=>FIX_OK.every((ok,i)=>S.fix[i]===ok);
function setDone(k){if(!S.done[k]){S.done[k]=true;S.max=Math.max(S.max,Math.min(9,k+1));save();ui();}}
const nextBtn=k=>S.done[k]?`<button class="next" data-go="${k+1}">${k===6?TX.ui.bonus:k>6?TX.ui.chapter(TX.steps[k+1].name):TX.ui.next(k+1,TX.steps[k+1].name)} →</button>`:'';
const ctl=(id,label,min,max,step,val,out)=>`<span class="ctl"><label for="${id}">${label}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output id="${id}o">${out}</output></span>`;
const Rfm=()=>Math.pow(10,S.lnR);
const maxMeas=()=>Math.max(0,...Object.keys(S.data).map(Number));
const fits=()=>maxMeas()>=120&&Rfm()<=rmin(D0,maxMeas())*1.05;
const choice=(attr,list,cur)=>`<div class="choices">${list.map((c,i)=>`<button data-${attr}="${i}" aria-pressed="${cur===i}">${c}</button>`).join('')}</div>`;

/* splněné položky postupu: true/false, null = odškrtne se po dokončení kroku */
const CHECKS={
1:()=>[S.guess!==null,S.fired,null],
2:()=>[det===150||!!S.data[150]||!!S.hand,!!S.hand,!!S.data[150],Object.keys(S.data).some(t=>+t<=30),Object.keys(S.data).length>=5],
3:()=>[null,null,S.ans===1],
4:()=>[S.lnR<Math.log10(ATOM)-1,null,null],
5:()=>[Object.keys(S.sizePts[79]).length>0,Object.keys(S.sizePts[79]).length+Object.keys(S.sizePts[13]).length>=3,null,Object.keys(S.sizePts[13]).length>0],
6:()=>[S.scale===2,null],
7:()=>[S.E7<=150,null,S.bq===1],
8:()=>[...FIX_OK.map((ok,i)=>S.fix[i]===ok),S.n>=2,S.on],
9:()=>[S.li,S.U9>0,S.low,S.mc===1]};
/* volby uvnitř rámečku s postupem */
const ACT={
1:()=>choice('guess',TX.choices.guess,S.guess),
3:()=>choice('ans',TX.choices.ans,S.ans)+`<p>${S.ans===null?'':TX.feedback.ans[S.ans]}</p>`,
6:()=>choice('scale',TX.choices.scale,S.scale)+`<p>${S.scale===null?'':S.scale===2?TX.feedback.scale.ok:TX.feedback.scale.no}</p>`,
7:()=>choice('bq',TX.choices.bq,S.bq)+`<p>${S.bq===null?'':TX.feedback.bq[S.bq]}</p>`,
8:()=>TX.fix.map((f,i)=>`<p><b>${TX.ui.fault(i+1)}</b> ${f.q}</p><div class="choices">${f.o.map((c,j)=>`<button data-fix="${i}:${j}" aria-pressed="${S.fix[i]===j}">${c}</button>`).join('')}</div>${S.fix[i]!==null?`<p>${f.why[S.fix[i]]}</p>`:''}`).join(''),
9:()=>S.li?`<p>${TX.feedback.mcIntro}</p>`+choice('mc',TX.choices.mc,S.mc)+`<p>${S.mc===null?'':TX.feedback.mc[S.mc]}</p>`:''};

/* ovládací prvky a kreslení jednotlivých kroků */
const STEPS={
0:{
  ctl:()=>'',
  draw(){
    seed=5;text('?',520,190,150);circle(520,190,120,null);
    for(let i=0;i<5;i++){const x=(T*160+i*90)%450+20;circle(x,190+(i-2)*22,7,GREEN,PAPER,2);}
    line(70,470,970,470);
    TX.cv.timeline.forEach((e,i)=>{const x=150+i*247;circle(x,470,11,i===2?YEL:'#fff');text(e[0],x,430,28);text(e[1],x,510,30,i===2?RED:INK);text(e[2],x,546,21,GRAY);});
  }},
1:{
  ctl:()=>`<button id="fire"${S.guess===null?' disabled':''}>${TX.ui.fire}</button>`,
  draw(){
    const cx=520,cy=330,r=250;circle(cx,cy,r,'#ffc3b8');seed=11;
    for(let i=0;i<34;i++){const a=rnd()*TAU,q=Math.sqrt(rnd())*(r-25),x=cx+q*Math.cos(a),y=cy+q*Math.sin(a);circle(x,y,10,'#b9d0ff',INK,2);text('−',x,y,18);}
    for(let i=0;i<9;i++)text('+',cx+((i%3)-1)*130+25,cy+((i/3|0)-1)*120+30,34,RED);
    shots.forEach(s=>{const x=40+s.t*380;if(x<0||x>1000)return;const k=Math.max(0,x-cx),y=s.y+k*s.dev/260;
      line(40,s.y,Math.min(x,cx),s.y,'#9bd3a6',2);if(x>cx)line(cx,s.y,x,y,'#9bd3a6',2);circle(x,y,8,GREEN,PAPER,2);});
    text(TX.cv.source,60,30,24,GREEN,'left');text(TX.cv.dough,cx,cy+r+34,24);
    text(TX.cv.enlarged,1020,640,19,GRAY,'right');
  }},
2:{
  ctl:()=>ctl('det',TX.ui.det,0,ANG.length-1,1,ANG.indexOf(det),det+'°')+`<button id="hand">${TX.ui.hand}</button><button id="click"${meas&&meas.hand?'':' disabled'}>${TX.ui.click}</button><button id="auto">${TX.ui.auto}</button>`,
  draw(){
    const cx=360,cy=350,r=240;ctx.setLineDash([8,8]);circle(cx,cy,r,null,GRAY,1.6);ctx.setLineDash([]);
    ctx.fillStyle='#eef2fb';ctx.fillRect(14,cy-28,90,56);line(14,cy-28,104,cy-28);line(14,cy+28,104,cy+28);line(14,cy-28,14,cy+28);text(TX.cv.radium,56,cy,22);
    line(104,cy,cx,cy,GREEN,4);for(let i=0;i<4;i++)circle(110+((T*130+i*62)%245),cy,6,GREEN,PAPER,2);
    ctx.fillStyle='#ffd43b';ctx.fillRect(cx-5,cy-75,10,150);line(cx-5,cy-75,cx-5,cy+75);line(cx+5,cy-75,cx+5,cy+75);text(TX.cv.foil,cx,cy+100,22);
    const a=-det*RAD,dx=cx+r*Math.cos(a),dy=cy+r*Math.sin(a);
    ctx.setLineDash([6,8]);line(cx,cy,dx,dy,GREEN,2);ctx.setLineDash([]);line(cx,cy,cx+r,cy,GRAY,1.4);
    ctx.beginPath();ctx.arc(cx,cy,60,a,0);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();text(det+'°',cx+92*Math.cos(a/2),cy+92*Math.sin(a/2),30);
    circle(dx,dy,24,'#b9d0ff');text(TX.cv.screen,dx,dy-44,20);
    const sx=820,sy=300,sr=190;circle(sx,sy,sr,'#14161c');
    flashes.forEach(f=>{ctx.globalAlpha=Math.max(0,1-(T-f.t)/0.45);circle(sx+f.x*(sr-14),sy+f.y*(sr-14),7,'#d9ffb0',null);});ctx.globalAlpha=1;
    text(TX.cv.eye,sx,sy-sr-24,24);
    if(meas)text(meas.hand?TX.cv.counting(Math.ceil(meas.end-T),meas.you):TX.cv.autoCounting,sx,sy+sr+34,26);
    else text(TX.cv.dark,sx,sy+sr+34,22,GRAY);
  }},
3:{
  ctl:()=>'',
  draw(){const p=[];for(let t=0;t<=12;t+=0.25)p.push([t,60000*Math.exp(-t*t/1.6)]);graph(130,70,850,500,p);
    diamond(720,90,10,GREEN);text(TX.cv.yours,740,90,22,INK,'left');line(708,124,734,124,BLUE,4);text(TX.cv.pudding,740,124,22,INK,'left');}},
4:{
  ctl:()=>ctl('lnr',TX.ui.R,0.7,Math.log10(ATOM),0.01,S.lnR,fmt(Rfm())+' fm')+ctl('aim',TX.ui.aim,-3,3,0.05,aim,fmt(aim*D0)+' fm'),
  draw(){
    const R=Rfm()/D0,cx=235,cy=330,u=55;
    ctx.save();ctx.beginPath();ctx.rect(8,50,455,560);ctx.clip();
    const rp=Math.max(5,R*u);circle(cx,cy,Math.min(rp,900),'#ffc3b8',rp<900?INK:null);
    const key=R.toPrecision(4)+'|'+aim;
    if(key!==pathsKey){pathsKey=key;paths=[-3,-2,-1.3,-0.7,-0.3,0,0.3,0.7,1.3,2,3].map(b=>({p:orbit(b||0.001,R,true).pts}));paths.push({p:orbit(aim||0.001,R,true).pts,hi:orbit(aim||0.001,R,false).th});}
    paths.forEach(q=>{const P=q.p;ctx.beginPath();P.forEach((p,j)=>ctx[j?'lineTo':'moveTo'](cx+p[0]*u,cy-p[1]*u));ctx.strokeStyle=q.hi!==undefined?GREEN:'#a9d9b3';ctx.lineWidth=q.hi!==undefined?4.5:2;ctx.stroke();
      if(q.hi!==undefined){const j=Math.floor((T*140)%P.length),p=P[j];circle(cx+p[0]*u,cy-p[1]*u,8,GREEN,PAPER,2);}});
    if(R<0.3)circle(cx,cy,6,RED);
    ctx.restore();
    text(R*u>400?TX.cv.inside:TX.cv.posCharge,cx,590,22,RED);text(TX.cv.deflect(fmt(paths[paths.length-1].hi,0)),cx,28,23);
    line(cx-200,626,cx-200+u,626);text(fmt(D0)+' fm',cx-200+u/2,646,18,GRAY);
    const pr=predict(R),p=ANG.map(t=>[t,pr[t]]);graph(560,70,450,500,p);
  }},
5:{
  ctl:()=>`<button data-z="79" aria-pressed="${S.Z===79}">${TX.ui.au}</button><button data-z="13" aria-pressed="${S.Z===13}">${TX.ui.al}</button>`+ctl('en',TX.ui.en,4,35,1,S.E,S.E+' MeV')+`<button id="m5">${TX.ui.measure}</button>`,
  draw(){
    const x=110,y=60,w=560,h=480,X=e=>x+(e-4)/31*w,Y=r=>y+h-Math.min(1.25,r)/1.25*h;
    [0,0.25,0.5,0.7,1].forEach(r=>{line(x,Y(r),x+w,Y(r),r===0.7?'#ffd43b':'#e3e5ea',r===0.7?3:1.2);text(fmt(r,r%1?2:0),x-10,Y(r),18,GRAY,'right');});
    line(x,y+h,x+w,y+h);line(x,y,x,y+h);[5,10,15,20,25,30,35].forEach(e=>text(e,X(e),y+h+20,18,GRAY));
    text(TX.cv.enAxis,x+w/2,y+h+50,21,GRAY);text(TX.cv.ratioAxis,x,y-24,21,GRAY,'left');
    [[79,GREEN,TX.cv.gold],[13,BLUE,TX.cv.alu]].forEach(([z,c,n],i)=>{Object.entries(S.sizePts[z]).forEach(([e,r])=>diamond(X(+e),Y(r),9,c));diamond(x+w-110,y+15+i*30,9,c);text(n,x+w-90,y+15+i*30,21,INK,'left');});
    const R=S.Z===79?7:3.6,rm=rmin(headOn(S.Z,S.E),150),u=8,nx=800,ny=300;
    circle(nx,ny,R*u,'#ffc3b8');text(S.Z===79?'Au':'Al',nx,ny,28);
    const ax=nx+Math.max(rm,R+1.9)*u;circle(ax,ny,1.9*u,'#c9ecc4');text('α',ax,ny,20);
    line(nx,ny+85,nx+rm*u,ny+85);line(nx,ny+75,nx,ny+95);line(nx+rm*u,ny+75,nx+rm*u,ny+95);text('r_min = '+fmt(rm,1)+' fm',870,ny+120,23);
    text(rm<R+1.9?TX.cv.touch:TX.cv.miss,870,160,30,rm<R+1.9?RED:INK);
  }},
6:{
  ctl:()=>`<button id="fall">${TX.ui.fall}</button>`,
  draw(){
    const cx=520,cy=330;let r=250,a=T*1.1;
    if(fall){const s=Math.min(1,(T-fall)/7);r=250*Math.cbrt(Math.max(0,1-s))+10*s;a=fall*1.1+(1-Math.pow(1-s,0.6))*60;
      ctx.beginPath();for(let q=0;q<=s;q+=0.002){const rr=250*Math.cbrt(Math.max(0,1-q))+10*q,aa=fall*1.1+(1-Math.pow(1-q,0.6))*60;ctx.lineTo(cx+rr*Math.cos(aa),cy+rr*Math.sin(aa));}ctx.strokeStyle='#b9d0ff';ctx.lineWidth=2;ctx.stroke();
      if(s<1)for(let i=0;i<4;i++){ctx.globalAlpha=0.5;circle(cx,cy,((T*180+i*75)%300)+30,null,GRAY,1.6);ctx.globalAlpha=1;}else{text(TX.cv.swallowed,cx,cy+60,30);if(!S.done[6])setTimeout(()=>setDone(6),0);}}
    else{ctx.setLineDash([8,8]);circle(cx,cy,250,null,GRAY,1.6);ctx.setLineDash([]);}
    circle(cx,cy,14,'#ffc3b8');text('+',cx,cy,24,RED);circle(cx+r*Math.cos(a),cy+r*Math.sin(a),13,'#b9d0ff');text('−',cx+r*Math.cos(a),cy+r*Math.sin(a),22);
  }},
7:{
  ctl:()=>ctl('e7',TX.ui.e7,100,800,25,S.E7,S.E7+' keV'),
  draw(){
    const x0=90,w=880,base=480,X=r=>x0+r/50*w,Y=v=>base-v*250,E=S.E7/1000*7/8,rt=4.32/E,a=3.5;
    line(x0,base,x0+w,base);line(x0,90,x0,590);text(TX.cv.vAxis,x0,60,22,GRAY,'left');text(TX.cv.rAxis,x0+w/2,630,22,GRAY);
    [0,10,20,30,40,50].forEach(r=>text(r,X(r),base+22,18,GRAY));[0.5,1].forEach(v=>text(fmt(v,1),x0-12,Y(v),18,GRAY,'right'));
    ctx.beginPath();ctx.moveTo(X(0),Y(-0.4));ctx.lineTo(X(a),Y(-0.4));for(let r=a;r<=50;r+=0.25)ctx.lineTo(X(r),Y(4.32/r));ctx.strokeStyle=RED;ctx.lineWidth=3.5;ctx.stroke();
    text(TX.cv.barrier,X(8),Y(1.05),28,RED,'left');
    ctx.setLineDash([8,8]);line(x0,Y(E),x0+w,Y(E),GREEN,2);ctx.setLineDash([]);text(TX.cv.protonE,x0+w-4,110,22,GREEN,'right');
    const amp=55,small=Math.max(5,amp*Math.pow(gam(S.E7),0.25));
    ctx.beginPath();for(let r=0;r<=50;r+=0.08){let A=amp;if(r<a)A=small;else if(r<rt)A=small*Math.pow(amp/small,(r-a)/(rt-a));
      const ph=(r>=rt||r<a)?Math.sin(r*(r<a?3:1.3)+T*4):Math.sin(rt*1.3+T*4);ctx.lineTo(X(r),Y(E)+A*ph);}
    ctx.strokeStyle=BLUE;ctx.lineWidth=2.6;ctx.stroke();
    text(TX.cv.nucleus,X(1.7),Y(-0.4)+24,22);text(TX.cv.wave,X(30),590,22,BLUE);
  }},
8:{
  ctl:()=>ctl('nst',TX.ui.nst,1,3,1,S.n,S.n)+`<button id="run"${fixedAll()?'':' disabled'}>${TX.ui.run}</button>`,
  draw(){
    const ok=S.on&&fixedAll(),U=400*S.n;
    circle(110,540,46,'#eef2fb');text('~',110,540,44);text(TX.cv.transformer,110,615,22);
    const xl=250,xr=440,y0=540,h=140;
    line(156,540,xl,540);line(xl,y0,xl,y0-h*S.n,GRAY,1.6);line(xr,y0,xr,y0-h*S.n,GRAY,1.6);
    for(let i=0;i<S.n;i++){const y=y0-h*i;
      [[xl,y-h/2],[xr,y-h/2]].forEach(([x,yy])=>{ctx.fillStyle=PAPER;ctx.fillRect(x-24,yy-9,48,18);line(x-24,yy-9,x+24,yy-9,INK,4);line(x-24,yy+9,x+24,yy+9,INK,4);});
      [[xl,y,xr,y-h/2],[xr,y-h/2,xl,y-h]].forEach(([a,b,c,d])=>{line(a,b,c,d,BLUE,2.4);const mx=(a+c)/2,my=(b+d)/2,an=Math.atan2(d-b,c-a);ctx.save();ctx.translate(mx,my);ctx.rotate(an);ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-10,-12);ctx.lineTo(-10,12);ctx.closePath();ctx.fillStyle=BLUE;ctx.fill();ctx.restore();});}
    text(TX.cv.ladder,345,590,22);
    const top=y0-h*S.n;line(xr,top,720,top);circle(720,top,18,YEL);text(ok?fmt(U)+' kV':'0 kV',720,top-42,34,ok?RED:GRAY);
    for(let i=0;i<4;i++){const y=top+22+i*((560-top-22)/4),hh=(560-top-22)/4-6;ctx.fillStyle='#e8f1fb';ctx.fillRect(690,y,60,hh);line(690,y,690,y+hh);line(750,y,750,y+hh);line(682,y,758,y,INK,6);}
    line(682,564,758,564,INK,6);text(TX.cv.tube,720,600,22);
    if(ok){ctx.setLineDash([10,14]);ctx.lineDashOffset=-T*90;line(720,top+20,720,560,GREEN,5);ctx.setLineDash([]);ctx.lineDashOffset=0;text(TX.cv.flying,880,400,30,GREEN);}
    if(S.fix[1]!==1&&S.fix[1]!==null||S.fix[1]===null)text(TX.cv.leak,880,500,24,GRAY);else text(TX.cv.tight,880,500,24,GREEN);
    if(S.fix[2]!==0){const f=Math.floor(T*6)%3;if(f){const y=300+f*40;[[752,y],[782,y-18],[770,y+6],[806,y-6]].reduce((p,q)=>{line(p[0],p[1],q[0],q[1],'#f08c00',3.5);return q;});}text(TX.cv.bang,850,270,28,'#f08c00');}
  }},
9:{
  ctl:()=>`<button id="li" aria-pressed="${S.li}">${TX.ui.li}</button>`+ctl('u9',TX.ui.u9,0,700,25,S.U9,S.U9+' kV'),
  draw(){
    const x=300;ctx.fillStyle='#e8f1fb';ctx.fillRect(x-40,60,80,330);line(x-40,60,x-40,390);line(x+40,60,x+40,390);line(x-52,60,x+52,60,INK,8);line(x-52,225,x+52,225,INK,6);
    text(S.U9+' kV',x+130,100,34,S.U9?RED:GRAY);
    if(S.U9){ctx.setLineDash([8,16]);ctx.lineDashOffset=-T*(40+S.U9/3);line(x,70,x,430,GREEN,4);ctx.setLineDash([]);ctx.lineDashOffset=0;}
    line(x-110,390,x+110,390);line(x-110,390,x-110,610);line(x+110,390,x+110,610);line(x-110,610,x+110,610);
    if(S.li){line(x-30,450,x+30,420,INK,9);text(TX.cv.lithium,x-70,460,22);line(x+80,415,x+80,500,BLUE,7);text(TX.cv.scr,x+50,525,22,BLUE);}
    else text(TX.cv.noTarget,x,470,24,GRAY);
    text(TX.cv.hut,x,640,22);
    const sx=760,sy=330,sr=190;circle(sx,sy,sr,'#14161c');
    flashes.forEach(f=>{ctx.globalAlpha=Math.max(0,1-(T-f.t)/0.45);circle(sx+f.x*(sr-14),sy+f.y*(sr-14),7,'#d9ffb0',null);});ctx.globalAlpha=1;
    text(TX.cv.walton,sx,sy-sr-28,26);text(!S.li?TX.cv.none:S.U9<100?TX.cv.nothing:TX.cv.flashes,sx,sy+sr+36,28,GRAY);
  }}
};
