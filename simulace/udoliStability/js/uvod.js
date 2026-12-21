/* Údolí stability – úvod */
'use strict';
/* ================= ÚVOD ================= */
const IN=(function(){
const clamp=(x,a,b)=>x<a?a:(x>b?b:x);
const hash=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const PROTC='#ffc3b8',NEUTC='#b9d0ff';
const st={on:false,t:0,r:'a',pb:1.3,iso:'U-238',rt:0,parts:[],spawn:0};
const cz=(x,d)=>x.toFixed(d).replace('.',TX.DEC);

function mkS(stId,cvId){
  const s=$(stId),cv=$(cvId),o={st:s,cv,ctx:cv.getContext('2d'),k:1,fs:1};
  function f(){const r=s.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width)),w=Math.round(cw*dpr),h=Math.round(cw*660/1040*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}o.k=w/1040;o.fs=clamp(600/cw,1,1.5);}
  if('ResizeObserver' in window)new ResizeObserver(f).observe(s);f();
  s.addEventListener('click',()=>toggleRun());return o;
}
const SW=mkS('stW','cvW'),SN=mkS('stN','cvN'),SR=mkS('stR','cvR');
function begin(o){const c=o.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,o.cv.width,o.cv.height);c.setTransform(o.k,0,0,o.k,0,0);
  c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);FS=o.fs;return c;}
function txt(c,t,x,y,size,col,align){haloText(c,t,x,y,size||20,col||INK,align);}
function ln(c,x0,y0,x1,y1,col,w,seed){c.strokeStyle=col||INK;c.lineWidth=w||2.4;wl(c,x0,y0,x1,y1,seed||1,0.8);}
function wrect(c,x0,y0,x1,y1,fill,seed,lw){if(fill){c.fillStyle=fill;c.fillRect(x0,y0,x1-x0,y1-y0);}
  c.strokeStyle=INK;c.lineWidth=lw||2.2;wl(c,x0,y0,x1,y0,seed,0.8);wl(c,x1,y0,x1,y1,seed+1,0.8);wl(c,x1,y1,x0,y1,seed+2,0.8);wl(c,x0,y1,x0,y0,seed+3,0.8);}
function ring(c,x,y,r,fill,seed,lw,col){circ(c,x,y,r,Math.min(1.4,r*0.04),seed||1);if(fill){c.fillStyle=fill;c.fill();}c.strokeStyle=col||INK;c.lineWidth=lw||2.2;c.stroke();}
function arrow(c,x0,y0,x1,y1,col,w,bend){
  const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,b=bend||0,cx=mx-dy/L*b,cy=my+dx/L*b;
  c.strokeStyle=col||INK;c.lineWidth=w||2.2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();chev(c,x1,y1,Math.atan2(y1-cy,x1-cx),11,0.5);}
function wave(c,x0,y0,x1,y1,col,w,ph){ /* vlnovka fotonu */
  const L=Math.hypot(x1-x0,y1-y0);if(L<2)return;const ux=(x1-x0)/L,uy=(y1-y0)/L;c.strokeStyle=col;c.lineWidth=w||2.4;c.beginPath();
  for(let s=0;s<=L;s+=3){const a=Math.sin(s/7+(ph||0))*5;const x=x0+ux*s-uy*a,y=y0+uy*s+ux*a;s?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
function star(c,x,y,r,col,a){c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();for(let k=0;k<8;k++){const an=k*Math.PI/4;c.moveTo(x+Math.cos(an)*r*0.35,y+Math.sin(an)*r*0.35);c.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);}c.stroke();c.globalAlpha=1;}

/* ---------- slid 1: proč se jádra rozpadají ---------- */
const NUC=[];(function(){ /* šestiúhelníkové shluky, 37 nukleonů */
  const R=24;for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){const s=-q-r;if(Math.abs(s)>3)continue;
    NUC.push({x:R*1.75*(q+r/2),y:R*1.52*r,p:false});}
  NUC.sort((a,b)=>hash(a.x*3+a.y)-hash(b.x*3+b.y));NUC.forEach((n,i)=>n.p=i%2===0&&i<34);
})();
const EDGE=NUC.map((n,i)=>i).filter(i=>NUC[i].p&&Math.hypot(NUC[i].x,NUC[i].y)>60);
const BE=[[2,1.11],[3,2.83],[4,7.07],[6,5.33],[7,5.61],[9,6.46],[12,7.68],[16,7.98],[20,8.03],[24,8.26],[28,8.45],[32,8.49],[40,8.55],[56,8.79],[62,8.79],[80,8.71],[100,8.6],[120,8.5],[140,8.38],[160,8.25],[180,8.1],[208,7.87],[238,7.57],[250,7.5]];
function drawW(t){
  const c=begin(SW),cx=260,cy=310;
  txt(c,TX.nucleus_37_nucleons,cx,70,22,INK,'center');
  const k=Math.floor(t/3.2)%EDGE.length,sel=NUC[EDGE[k]],ph=(t%3.2)/3.2,fade=Math.min(1,ph*4,(1-ph)*5);
  /* odpuzování: ke všem protonům */
  c.globalAlpha=fade;NUC.forEach(n=>{if(!n.p||n===sel)return;const dx=n.x-sel.x,dy=n.y-sel.y,d=Math.hypot(dx,dy);
    c.strokeStyle=RED;c.lineWidth=1.4;c.setLineDash([4,5]);c.beginPath();c.moveTo(cx+sel.x,cy+sel.y);c.lineTo(cx+n.x,cy+n.y);c.stroke();c.setLineDash([]);});c.globalAlpha=1;
  NUC.forEach((n,i)=>{ring(c,cx+n.x,cy+n.y,21.5,n.p?PROTC:NEUTC,i+3,1.8);});
  /* silná síla: jen sousedé */
  c.globalAlpha=fade;NUC.forEach(n=>{if(n===sel)return;const d=Math.hypot(n.x-sel.x,n.y-sel.y);if(d>48)return;
    c.strokeStyle=GREEN;c.lineWidth=5;c.beginPath();c.moveTo(cx+sel.x,cy+sel.y);c.lineTo(cx+n.x,cy+n.y);c.stroke();});
  c.strokeStyle=INK;c.lineWidth=3.2;circ(c,cx+sel.x,cy+sel.y,26,1,9);c.stroke();
  /* vyletující proton: šipka ven */
  const ux=sel.x/Math.hypot(sel.x,sel.y),uy=sel.y/Math.hypot(sel.x,sel.y);arrow(c,cx+sel.x+ux*30,cy+sel.y+uy*30,cx+sel.x+ux*80,cy+sel.y+uy*80,RED,2.8,0);c.globalAlpha=1;
  NUC.forEach(n=>{if(n.p)txt(c,'+',cx+n.x,cy+n.y+8,22,INK,'center');});
  ring(c,52,555,10,PROTC,2,1.6);txt(c,'+',52,561,15,INK,'center');txt(c,TX.proton,70,561,18,INK,'left');
  ring(c,52,592,10,NEUTC,3,1.6);txt(c,TX.neutron,70,598,18,INK,'left');
  ln(c,165,555,195,555,GREEN,5,4);txt(c,TX.strong_force_holds_only,205,561,18,INK,'left');
  c.strokeStyle=RED;c.lineWidth=1.6;c.setLineDash([4,5]);c.beginPath();c.moveTo(165,592);c.lineTo(195,592);c.stroke();c.setLineDash([]);
  txt(c,TX.repulsion_from_all_protons,205,598,18,INK,'left');
  /* graf vazebné energie */
  const X0=600,X1=1000,Y0=520,Y1=150,ax=A=>X0+A/250*(X1-X0),ay=b=>Y0-b/9*(Y0-Y1);
  ln(c,X0,Y0,X1+10,Y0,INK,2.4,11);ln(c,X0,Y0,X0,Y1-20,INK,2.4,12);chev(c,X1+10,Y0,0,11,0.5);chev(c,X0,Y1-20,-Math.PI/2,11,0.5);
  txt(c,TX.mass_number_a,X1+6,Y0+44,19,INK,'right');
  txt(c,TX.binding_energy_per_nucleon,X0-10,Y1-34,19,INK,'left');
  [0,50,100,150,200,250].forEach(A=>{ln(c,ax(A),Y0,ax(A),Y0+7,INK,1.6,A);txt(c,String(A),ax(A),Y0+26,16,SOFT,'center');});
  [0,3,6,9].forEach(b=>{ln(c,X0-7,ay(b),X0,ay(b),INK,1.6,b);txt(c,String(b),X0-12,ay(b)+6,16,SOFT,'right');});
  c.strokeStyle=BLUE;c.lineWidth=3;c.beginPath();BE.forEach((p,i)=>{const x=ax(p[0]),y=ay(p[1]);i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
  [[4,'He-4',-12,6],[12,'C-12',8,22],[56,TX.fe_56_most_tightly,0,-16],[238,'U-238',0,-16],[2,'H-2',12,8]].forEach(q=>{const p=BE.find(b=>b[0]===q[0]);
    c.fillStyle=BLUE;c.beginPath();c.arc(ax(p[0]),ay(p[1]),5,0,TAU);c.fill();txt(c,q[1],ax(p[0])+q[2],ay(p[1])+q[3],17,INK,q[2]>0?'left':q[2]<0?'right':'center');});
  const pu=0.5+0.5*Math.sin(t*2.4);
  c.globalAlpha=0.55+0.45*pu;arrow(c,ax(14),ay(5.3),ax(48),ay(8.25),GREEN,3,-18);txt(c,TX.fusion,ax(10),ay(4.6),19,GREEN,'left');txt(c,TX.stars,ax(10),ay(4.15),17,GREEN,'left');
  arrow(c,ax(235),ay(7.15),ax(120),ay(7.95),RED,3,-16);txt(c,TX.decay_fission,ax(245),ay(6.6),19,RED,'right');c.globalAlpha=1;
  txt(c,TX.higher_more_tightly_bound,(X0+X1)/2,600,18,SOFT,'center');
  if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');
}

/* ---------- slid 2: odkud se izotopy vzaly ---------- */
const ISO=[['U-238',TX.uranium_238,4.468e9],['U-235',TX.uranium_235,7.04e8],['Th-232','thorium-232',1.405e10],['K-40',TX.potassium_40,1.248e9],['Pu-244','plutonium-244',8.0e7],['Ra-226','radium-226',1600]];
const AGE=4.54e9;
const frac=(T,tt)=>Math.pow(0.5,tt/T);
function pct(f){if(f<1e-4)return '≈ 0 %';if(f<0.01)return cz(f*100,2)+' %';return cz(f*100,f<0.1?1:0)+' %';}
const ST=[{x:110,t1:TX.big_bang,t2:TX.t_13_8_billion_years},{x:310,t1:TX.stars_2,t2:TX.fusion_up_to_fe},{x:520,t1:TX.supernovae,t2:TX.neutron_star_collisions},{x:730,t1:TX.earth_forms,t2:TX.t_4_6_billion_years},{x:935,t1:TX.today,t2:TX.only_long_lived_ones}];
function drawN(t){
  const c=begin(SN);const Y=150,cyc=13,ph=(t%cyc),act=Math.min(4,Math.floor(ph/1.2));
  for(let i=0;i<4;i++)arrow(c,ST[i].x+58,Y,ST[i+1].x-58,Y,i<act?INK:'#c7cbd3',2.4,-10);
  ST.forEach((s,i)=>{const on=i<=act,x=s.x;c.globalAlpha=on?1:0.3;
    if(i===0){star(c,x,Y,44,'#e5a50a',1);ring(c,x,Y,20,YEL,1,2.2);['H','He','Li'].forEach((e,j)=>txt(c,e,x-34+j*34,Y+70,18,INK,'center'));}
    if(i===1){c.fillStyle=YEL;c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?18:40;c.lineTo(x+Math.cos(a)*r,Y+Math.sin(a)*r);}c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke();
      ['C','O','Si','Fe'].forEach((e,j)=>txt(c,e,x-48+j*32,Y+70,18,INK,'center'));}
    if(i===2){star(c,x,Y,48,RED,1);ring(c,x,Y,16,PROTC,3,2.2);['Au','Pb','Th','U'].forEach((e,j)=>txt(c,e,x-48+j*32,Y+70,18,INK,'center'));}
    if(i===3){ring(c,x,Y,40,'#f4efe1',4,2);ring(c,x,Y,13,'#ffe36e',5,2);ring(c,x+30,Y-6,6,'#b9d0ff',6,1.8);txt(c,TX.sun_and_planets,x,Y+70,18,INK,'center');}
    if(i===4){ring(c,x,Y,34,'#b9d0ff',7,2.2);c.fillStyle='#c9ecc4';c.beginPath();c.ellipse(x-8,Y-6,14,10,0.4,0,TAU);c.fill();c.beginPath();c.ellipse(x+12,Y+12,9,7,-0.3,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=2.2;circ(c,x,Y,34,1,7);c.stroke();txt(c,'U, Th, K',x,Y+70,18,INK,'center');}
    txt(c,s.t1,x,Y-62,21,INK,'center');txt(c,s.t2,x,Y-40,16,SOFT,'center');c.globalAlpha=1;});
  /* graf: kolik zbylo */
  const run=clamp((ph-4.6)/6,0,1),tt=AGE*(1-Math.pow(1-run,2));
  wrect(c,30,280,1010,612,null,40,2);
  txt(c,TX.how_much_of_the,50,314,22,INK,'left');
  txt(c,TX.age_of_the_earth+cz(tt/1e9,2)+TX.billion_years,990,314,22,BLUE,'right');
  const BX0=250,BX1=880,by0=334;
  ISO.forEach((s,i)=>{const y=by0+i*43,f=frac(s[2],tt),sel=s[0]===st.iso;
    if(sel){c.fillStyle='rgba(255,227,110,.55)';c.fillRect(44,y-4,952,40);}
    txt(c,s[1],BX0-14,y+23,20,INK,'right');
    c.fillStyle='#eef2fb';c.fillRect(BX0,y+4,BX1-BX0,24);
    c.fillStyle=sel?BLUE:'#9fb6ea';c.fillRect(BX0,y+4,(BX1-BX0)*f,24);
    c.strokeStyle=INK;c.lineWidth=1.8;c.strokeRect(BX0,y+4,BX1-BX0,24);
    txt(c,pct(f),BX1+14,y+23,19,INK,'left');
    if(s[0]==='Ra-226'&&f<1e-4)txt(c,TX.still_forms_in_nature,BX0+12,y+23,16,SOFT,'left');
    if(s[0]==='Pu-244'&&f<1e-4)txt(c,TX.practically_absent_in_nature,BX0+12,y+23,16,SOFT,'left');});
  txt(c,'T = '+fmtT(ISO.find(s=>s[0]===st.iso)[2]),990,600,17,SOFT,'right');
  if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');
}
function fmtT(T){return T>=1e9?cz(T/1e9,T<1e10?2:1)+TX.billion_years:T>=1e6?cz(T/1e6,0)+TX.million_years:String(T).replace(/\B(?=(\d{3})+(?!\d))/g,TX.THOU)+TX.years_4;}
function updN(){
  const s=ISO.find(q=>q[0]===st.iso),f=frac(s[2],AGE);
  $('nMeta').textContent=s[1]+' · T = '+fmtT(s[2]);
  const r=AGE/s[2];
  $('nSub').innerHTML=s[1]+': (½)<sup>'+(r<1000?cz(r,r<10?2:1):TX.t_2_8_million)+'</sup> =';
  $('nRes').textContent=f<1e-4?'≈ 0':(cz(f,f<0.1?3:2)+' ('+pct(f)+')');
  const T={
    'U-238':TX.the_half_life_is,
    'U-235':TX.it_decays_about_six,
    'Th-232':TX.it_has_the_longest,
    'K-40':TX.about_8_is_left,
    'Pu-244':TX.a_half_life_of,
    'Ra-226':TX.almost_3_million_half};
  $('nTxt').textContent=T[s[0]];
}

/* ---------- slid 3: pohlcení záření ---------- */
const RT={
  a:{name:'α',col:GREEN,meta:TX.radiation_for_example_americium,v:240},
  b:{name:'β',col:BLUE,meta:TX.radiation_for_example_strontium,v:420},
  g:{name:'γ',col:GRAY,meta:TX.radiation_for_example_caesium,v:600},
  n:{name:'n',col:INK,meta:TX.neutrons_for_example_from,v:330}};
const LAY=()=>{const w=Math.max(4,st.pb*36);return[
  {k:TX.paper,x0:236,x1:244,fill:'#ffffff',d:TX.t_0_1_mm},
  {k:TX.aluminium,x0:390,x1:410,fill:'#d5d8de',d:'5 mm'},
  {k:TX.lead,x0:540,x1:540+w,fill:'#6b7080',d:cz(st.pb,1)+' cm'},
  {k:TX.water,x0:800,x1:870,fill:'#b9d0ff',d:'20 cm'}];};
const HVL=0.65,MU=Math.LN2/HVL;
function spawn(){const L=LAY(),u=Math.random(),y=88+Math.random()*150;let sx=0,zig=false;
  if(st.r==='a')sx=L[0].x0-Math.random()*4;
  else if(st.r==='b')sx=L[1].x0+3+Math.random()*(L[1].x1-L[1].x0-5);
  else if(st.r==='g'){const dpt=-Math.log(1-u)/MU;sx=dpt<st.pb?L[2].x0+dpt*36:9999;}
  else{sx=L[3].x0+15+Math.random()*50;zig=true;if(Math.random()<0.03)sx=L[2].x0+Math.random()*(L[2].x1-L[2].x0);}
  st.parts.push({x:118,y,y0:y,sx,zig,age:0,stop:-1,ph:Math.random()*6});}
const ATM=[];for(let r=0;r<4;r++)for(let q=0;q<13;q++)ATM.push({x:90+q*70+(hash(r*13+q)-0.5)*18,y:384+r*60+(hash(r*13+q+50)-0.5)*14,i:r*13+q});
function plen(P){let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;}
function pat(P,s){for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s<=l){const f=s/l;return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f];}s-=l;}return P[P.length-1];}
function nearest(P,x,y){let best=1e9,bs=0,acc=0;for(let i=1;i<P.length;i++){const ax=P[i-1][0],ay=P[i-1][1],dx=P[i][0]-ax,dy=P[i][1]-ay,l2=dx*dx+dy*dy,l=Math.sqrt(l2);
  const f=clamp(((x-ax)*dx+(y-ay)*dy)/l2,0,1),d=Math.hypot(ax+dx*f-x,ay+dy*f-y);if(d<best){best=d;bs=acc+f*l;}acc+=l;}return[best,bs];}
const SCR={};
function track(pts,v,t0,col,kind,ion,prob,w){const T={pts,v,t0,col,kind,ion,prob,w:w||3,L:plen(pts)};T.t1=t0+T.L/v;return T;}
function build(){
  const a=ATM.find(q=>q.i===19),b=ATM.find(q=>q.i===31),cap=ATM.find(q=>q.i===24);
  SCR.a={tr:[track([[40,472],[650,476]],150,0.2,GREEN,'line',44,1,6)]};
  SCR.b={tr:[track([[40,410],[230,440],[400,390],[560,500],[730,460],[880,540],[990,505]],300,0.2,BLUE,'line',38,0.33,2.4)]};
  const g1=track([[40,a.y],[a.x,a.y]],320,0.2,GRAY,'wave',0,0,2.4);
  SCR.g={tr:[g1,track([[a.x,a.y],[a.x+60,a.y+62],[a.x+130,a.y+40],[a.x+200,a.y+95],[a.x+260,a.y+70]],200,g1.t1+0.15,BLUE,'line',38,0.6,2.4)],
    flash:[a.x,a.y,g1.t1],note:[a.x,a.y-34,TX.photoelectric_effect]};
  const n1=track([[40,b.y],[b.x,b.y]],260,0.2,INK,'neut',0,0,2),n2=track([[b.x,b.y],[b.x+170,b.y-80],[cap.x,cap.y]],120,n1.t1,INK,'neut',0,0,2);
  SCR.n={tr:[n1,track([[b.x,b.y],[b.x+50,b.y+40],[b.x+95,b.y+62],[b.x+150,b.y+70]],160,n1.t1,RED,'line',34,0.8,3.5),n2],
    hit:[b.x,b.y,n1.t1],cap:[cap.x,cap.y,n2.t1],note:[b.x,b.y-34,TX.hydrogen_nucleus]};
  Object.keys(SCR).forEach(k=>{const S=SCR[k];S.ev=[];S.end=0;
    S.tr.forEach((T,ti)=>{S.end=Math.max(S.end,T.t1);if(!T.ion)return;ATM.forEach(A=>{if(k==='g'&&A===a)return;if(k==='n'&&A===b)return;const r=nearest(T.pts,A.x,A.y);
      if(r[0]<T.ion&&hash(A.i*7+ti*13+k.charCodeAt(0))<T.prob){const p=pat(T.pts,r[1]),dx=A.x-p[0],dy=A.y-p[1],dl=Math.hypot(dx,dy)||1;
        S.ev.push({A,t:T.t0+r[1]/T.v,ux:dx/dl,uy:dy/dl});}});});
    if(k==='g')S.ev.push({A:a,t:g1.t1,ux:0.7,uy:0.7,silent:true});
    S.end+=2.2;S.cyc=S.end+1.6;});
}
build();
function drawR(dt){
  const c=begin(SR),L=LAY(),R=RT[st.r],S=SCR[st.r];
  /* horní pás: vrstvy */
  wrect(c,64,140,112,196,'#f4efe1',3,2.2);
  c.save();c.translate(88,168);c.fillStyle=YEL;c.beginPath();c.arc(0,0,14,0,TAU);c.fill();c.fillStyle=INK;
  for(let k=0;k<3;k++){const a=-Math.PI/2+k*TAU/3;c.beginPath();c.arc(0,0,11,a-0.52,a+0.52);c.arc(0,0,4,a+0.52,a-0.52,true);c.closePath();c.fill();}c.restore();
  txt(c,TX.source,88,226,18,INK,'center');
  L.forEach((l,i)=>{c.fillStyle=l.fill;c.globalAlpha=l.k===TX.lead?0.85:1;c.fillRect(l.x0,76,l.x1-l.x0,176);c.globalAlpha=1;wrect(c,l.x0,76,l.x1,252,null,20+i*4,2);
    const xm=(l.x0+l.x1)/2;txt(c,l.k,xm,62,19,INK,'center');txt(c,l.d,xm,278,17,SOFT,'center');});
  txt(c,TX.or_skin,240,40,15,SOFT,'center');txt(c,TX.or_acrylic,400,40,15,SOFT,'center');txt(c,TX.or_concrete,835,40,15,SOFT,'center');
  /* detektor */
  wrect(c,950,132,1004,204,'#ffffff',7,2.2);ring(c,977,168,13,'#eef2fb',9,1.8);ln(c,977,168,985,160,INK,2,3);txt(c,TX.detector,977,226,17,INK,'center');
  if(!state.paused&&dt>0){st.spawn+=dt;const per=0.11;while(st.spawn>per){st.spawn-=per;spawn();}}
  const keep=[];
  st.parts.forEach(p=>{
    if(!state.paused&&dt>0){if(p.stop<0){p.x+=R.v*dt;if(p.zig&&p.x>L[3].x0){p.y=p.y0+Math.sin(p.x*0.35+p.ph)*10;}if(p.x>=p.sx){p.x=p.sx;p.stop=0;}if(p.x>950){p.stop=0;p.hit=true;}}else p.stop+=dt;}
    if(p.stop>0.7)return;keep.push(p);
    if(p.stop>=0){star(c,p.x,p.y,p.hit?9:12,p.hit?BLUE:R.col,1-p.stop/0.7);return;}
    const tl=st.r==='g'?60:34;
    if(st.r==='g')wave(c,Math.max(118,p.x-tl),p.y,p.x,p.y,GRAY,2,p.ph);else{c.strokeStyle=R.col;c.globalAlpha=0.5;c.lineWidth=2;c.beginPath();c.moveTo(Math.max(118,p.x-tl),p.y0);c.lineTo(p.x,p.y);c.stroke();c.globalAlpha=1;}
    c.beginPath();c.arc(p.x,p.y,st.r==='a'?6:st.r==='n'?5:4,0,TAU);
    if(st.r==='n'){c.fillStyle='#ffffff';c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();}else{c.fillStyle=st.r==='g'?GRAY:R.col;c.fill();}});
  st.parts=keep.slice(-160);
  /* dolní pás: zvětšený pohled */
  if(!state.paused&&dt>0)st.rt+=dt;
  const tt=st.rt%S.cyc,rec=clamp((tt-S.end)/1.2,0,1);
  wrect(c,30,318,1010,616,null,60,2);
  txt(c,TX.magnified_atoms_of_the,48,346,20,INK,'left');
  txt(c,rec>0?TX.electrons_return_to_the:'',990,346,19,BLUE,'right');
  const ion=new Map();S.ev.forEach(e=>{if(tt>=e.t)ion.set(e.A,e);});
  ATM.forEach(A=>{const e=ion.get(A),on=!!e&&rec<1;
    c.globalAlpha=0.45;c.strokeStyle=SOFT;c.lineWidth=1.2;c.setLineDash([3,4]);c.beginPath();c.arc(A.x,A.y,19,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=1;
    if(on){c.fillStyle='rgba(229,72,59,'+(0.28*(1-rec))+')';c.beginPath();c.arc(A.x,A.y,19,0,TAU);c.fill();}
    if(!(S.hit&&A.x===S.hit[0]&&A.y===S.hit[1]&&tt>=S.hit[2]&&rec<1)){c.fillStyle=INK;c.beginPath();c.arc(A.x,A.y,4,0,TAU);c.fill();}
    if(on&&rec<0.7)txt(c,'+',A.x+11,A.y-9,18,RED,'center');
    let ex,ey;if(e&&!e.silent){const g=Math.min(1,(tt-e.t)/0.5)*(1-rec),d=19+g*26;ex=A.x+e.ux*d;ey=A.y+e.uy*d;}
    else if(e&&e.silent&&rec<1){ex=A.x;ey=A.y;}
    else{const an=st.rt*2.2+A.i*1.7;ex=A.x+Math.cos(an)*19;ey=A.y+Math.sin(an)*19;}
    if(!(e&&e.silent&&rec<1)){c.fillStyle=BLUE;c.beginPath();c.arc(ex,ey,4.2,0,TAU);c.fill();c.strokeStyle=PAPER;c.lineWidth=1.2;c.stroke();}});
  /* dráhy */
  S.tr.forEach(T=>{if(tt<T.t0)return;const s=Math.min(T.L,(tt-T.t0)*T.v),fa=1-rec;if(fa<=0)return;c.globalAlpha=fa*(T.kind==='neut'?1:0.85);
    const P=[T.pts[0]];let acc=0;for(let i=1;i<T.pts.length;i++){const l=Math.hypot(T.pts[i][0]-T.pts[i-1][0],T.pts[i][1]-T.pts[i-1][1]);if(acc+l<=s){P.push(T.pts[i]);acc+=l;}else{P.push(pat(T.pts,s));break;}}
    const h=P[P.length-1],done=s>=T.L;
    if(T.kind==='wave'){for(let i=1;i<P.length;i++)wave(c,P[i-1][0],P[i-1][1],P[i][0],P[i][1],T.col,2.6,0);}
    else{c.strokeStyle=T.col;c.lineWidth=T.w;if(T.kind==='neut')c.setLineDash([6,6]);c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.setLineDash([]);}
    if(!(done&&(T.kind==='wave'||T===S.tr[S.tr.length-1]&&st.r==='n'))){c.beginPath();c.arc(h[0],h[1],T.kind==='neut'?7:T.col===GREEN?8:T.col===RED?6:4.5,0,TAU);
      if(T.kind==='neut'){c.fillStyle='#ffffff';c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke();}else{c.fillStyle=T.col;c.fill();}}
    c.globalAlpha=1;});
  if(S.flash&&tt>=S.flash[2]&&tt<S.flash[2]+0.8)star(c,S.flash[0],S.flash[1],26,GRAY,1-(tt-S.flash[2])/0.8);
  if(S.note&&tt>=(S.flash?S.flash[2]:S.hit[2])&&rec<1)txt(c,S.note[2],S.note[0],S.note[1],18,INK,'center');
  if(S.hit&&tt>=S.hit[2]&&tt<S.hit[2]+0.8)star(c,S.hit[0],S.hit[1],24,RED,1-(tt-S.hit[2])/0.8);
  if(S.cap&&tt>=S.cap[2]){const g=tt-S.cap[2],x=S.cap[0],y=S.cap[1];c.globalAlpha=1-rec*0.6;ring(c,x,y,9,YEL,5,2);
    txt(c,TX.the_nucleus_absorbed_a,x-30,y-48,18,INK,'right');
    if(g<1.6)wave(c,x+8,y-8,x+8+g*70,y-8-g*55,GRAY,2.4,0);c.globalAlpha=1;}
  if(st.r==='a'&&tt>SCR.a.tr[0].t1&&rec<1)txt(c,TX.it_stopped,664,462,18,GREEN,'left');
  /* legenda */
  const ly=606;c.fillStyle=BLUE;c.beginPath();c.arc(56,ly-6,4.2,0,TAU);c.fill();txt(c,TX.electron,66,ly,16,INK,'left');
  c.fillStyle='rgba(229,72,59,.28)';c.beginPath();c.arc(158,ly-6,9,0,TAU);c.fill();txt(c,'+',158,ly,16,RED,'center');txt(c,TX.ion_missing_an_electron,172,ly,16,INK,'left');
  if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');
}
function updR(){
  const R=RT[st.r];$('rMeta').textContent=R.meta;
  $('rSeg').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===st.r?'true':'false'));
  $('pbSl').disabled=st.r!=='g';$('pbOut').textContent=cz(st.pb,1)+' cm';
  const C={
    a:TX.radiation_consists_of_heavy,
    b:TX.radiation_consists_of_fast,
    g:TX.radiation_consists_of_photons,
    n:TX.neutrons_have_no_charge};
  $('rTxt').innerHTML=C[st.r];
  const F=$('rFm');
  if(st.r==='a'||st.r==='b'){const E=st.r==='a'?5500000:1000000,n=Math.round(E/34/1000)*1000;
    F.innerHTML='<div class="fm-row"><span class="it b">n</span><span>=</span><span class="frac"><span class="num"><i>E</i></span><span class="den"><i>W</i></span></span></div>'+
      '<div class="fm-row sub"><span>'+(st.r==='a'?TX.eV55:TX.eV1)+' / 34 eV ≈</span><b class="res" style="font-weight:400">'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,TX.THOU)+TX.ionizations+
      TX.n_how_many_atoms+(st.r==='a'?TX.with_energy_5_5:TX.electron_with_energy_1)+TX.w_average_energy_per+
      '<p class="fm-note">'+(st.r==='a'?TX.all_the_ionizations_over:TX.the_ionizations_are_spread)+'</p>';}
  else if(st.r==='g'){const f=Math.pow(0.5,st.pb/HVL);
    F.innerHTML='<div class="fm-row"><span class="it b">I</span><span>/</span><span><i>I</i><sub>0</sub></span><span>=</span><span>(<span class="frac"><span class="num">1</span><span class="den">2</span></span>)<sup><i>x</i> / <i>d</i><sub>½</sub></sup></span></div>'+
      '<div class="fm-row sub"><span>(½)<sup>'+cz(st.pb,1)+' / '+TX.HVL+'</sup> =</span><b class="res" style="font-weight:400">'+cz(f,f<0.01?4:2)+TX.passes+(f<0.001?cz(f*100,3):cz(f*100,f<0.1?1:0))+' %)</b></div>'+
      TX.x_lead_thickness_slider+
      TX.radiation_never_drops_to;}
  else{F.innerHTML='<div class="fm-row"><span class="it b">k</span><span>≈</span><span class="frac"><span class="num">ln(<i>E</i><sub>0</sub> / <i>E</i>)</span><span class="den">ξ</span></span></div>'+
      TX.hydrogen_1_ln_2+
      TX.lead_0_0096_about+
      TX.k_number_of_collisions+
      TX.that_is_why_neutrons;}
}
$('rSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.r=b.dataset.r;st.rt=0;st.parts=[];updR();});
$('pbSl').addEventListener('input',()=>{st.pb=+$('pbSl').value;st.parts=st.parts.filter(p=>p.stop>=0);updR();});
$('isoSel').addEventListener('change',()=>{st.iso=$('isoSel').value;updN();});
document.querySelectorAll('#intro [data-go]').forEach(b=>b.addEventListener('click',()=>{setMode(b.dataset.go);try{window.scrollTo(0,0);}catch(_){}}));
updN();updR();
return{
  show(on){st.on=on;},
  frame(dt){if(!st.on)return;const keep=FS;if(!state.paused)st.t+=dt;
    const vis=o=>{const r=o.st.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight;};
    if(vis(SW))drawW(st.t);if(vis(SN))drawN(st.t);if(vis(SR))drawR(dt);else if(!state.paused)st.rt+=dt;FS=keep;}
};
})();
