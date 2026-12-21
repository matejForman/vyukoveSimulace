/* Údolí stability – mapa jader, 2D a 3D */
'use strict';
const CZ=TX.EL;

/* ================= konstanty scény ================= */
const W=1040,H=660,CX=520,CY=330,TAU=Math.PI*2;
const INK='#1d1d1f',PAPER='#fbfbfa',BLUE='#2c5fd6',RED='#e5483b',GREEN='#2f9e44',GRAY='#7d8493',YEL='#ffe36e',SOFT='#646b78';
const FONT='"Patrick Hand","Comic Sans MS","Comic Neue",cursive';
const S0=5.9,DP=260,HSC=0.32,HPOW=1,HCAP=95;
const HOME={tx:78,ty:48};
function goHome(){if(state.mode==='2d'){goal.zoom=1;goal.tx=80;goal.ty=46;}else{goal.zoom=0.92;goal.tx=66;goal.ty=41;}goal.tz=0;}
const STRONG={a:GREEN,b:BLUE,p:RED,e:RED,g:GRAY,f:GRAY,x:GRAY};
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

/* ================= data: jádra ================= */
const T=[],BYNAME={},BYZN={};
(function(){
  const rnd=mulberry(7);
  for(const name in DATA.g){
    const r=DATA.g[name],el=name.split('-')[0];
    const t={i:T.length,name,el,Z:r[0],N:r[1],A:r[0]+r[1],hl:r[3]||0,mode:r[4]||'',dau:r[5]||'',bf:r[6]||1,
      h:0.35+Math.pow(Math.min(r[2],HCAP),HPOW)*HSC,E:r[2],
      hw:0.47+rnd()*0.015,ox:(rnd()-0.5)*0.05,oy:(rnd()-0.5)*0.05};
    t.cat=!t.hl?'s':(t.mode==='e'?'p':t.mode);
    T.push(t);BYNAME[name]=t;BYZN[t.Z*200+t.N]=t;
  }
})();
function info(name){
  if(BYNAME[name]){const t=BYNAME[name];return{name,el:t.el,Z:t.Z,N:t.N,A:t.A,m:'',hl:t.hl,mode:t.mode,dau:t.dau,bf:t.bf,tile:t};}
  const r=DATA.i[name];if(!r)return null;
  const el=name.split('-')[0];
  return{name,el,Z:r[0],N:r[1],A:r[0]+r[1],m:'m',hl:r[3],mode:r[4],dau:r[5],bf:r[6],tile:BYZN[r[0]*200+r[1]]};
}
function buildChain(name){
  const nodes=[info(name)],steps=[];
  for(let g=0;g<70;g++){
    const a=nodes[nodes.length-1];
    if(!a.hl)break;
    if(!a.dau){steps.push({from:a,to:null,mode:a.mode,hl:a.hl,bf:a.bf});break;}
    const b=info(a.dau);if(!b||!b.tile)break;
    steps.push({from:a,to:b,mode:a.mode,hl:a.hl,bf:a.bf});nodes.push(b);
  }
  return{nodes,steps,n:steps.length,fission:steps.length>0&&!steps[steps.length-1].to};
}

/* ================= formátování ================= */
const fmtN=(x,d)=>x.toFixed(d).replace('.',TX.DEC);
function two(x){ /* dvě platné číslice, česky */
  if(x>=100){const p=Math.pow(10,Math.floor(Math.log10(x))-1);return String(Math.round(x/p)*p).replace(/\B(?=(\d{3})+(?!\d))/g,TX.THOU);}
  if(x>=9.95)return String(Math.round(x));
  const s=fmtN(Math.round(x*10+1e-6)/10,1);return s.endsWith(TX.DEC+'0')?s.slice(0,-2):s;
}
function plural(s,one,few,many,frac){
  if(s.indexOf(TX.DEC)>=0)return frac;
  const n=parseInt(s.replace(/\s/g,''),10);
  return n===1?one:(n>=2&&n<=4?few:many);
}
function hlText(sec){
  const Y=31557600;
  if(sec<1e-6)return two(sec*1e9)+' ns';
  if(sec<1e-3)return two(sec*1e6)+' µs';
  if(sec<1)return two(sec*1e3)+' ms';
  if(sec<60)return two(sec)+' s';
  if(sec<3600)return two(sec/60)+' min';
  if(sec<86400)return two(sec/3600)+' h';
  if(sec<Y){const s=two(sec/86400);return s+' '+plural(s,TX.day,TX.days,TX.days_2,TX.days_3);}
  const y=sec/Y;
  if(y<1e6){const s=two(y);return s+' '+plural(s,TX.year,TX.years,TX.years_2,TX.years_3);}
  if(y<1e9)return two(y/1e6)+TX.million_years;
  if(y<1e12)return two(y/1e9)+TX.billion_years;
  const e=Math.floor(Math.log10(y)),m=y/Math.pow(10,e),sup='⁰¹²³⁴⁵⁶⁷⁸⁹';
  return fmtN(m,1)+' · 10'+String(e).split('').map(c=>sup[+c]).join('')+TX.years_4;
}
const czName=n=>CZ[n.Z]+'-'+n.A+n.m;
const nucH=n=>'<span class="nuc"><span class="pre"><span>'+n.A+n.m+'</span><span>'+n.Z+'</span></span>'+n.el+'</span>';
const PART={a:'α',b:'β⁻',p:'β⁺',e:'e⁻',g:'γ',f:'',x:'p'};
function partOf(st){if(st.mode!=='x'||!st.to)return PART[st.mode];const dz=st.from.Z-st.to.Z,dn=st.from.N-st.to.N;return dz?(dz>1?'2p':'p'):(dn>1?'2n':'n');}
const MODE_TXT={
  a:TX.decay_an_particle_i,
  b:TX.decay_one_neutron_turns,
  p:TX.decay_or_electron_capture,
  e:TX.electron_capture_the_nucleus,
  g:TX.radiation_the_nucleus_was,
  x:TX.proton_or_neutron_emission,
  f:TX.spontaneous_fission_the_nucleus
};

/* ================= stav ================= */
const state={mode:'3d',color:'mode',paused:false,dirty:true,bgDirty:true,sel:null,chain:null,s:0,hold:0,hover:null,auto:false};
const cam={yaw:0.75,elev:0.85,hs:1,pf:1,fit:0.9,zoom:1,tx:HOME.tx,ty:HOME.ty,tz:0};
const goal=Object.assign({},cam);
let view3={yaw:0.75,elev:0.85};

/* ================= projekce ================= */
let cyw=1,syw=0,se=1,ce=0,SZ=S0,PX=0,PY=0,FS=1;
function camPrep(){cyw=Math.cos(cam.yaw);syw=Math.sin(cam.yaw);se=Math.sin(cam.elev);ce=Math.cos(cam.elev);SZ=S0*cam.zoom*cam.fit;}
function pr(x,y,z){
  const dx=x-cam.tx,dy=y-cam.ty,dz=(z-cam.tz)*cam.hs;
  const x1=dx*cyw-dy*syw,y1=dx*syw+dy*cyw;
  const up=y1*se+dz*ce,d=-y1*ce+dz*se;
  const k=1+cam.pf*(DP/(DP-d)-1);
  PX=CX+SZ*x1*k;PY=CY-SZ*up*k;
}

/* ================= barvy ================= */
const CATC={s:[29,29,31],b:[185,208,255],p:[255,195,184],a:[201,236,196],f:[213,216,222],x:[213,216,222]};
const rgb=(c,m)=>'rgb('+Math.round(c[0]*m)+','+Math.round(c[1]*m)+','+Math.round(c[2]*m)+')';
function tileRGB(t){
  if(state.color==='mode'||!t.hl)return CATC[t.cat]||CATC.f;
  const u=Math.pow(Math.max(0,Math.min(1,(Math.log10(t.hl)+6)/20)),0.6);
  return[232+(44-232)*u,238+(95-238)*u,251+(214-251)*u];
}

/* ================= pomocné kreslení ================= */
function chev(ctx,x,y,a,len,sp){
  ctx.beginPath();
  ctx.moveTo(x-Math.cos(a-sp)*len,y-Math.sin(a-sp)*len);ctx.lineTo(x,y);
  ctx.lineTo(x-Math.cos(a+sp)*len,y-Math.sin(a+sp)*len);ctx.stroke();
}
function haloText(ctx,t,x,y,size,col,align){
  ctx.font=Math.round(size*FS)+'px '+FONT;ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';
  ctx.strokeStyle=PAPER;ctx.lineWidth=6;ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y);
}
function wl(ctx,x1,y1,x2,y2,seed,amp){
  const L=Math.hypot(x2-x1,y2-y1);if(L<1)return;const n=Math.max(2,Math.ceil(L/7)),nx=-(y2-y1)/L,ny=(x2-x1)/L,p1=seed*1.7,p2=seed*2.9;
  ctx.beginPath();for(let i=0;i<=n;i++){const s=L*i/n,o=(amp||1.2)*(Math.sin(s/37+p1)+0.6*Math.sin(s/13+p2));
    const x=x1+(x2-x1)*i/n+nx*o,y=y1+(y2-y1)*i/n+ny*o;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.stroke();
}
function circ(ctx,x,y,r,wob,seed){
  const p=seed*1.3;ctx.beginPath();
  for(let i=0;i<=28;i++){const a=i/28*TAU,rr=r+wob*Math.sin(a*2+p)+wob*0.5*Math.sin(a*3+p*1.7);const X=x+Math.cos(a)*rr,Y=y+Math.sin(a)*rr;if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);}
  ctx.closePath();
}

/* ================= pozadí: osy + sloupky jader ================= */
const canvas=document.getElementById('cv'),stage=document.getElementById('stage'),slide=document.getElementById('slide');
const bg=document.createElement('canvas'),bgx=bg.getContext('2d');
const v={ctx:canvas.getContext('2d'),k:1,cssW:1000};
const SX=new Float32Array(T.length),SY=new Float32Array(T.length);
const QV=new Uint8Array(T.length),QD=new Float32Array(T.length*16);
const order=T.map((t,i)=>i);
const ELLAB=[[TX.iron,'Fe-56'],[TX.tin,'Sn-120'],[TX.lead,'Pb-208'],[TX.uranium,'U-238']];
const REGLAB=[[TX.too_many_neutrons,122,38,BLUE],[TX.too_many_protons,30,66,RED],[TX.too_heavy,96,101,GREEN]];

function axisLine(g,x1,y1,x2,y2,seed){
  pr(x1,y1,0);const ax=PX,ay=PY;pr(x2,y2,0);const bx=PX,by=PY;
  g.strokeStyle=INK;g.lineWidth=2.2;wl(g,ax,ay,bx,by,seed,1.1);
  chev(g,bx,by,Math.atan2(by-ay,bx-ax),11,0.5);
  return[bx,by,Math.atan2(by-ay,bx-ax)];
}
function renderBg(){
  const g=bgx;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,bg.width,bg.height);g.setTransform(v.k,0,0,v.k,0,0);
  g.lineCap='round';g.lineJoin='round';g.globalAlpha=1;
  camPrep();
  const small=v.cssW<560,hs=cam.hs,sides=hs>0.02&&cam.elev<1.5;
  /* osy */
  const eN=axisLine(g,-3,-3,163,-3,3),eZ=axisLine(g,-3,-3,-3,101.6,5);
  g.strokeStyle=INK;g.lineWidth=1.8;
  [50,100,150].forEach(n=>{pr(n,-3,0);const x=PX,y=PY;pr(n,-5,0);g.beginPath();g.moveTo(x,y);g.lineTo(PX,PY);g.stroke();
    if(!small)haloText(g,String(n),PX+(PX-x)*1.6,PY+(PY-y)*1.6+2,18,SOFT);});
  [50,100].forEach(z=>{pr(-3,z,0);const x=PX,y=PY;pr(-5,z,0);g.beginPath();g.moveTo(x,y);g.lineTo(PX,PY);g.stroke();
    if(!small)haloText(g,String(z),PX+(PX-x)*2.4,PY+(PY-y)*2.4,18,SOFT);});
  /* přímka N = Z */
  pr(92,92,0);const nzx=PX,nzy=PY;pr(0,0,0);const d0x=PX,d0y=PY;pr(100,100,0);
  g.strokeStyle=GRAY;g.lineWidth=2;g.setLineDash([9,7]);g.beginPath();g.moveTo(d0x,d0y);g.lineTo(PX,PY);g.stroke();g.setLineDash([]);
  /* řazení zezadu dopředu */
  order.sort((a,b)=>{const A=T[a],B=T[b];return(B.N*syw+B.Z*cyw)-(A.N*syw+A.Z*cyw);});
  const px=SZ,labels=!sides&&px>=20;
  g.lineWidth=px>9?1:0.7;
  const q=new Float32Array(16);
  QV.fill(0);
  for(let oi=0;oi<order.length;oi++){
    const t=T[order[oi]],cx=t.N+t.ox,cy=t.Z+t.oy,w=t.hw,zt=t.h;
    pr(cx,cy,zt);const mx=PX,my=PY;
    SX[t.i]=mx;SY[t.i]=my;
    if(mx<-60||mx>W+60||my<-60||my>H+200)continue;
    pr(cx-w,cy-w,zt);q[0]=PX;q[1]=PY;pr(cx+w,cy-w,zt);q[2]=PX;q[3]=PY;
    pr(cx+w,cy+w,zt);q[4]=PX;q[5]=PY;pr(cx-w,cy+w,zt);q[6]=PX;q[7]=PY;
    const c=tileRGB(t);
    QV[t.i]=1;for(let j=0;j<8;j++)QD[t.i*16+j]=q[j];
    g.strokeStyle=t.cat==='s'?'rgba(251,251,250,.35)':(px>9?'rgba(29,29,31,.5)':'rgba(29,29,31,.28)');
    if(sides){
      pr(cx-w,cy-w,0);q[8]=PX;q[9]=PY;pr(cx+w,cy-w,0);q[10]=PX;q[11]=PY;
      pr(cx+w,cy+w,0);q[12]=PX;q[13]=PY;pr(cx-w,cy+w,0);q[14]=PX;q[15]=PY;
      QV[t.i]=2;for(let j=8;j<16;j++)QD[t.i*16+j]=q[j];
      /* stěna kolmá k ose N */
      let a=syw<0?1:3,b=syw<0?2:0;
      g.fillStyle=t.cat==='s'?'#34343a':rgb(c,0.9);
      g.beginPath();g.moveTo(q[a*2],q[a*2+1]);g.lineTo(q[b*2],q[b*2+1]);g.lineTo(q[8+b*2],q[9+b*2]);g.lineTo(q[8+a*2],q[9+a*2]);g.closePath();g.fill();g.stroke();
      /* stěna kolmá k ose Z */
      a=cyw<0?2:0;b=cyw<0?3:1;
      g.fillStyle=t.cat==='s'?'#4a4a52':rgb(c,0.72);
      g.beginPath();g.moveTo(q[a*2],q[a*2+1]);g.lineTo(q[b*2],q[b*2+1]);g.lineTo(q[8+b*2],q[9+b*2]);g.lineTo(q[8+a*2],q[9+a*2]);g.closePath();g.fill();g.stroke();
    }
    g.fillStyle=rgb(c,1);
    g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.lineTo(q[4],q[5]);g.lineTo(q[6],q[7]);g.closePath();g.fill();g.stroke();
    if(labels){
      g.fillStyle=t.cat==='s'?PAPER:INK;g.textAlign='center';g.textBaseline='middle';
      g.font=Math.round(px*0.44)+'px '+FONT;g.fillText(t.el,mx,my+px*0.12);
      g.font=Math.round(px*0.27)+'px '+FONT;g.fillText(String(t.A),mx,my-px*0.24);
    }
  }
  /* popisky os a oblastí */
  haloText(g,TX.neutrons_n,eN[0]-10,eN[1]+(sides?24:-20),22,INK,'right');
  haloText(g,TX.protons_z,eZ[0]+16,eZ[1]+12,22,INK,'left');
  if(!small)haloText(g,'N = Z',nzx-10,nzy-8,19,SOFT,'right');
  if(sides&&hs>0.6){
    pr(-3,-3,0);const ax=PX,ay=PY;pr(-3,-3,HSC*60);
    g.strokeStyle=INK;g.lineWidth=2.2;wl(g,ax,ay,PX,PY,9,1.1);chev(g,PX,PY,Math.atan2(PY-ay,PX-ax),11,0.5);
    if(!small)haloText(g,TX.energy_to_release,PX,PY-16,20,INK);
  }
  if(!small&&cam.zoom<2.2){
    REGLAB.forEach(r=>{pr(r[1],r[2],0);haloText(g,r[0],PX,PY,22,r[3]);});
    ELLAB.forEach(e=>{const t=BYNAME[e[1]];if(state.sel===t)return;
      const x=SX[t.i],y=SY[t.i];
      g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.moveTo(x-3,y-3);g.lineTo(x-20,y-24);g.stroke();
      haloText(g,e[0],x-24,y-34,20,INK,'right');});
  }
}

/* ================= vrstva nad pozadím: řada, značka, popisky ================= */
function nodeXY(n,lift){const t=n.tile;pr(t.N+t.ox,t.Z+t.oy,t.h+(lift||0));return[PX,PY];}
const ease=f=>f<0.5?2*f*f:1-2*(1-f)*(1-f);
function drawOverlay(ctx){
  camPrep();
  ctx.lineCap='round';ctx.lineJoin='round';
  const ch=state.chain;
  if(state.hover&&state.hover!==state.sel){
    const t=state.hover,x=SX[t.i],y=SY[t.i];
    circ(ctx,x,y,Math.max(9,SZ*0.8),1,t.i);ctx.strokeStyle=PAPER;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.stroke();
    haloText(ctx,CZ[t.Z]+'-'+t.A,x,y-Math.max(22,SZ*0.8+14),22,INK);
  }
  if(!ch)return;
  const P=ch.nodes.map(n=>nodeXY(n));
  const si=Math.min(Math.floor(state.s),ch.n),f=Math.min(1,(state.s-si)/0.72);
  /* šipky řady */
  for(let pass=0;pass<2;pass++)for(let i=0;i<ch.n;i++){
    const st=ch.steps[i];if(!st.to||st.mode==='g')continue;
    const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2)continue;
    const bend=((i*37)%5-2)*0.05*L,mx=(a[0]+b[0])/2-dy/L*bend,my=(a[1]+b[1])/2+dx/L*bend;
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(mx,my,b[0],b[1]);
    if(pass===0){ctx.globalAlpha=1;ctx.strokeStyle=PAPER;ctx.lineWidth=8;ctx.stroke();}
    else{
      ctx.globalAlpha=i<state.s?1:0.5;ctx.strokeStyle=STRONG[st.mode];ctx.lineWidth=3;ctx.stroke();
      if(L>9){const ang=Math.atan2(b[1]-my,b[0]-mx);ctx.lineWidth=3.2;chev(ctx,b[0],b[1],ang,Math.min(11,L*0.5),0.5);}
    }
  }
  ctx.globalAlpha=1;
  /* začátek a konec */
  const first=P[0],last=P[P.length-1],r0=Math.max(10,SZ*0.85);
  [[first,ch.nodes[0],-1],[last,ch.nodes[ch.nodes.length-1],1]].forEach((e,k)=>{
    if(k===1&&ch.n===0)return;
    circ(ctx,e[0][0],e[0][1],r0,1.1,k*5+2);ctx.strokeStyle=PAPER;ctx.lineWidth=6.5;ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();
  });
  /* letící částice */
  if(si<ch.n&&state.s>si&&f<1){
    const st=ch.steps[si],p=P[si],sym=partOf(st);
    if(sym){
      const ang=-1.15+(si%3-1)*0.5,rr=st.mode==='e'?(1-f)*70+10:f*70+10;
      const x=p[0]+Math.cos(ang)*rr,y=p[1]+Math.sin(ang)*rr;
      ctx.globalAlpha=st.mode==='e'?Math.min(1,f*3):1-f*f;
      ctx.beginPath();ctx.arc(x,y,5,0,TAU);ctx.fillStyle=STRONG[st.mode];ctx.strokeStyle=PAPER;ctx.lineWidth=2.6;ctx.stroke();ctx.fill();
      haloText(ctx,sym,x+18,y-8,26,STRONG[st.mode]);
      ctx.globalAlpha=1;
    }
  }
  /* sledované jádro */
  let mxy;
  if(si>=ch.n||!ch.steps[si].to)mxy=P[Math.min(si,P.length-1)];
  else{
    const a=ch.nodes[si].tile,b=ch.nodes[si+1].tile,e=ease(f);
    pr(a.N+(b.N-a.N)*e,a.Z+(b.Z-a.Z)*e,a.h+(b.h-a.h)*e+Math.sin(Math.PI*e)*2.2);mxy=[PX,PY];
  }
  circ(ctx,mxy[0],mxy[1],Math.max(7.5,SZ*0.5),0.8,11);
  ctx.strokeStyle=PAPER;ctx.lineWidth=5;ctx.stroke();ctx.fillStyle=YEL;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.6;ctx.stroke();
  /* popisky */
  const n0=ch.nodes[0],n1=ch.nodes[ch.nodes.length-1];
  haloText(ctx,czName(n0),first[0],first[1]-r0-16,26,INK);
  if(ch.n>0&&(Math.abs(last[0]-first[0])>60||Math.abs(last[1]-first[1])>40))
    haloText(ctx,czName(n1)+(ch.fission?'':TX.stable),last[0],last[1]+r0+18,24,INK);
  if(state.paused&&ch.n)haloText(ctx,TX.paused_click_beside_the,W-14,22,19,SOFT,'right');
}

/* ================= DOM ================= */
const $=id=>document.getElementById(id);
const fm=$('fm'),meta=$('meta'),pol=$('pol'),stp=$('stp'),stpOut=$('stpOut'),pauseB=$('pause'),ex=$('ex');
let shownStep=-2;
function counts(ch){
  const c={a:0,b:0,p:0,g:0,x:0};ch.steps.forEach(s=>{const m=s.mode==='e'?'p':s.mode;if(c[m]!==undefined)c[m]++;});
  const out=[];if(c.a)out.push(c.a+'× α');if(c.b)out.push(c.b+'× β⁻');if(c.p)out.push(c.p+TX.or_e_capture);if(c.g)out.push(c.g+'× γ');if(c.x)out.push(c.x+TX.p_or_n_emission);
  return out.join(', ');
}
function chainHTML(ch,si){
  let h='<div class="chain">';
  ch.nodes.forEach((n,i)=>{
    h+='<button type="button" data-s="'+i+'" class="'+(i===si?'cur':(i<si?'past':''))+'" title="'+czName(n)+'">'+n.el+'-'+n.A+n.m+'</button>';
    if(i<ch.n){const st=ch.steps[i];h+='<span class="ar c-'+st.mode+'">'+(st.to?(st.mode==='e'?'β⁺':partOf(st))+'→':TX.fission)+'</span>';}
  });
  return h+'</div>';
}
const LEG=TX.a_top_number_of;
function updateInfo(force){
  const ch=state.chain;
  if(!ch){
    if(shownStep===-1&&!force)return;shownStep=-1;
    meta.textContent=T.length.toLocaleString(TX.LOCALE)+TX.nuclei_z_1_to;pol.textContent='';
    stp.max=1;stp.value=0;stp.disabled=true;stpOut.textContent='–';
    fm.innerHTML=TX.click_a_nucleus_on
      +TX.neutron_proton_z_1
      +TX.each_decay_moves_the;
    return;
  }
  const si=Math.min(Math.floor(state.s+1e-6),ch.n);
  if(si===shownStep&&!force)return;shownStep=si;
  const n0=ch.nodes[0],cur=ch.nodes[Math.min(si,ch.nodes.length-1)];
  meta.textContent=czName(cur)+' · Z = '+cur.Z+' · N = '+cur.N;
  stp.disabled=ch.n===0;stp.max=Math.max(1,ch.n);stp.value=si;stpOut.textContent=ch.n?si+TX.of+ch.n:'–';
  const nl=ch.nodes[ch.nodes.length-1];
  pol.textContent=ch.n?czName(n0)+' → '+(ch.fission?TX.fission:czName(nl))+' · '+ch.n+(ch.n===1?TX.decay:(ch.n<5?TX.decays:TX.decays_2)):czName(n0)+TX.is_stable;
  let h;
  if(ch.n===0){
    h='<div class="fm-row">'+nucH(n0)+TX.stable_2
     +TX.the_nucleus+czName(n0)+TX.lies_at_the_bottom+n0.Z+TX.protons_and+n0.N+TX.neutrons_and_does_not+LEG;
  }else if(si>=ch.n){
    h='<div class="fm-row">'+nucH(nl)+'<span class="res" style="font-family:inherit;font-size:.7em">'+(ch.fission?TX.fission:TX.stable_3)+'</span></div>'
     +TX.end_of_the_chain+(ch.fission?czName(nl)+TX.most_often_undergoes_spontaneous:czName(nl)+TX.is_stable_and_decays)+TX.path_from_the_nucleus+czName(n0)+': <b>'+counts(ch)+'</b>.</p>'
     +chainHTML(ch,si)+LEG;
  }else{
    const st=ch.steps[si],m=st.mode;
    let eq;
    if(!st.to)eq=nucH(st.from)+TX.two_smaller_nuclei;
    else if(m==='e')eq=nucH(st.from)+'<span>+</span><span class="c-e">e⁻</span><span>→</span>'+nucH(st.to);
    else eq=nucH(st.from)+'<span>→</span>'+nucH(st.to)+'<span>+</span><span class="c-'+m+'">'+partOf(st)+'</span>';
    h='<div class="fm-row">'+eq+'</div>'
     +TX.half_life_t+hlText(st.hl)+'</b></div>'
     +'<p class="fm-text">'+MODE_TXT[m]+(st.bf<0.995?TX.about+two(st.bf*100)+TX.of_nuclei_take_this:'')+(m!=='x'?' <a href="#prehled" data-ov="'+m+TX.what_it_looks_like:'')+'</p>'
     +chainHTML(ch,si)+LEG;
  }
  fm.innerHTML=h;
}
fm.addEventListener('click',e=>{
  const a=e.target.closest('[data-ov]');if(a){e.preventDefault();goOverview(a.dataset.ov);return;}
  const b=e.target.closest('button[data-s]');if(!b||!state.chain)return;
  state.s=+b.dataset.s;setPaused(true);updateInfo(true);state.dirty=true;
});

/* ================= výběr, kamera ================= */
function setPaused(p){state.paused=p;pauseB.textContent=p?TX.play:TX.pause;state.dirty=true;}
function frameChain(){
  const ch=state.chain;if(!ch)return;
  let n0=1e9,n1=-1e9,z0=1e9,z1=-1e9,hsum=0;
  ch.nodes.forEach(n=>{n0=Math.min(n0,n.N);n1=Math.max(n1,n.N);z0=Math.min(z0,n.Z);z1=Math.max(z1,n.Z);hsum+=n.tile.h;});
  if(ch.n===0){if(goal.zoom>1.3){goal.tx=n0;goal.ty=z0;goal.tz=hsum;}return;}
  const zw=W*0.5/((n1-n0+8)*S0*goal.fit),zh=H*0.5/((z1-z0+8)*S0*goal.fit);
  goal.zoom=Math.max(1.6,Math.min(4.2,zw,zh));
  goal.tx=(n0+n1)/2;goal.ty=(z0+z1)/2;goal.tz=hsum/ch.nodes.length;
}
function select(t,fromList){
  state.sel=t;state.chain=t?buildChain(t.name):null;state.s=0;state.hold=0;shownStep=-2;
  if(!fromList)ex.value=(t&&ex.querySelector('option[value="'+t.name+'"]'))?t.name:'';
  frameChain();updateInfo(true);state.bgDirty=true;state.dirty=true;
}
let lastMap='3d';
function setMode(m,fromHash){
  state.mode=m;const ovm=(m==='prehled'||m==='vyuziti'||m==='skaut'||m==='uvod'||m==='stavebnice');$('bX').setAttribute('aria-pressed',m==='stavebnice'?'true':'false');$('stav').hidden=m!=='stavebnice';$('bI').setAttribute('aria-pressed',m==='uvod'?'true':'false');$('intro').hidden=m!=='uvod';if(typeof IN!=='undefined')IN.show(m==='uvod');
  $('b2').setAttribute('aria-pressed',m==='2d'?'true':'false');$('b3').setAttribute('aria-pressed',m==='3d'?'true':'false');
  $('bP').setAttribute('aria-pressed',m==='prehled'?'true':'false');$('bU').setAttribute('aria-pressed',m==='vyuziti'?'true':'false');$('bS').setAttribute('aria-pressed',m==='skaut'?'true':'false');
  $('bar').dataset.mode=ovm?m:'map';$('secMap').hidden=ovm;$('ov').hidden=m!=='prehled';$('use').hidden=m!=='vyuziti';$('sto').hidden=m!=='skaut';
  if(typeof OV!=='undefined')OV.show(m==='prehled');if(typeof EX!=='undefined')EX.show(m);
  if(ovm){state.dirty=true;if(!fromHash){try{if(location.hash!=='#'+m)location.hash=m;}catch(e){}}return;}
  lastMap=m;slide.dataset.mode=m;
  $('g3').hidden=(m!=='3d');
  if(m==='2d'){goal.yaw=0;goal.elev=Math.PI/2;goal.hs=0;goal.pf=0;goal.fit=0.99;}
  else{goal.yaw=view3.yaw;goal.elev=view3.elev;goal.hs=1;goal.pf=1;goal.fit=0.9;}
  if(goal.zoom<1.3)goHome();
  state.dirty=true;
  if(!fromHash){try{if(location.hash!=='#'+m)location.hash=m;}catch(e){}}
}
function setColor(c){state.color=c;slide.dataset.color=c;$('cMode').setAttribute('aria-pressed',c==='mode'?'true':'false');$('cHl').setAttribute('aria-pressed',c==='hl'?'true':'false');state.bgDirty=true;}
function setAuto(on){state.auto=on;$('auto').setAttribute('aria-pressed',on?'true':'false');state.dirty=true;}
function preset(y,e,z,tx,ty){view3={yaw:y,elev:e};goal.zoom=z;goal.tx=tx;goal.ty=ty;goal.tz=0;
  let dy=y-cam.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));cam.yaw=y-dy;goal.yaw=y;goal.elev=e;setAuto(false);}

$('b2').addEventListener('click',()=>setMode('2d'));
$('b3').addEventListener('click',()=>setMode('3d'));
$('bP').addEventListener('click',()=>setMode('prehled'));
$('bI').addEventListener('click',()=>setMode('uvod'));
$('bX').addEventListener('click',()=>setMode('stavebnice'));
$('bU').addEventListener('click',()=>setMode('vyuziti'));
$('bS').addEventListener('click',()=>setMode('skaut'));
window.addEventListener('hashchange',()=>{const h=location.hash.replace('#','');if(h==='2d'||h==='3d'||h==='prehled'||h==='vyuziti'||h==='skaut'||h==='uvod'||h==='stavebnice')setMode(h,true);});
$('cMode').addEventListener('click',()=>setColor('mode'));
$('cHl').addEventListener('click',()=>setColor('hl'));
$('vObl').addEventListener('click',()=>preset(0.75,0.85,0.92,66,41));
$('vAlong').addEventListener('click',()=>preset(0.983,0.6,1.0,60,39));
$('vSide').addEventListener('click',()=>preset(-0.59,0.28,1,HOME.tx,HOME.ty));
$('auto').addEventListener('click',()=>setAuto(!state.auto));
$('zi').addEventListener('click',()=>{goal.zoom=Math.min(8,goal.zoom*1.4);});
$('zo').addEventListener('click',()=>{goal.zoom=Math.max(0.9,goal.zoom/1.4);if(goal.zoom<1.05)goHome();});
$('zall').addEventListener('click',goHome);
ex.addEventListener('change',()=>{if(ex.value)select(BYNAME[ex.value],true);else select(null,true);});
stp.addEventListener('input',()=>{state.s=+stp.value;setPaused(true);updateInfo();});
function toggleRun(){
  if(state.mode!=='prehled'&&state.paused&&state.chain&&state.s>=state.chain.n){state.s=0;state.hold=0;}
  setPaused(!state.paused);updateInfo();
}
pauseB.addEventListener('click',toggleRun);
function goMap(name){setMode(lastMap);select(BYNAME[name]);try{window.scrollTo(0,$('secMap').getBoundingClientRect().top+window.scrollY-70);}catch(e){}}
function goOverview(t){setMode('prehled');if(t&&t!=='T')OV.setType(t);const el=$(t==='T'?'sB':'ov');try{window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-70);}catch(e){}}

/* ukazatel: klik = výběr, tažení = posun (2D) nebo otáčení (3D) */
function evXY(e){const r=canvas.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];}
/* výběr: ve 2D podle buňky pod kurzorem, ve 3D podle obrysu sloupku (zepředu dozadu) */
function hullHit(P,x,y){
  P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p);}
  for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p);}
  const h=lo.slice(0,-1).concat(up.slice(0,-1));
  for(let i=0;i<h.length;i++){if(cr(h[i],h[(i+1)%h.length],[x,y])<0)return false;}
  return h.length>=3;
}
function pick(x,y){
  if(cam.hs<0.02&&cam.pf<0.02&&Math.abs(cam.elev-Math.PI/2)<0.02&&Math.abs(cam.yaw)<0.01){
    const N=Math.round(cam.tx+(x-CX)/SZ),Z=Math.round(cam.ty-(y-CY)/SZ);
    return BYZN[Z*200+N]||null;
  }
  for(let oi=order.length-1;oi>=0;oi--){
    const i=order[oi],m=QV[i];if(!m)continue;
    const b=i*16,np=m===2?8:4;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(let j=0;j<np;j++){const px=QD[b+j*2],py=QD[b+j*2+1];if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;}
    if(x<x0-1||x>x1+1||y<y0-1||y>y1+1)continue;
    const P=[];for(let j=0;j<np;j++)P.push([QD[b+j*2],QD[b+j*2+1]]);
    if(hullHit(P,x,y))return T[i];
  }
  let best=null,bd=Math.max(6,SZ*0.6);bd*=bd;
  for(let i=0;i<T.length;i++){const dx=SX[i]-x,dy=SY[i]-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=T[i];}}
  return best;
}
let drag=null;
stage.addEventListener('pointerdown',e=>{
  drag={x:e.clientX,y:e.clientY,yaw:cam.yaw,elev:cam.elev,tx:cam.tx,ty:cam.ty,moved:false,touch:e.pointerType==='touch'};
  try{stage.setPointerCapture(e.pointerId);}catch(_){}
});
stage.addEventListener('pointermove',e=>{
  if(!drag){
    if(e.pointerType==='touch')return;
    const p=evXY(e),t=pick(p[0],p[1]);
    if(t!==state.hover){state.hover=t;state.dirty=true;}
    return;
  }
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<5)return;
  drag.moved=true;stage.classList.add('drag');state.hover=null;
  if(state.mode==='2d'){
    const kc=W/canvas.getBoundingClientRect().width/(S0*cam.zoom*cam.fit);
    cam.tx=goal.tx=drag.tx-dx*kc;
    if(!drag.touch||cam.zoom>1.05)cam.ty=goal.ty=drag.ty+dy*kc;
    state.bgDirty=true;
  }else{
    cam.yaw=goal.yaw=drag.yaw-dx*0.008;
    if(!drag.touch||cam.zoom>1.05)cam.elev=goal.elev=Math.max(0.12,Math.min(1.45,drag.elev+dy*0.006));
    view3={yaw:cam.yaw,elev:cam.elev};setAuto(false);state.bgDirty=true;
  }
});
function endDrag(e){
  if(drag&&!drag.moved&&e.type==='pointerup'){const p=evXY(e),t=pick(p[0],p[1]);if(t){select(t);if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)setPaused(true);}else toggleRun();}
  drag=null;stage.classList.remove('drag');
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
stage.addEventListener('pointerleave',()=>{if(state.hover){state.hover=null;state.dirty=true;}});

/* ================= velikost plátna, smyčka ================= */
const dpr=Math.min(window.devicePixelRatio||1,2);
function fit(){
  const r=stage.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width));
  const w=Math.round(cw*dpr),h=Math.round(cw*H/W*dpr);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;bg.width=w;bg.height=h;}
  v.k=w/W;v.cssW=cw;FS=Math.max(1,Math.min(1.9,640/cw));state.bgDirty=true;
}
if('ResizeObserver' in window)new ResizeObserver(fit).observe(stage);
fit();
