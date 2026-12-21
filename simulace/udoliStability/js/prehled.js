/* Údolí stability – přehled: druhy rozpadu, poločas, draslík-40 */
'use strict';
/* ================= PŘEHLED: druhy rozpadu, poločas, škála poločasů ================= */
const OV=(function(){
const ov={on:false,type:'a',ta:0,ts:0,tau:0,hold:0,hl:'I-131',cDirty:true,hover:null,lastTau:-1};
const PROTC='#ffc3b8',NEUTC='#b9d0ff';
const WASH={a:'#c9ecc4',b:'#b9d0ff',p:'#ffc3b8',e:'#ffc3b8',g:'#eef2fb',f:'#d5d8de'};
const clamp=(x,a,b)=>x<a?a:(x>b?b:x);
const lerp=(a,b,t)=>a+(b-a)*t;
const hash=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const nm=n=>CZ[n.Z]+'-'+n.A+n.m;

/* ---------- plátna ---------- */
function mkStage(stId,cvId,Wd,Hd){
  const st=$(stId),cv=$(cvId),o={st,cv,ctx:cv.getContext('2d'),W:Wd,H:Hd,k:1,cw:1000,fs:1};
  function fitO(){
    const r=st.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width));
    const w=Math.round(cw*dpr),h=Math.round(cw*Hd/Wd*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
    o.k=w/Wd;o.cw=cw;o.fs=clamp(600/cw,1,1.5);ov.cDirty=true;
  }
  if('ResizeObserver' in window)new ResizeObserver(fitO).observe(st);
  fitO();
  return o;
}
const SA=mkStage('stA','cvA',1040,660),SB=mkStage('stB','cvB',1040,660),SC=mkStage('stC','cvC',1040,400);
function begin(o){
  const c=o.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,o.cv.width,o.cv.height);
  c.setTransform(o.k,0,0,o.k,0,0);c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);
  FS=o.fs;return c;
}
function pausedTag(c){if(state.paused)haloText(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');}

/* ---------- kreslicí drobnosti ---------- */
function nucleon(c,x,y,prot,seed,alpha){
  c.globalAlpha=alpha==null?1:alpha;circ(c,x,y,12,0.8,seed);
  c.fillStyle=prot?PROTC:NEUTC;c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke();c.globalAlpha=1;
}
function pdot(c,x,y,col,r,alpha){
  c.globalAlpha=alpha;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.strokeStyle=PAPER;c.lineWidth=2.6;c.stroke();c.fill();c.globalAlpha=1;
}
function nu(c,x,y,alpha){
  c.globalAlpha=alpha*0.9;c.setLineDash([3,2.5]);c.beginPath();c.arc(x,y,6,0,TAU);c.strokeStyle=GRAY;c.lineWidth=2;c.stroke();c.setLineDash([]);c.globalAlpha=1;
}
function wave(c,x,y,ang,len,col,alpha,amp){
  const ca=Math.cos(ang),sa=Math.sin(ang),A=amp||5;c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=2.8;
  c.beginPath();for(let i=0;i<=24;i++){const s=i/24*len,o=A*Math.sin(i/24*3*TAU),px=x-ca*(len-s)-sa*o,py=y-sa*(len-s)+ca*o;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
  c.lineWidth=2.8;chev(c,x+ca*4,y+sa*4,ang,10,0.5);c.globalAlpha=1;
}
function label(c,t,x,y,col,size,alpha){c.globalAlpha=alpha==null?1:alpha;haloText(c,t,x,y,size||24,col);c.globalAlpha=1;}
function wobRect(c,x0,y0,x1,y1,fill,seed){
  c.fillStyle=fill;c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle=INK;c.lineWidth=2;
  wl(c,x0,y0,x1,y0,seed,0.7);wl(c,x1,y0,x1,y1,seed+1,0.7);wl(c,x1,y1,x0,y1,seed+2,0.7);wl(c,x0,y1,x0,y0,seed+3,0.7);
}
function arrowTo(c,x0,y0,x1,y1,col,prog,dash){
  if(prog<=0)return;const x=lerp(x0,x1,prog),y=lerp(y0,y1,prog),a=Math.atan2(y1-y0,x1-x0);
  c.setLineDash(dash?[8,6]:[]);
  c.strokeStyle=PAPER;c.lineWidth=8;c.beginPath();c.moveTo(x0,y0);c.lineTo(x,y);c.stroke();
  c.strokeStyle=col;c.lineWidth=3.4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x,y);c.stroke();c.setLineDash([]);
  chev(c,x,y,a,12,0.5);
}

/* ---------- jádro: 36 nukleonů ve slunečnicovém uspořádání ---------- */
const NCX=290,NCY=205;
const NUC=[];
(function(){
  const rnd=mulberry(21);
  for(let i=0;i<36;i++){const r=14*Math.sqrt(i+0.5),a=i*2.39996;NUC.push({x:Math.cos(a)*r,y:Math.sin(a)*r,p:false,s:i});}
  const idx=NUC.map((_,i)=>i);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const t=idx[i];idx[i]=idx[j];idx[j]=t;}
  for(let i=0;i<16;i++)NUC[idx[i]].p=true;
})();
function nearest(p,tx,ty){let b=-1,bd=1e9;NUC.forEach((n,i)=>{if(n.p!==p)return;const d=(n.x-tx)**2+(n.y-ty)**2;if(d<bd){bd=d;b=i;}});return b;}
const ACT={b:nearest(false,32,-26),p:nearest(true,32,-26),e:nearest(true,32,-26)};
const ALPHA=(function(){
  const key=i=>NUC[i].x-0.45*NUC[i].y,all=NUC.map((_,i)=>i);
  const ps=all.filter(i=>NUC[i].p).sort((a,b)=>key(b)-key(a)),ns=all.filter(i=>!NUC[i].p).sort((a,b)=>key(b)-key(a));
  return[ps[0],ps[1],ns[0],ns[1]];
})();

/* ---------- popis druhů rozpadu ---------- */
const pre=(A,Z,s,cls)=>'<span class="nuc'+(cls?' '+cls:'')+'"><span class="pre"><span>'+A+'</span><span>'+Z+'</span></span>'+s+'</span>';
const sp=t=>'<span>'+t+'</span>';
const PX_=pre('A','Z','<i>X</i>');
const TY={
  a:{name:TX.decay_2,col:GREEN,from:'U-238',to:'Th-234',dN:-2,dZ:-2,shift:TX.shift_on_the_map,
     gen:[PX_,sp('→'),pre('A − 4','Z − 2','<i>Y</i>'),sp('+'),pre('4','2','He','c-a')],
     ex:['→','+','<span class="c-a">α</span>'],
     cap:TX.an_particle_leaves_the,
     pen:TX.an_particle_is_heavy,
     what:TX.the_nucleus_emits_an,
     leg:[['α',TX.particle_helium_nucleus_42he]]},
  b:{name:TX.decay_3,col:BLUE,from:'C-14',to:'N-14',dN:-1,dZ:1,shift:TX.shift_on_the_map_2,
     gen:[PX_,sp('→'),pre('A','Z + 1','<i>Y</i>'),sp('+'),'<span class="c-b">e⁻</span>',sp('+'),'<span class="c-g">ν̄</span>'],
     ex:['→','+','<span class="c-b">e⁻</span>','+','<span class="c-g">ν̄</span>'],
     cap:TX.the_nucleus_has_too,
     pen:TX.electrons_get_through_paper,
     what:TX.a_neutron_turns_into,
     leg:[['e⁻',TX.electron_created_in_the],['ν̄',TX.antineutrino_an_almost_massless]]},
  p:{name:TX.decay_4,col:RED,from:'F-18',to:'O-18',dN:1,dZ:-1,shift:TX.shift_on_the_map_3,
     gen:[PX_,sp('→'),pre('A','Z − 1','<i>Y</i>'),sp('+'),'<span class="c-p">e⁺</span>',sp('+'),'<span class="c-g">ν</span>'],
     ex:['→','+','<span class="c-p">e⁺</span>','+','<span class="c-g">ν</span>'],
     cap:TX.the_nucleus_has_too_2,
     pen:TX.aluminium_stops_a_positron,
     what:TX.a_proton_turns_into,
     leg:[['e⁺',TX.positron_the_antiparticle_of],['ν',TX.neutrino_an_almost_massless]]},
  e:{name:TX.electron_capture,col:RED,from:'Fe-55',to:'Mn-55',dN:1,dZ:-1,shift:TX.shift_on_the_map_3,
     gen:[PX_,sp('+'),'<span class="c-b">e⁻</span>',sp('→'),pre('A','Z − 1','<i>Y</i>'),sp('+'),'<span class="c-g">ν</span>'],
     ex:['+','<span class="c-b">e⁻</span>','→','+','<span class="c-g">ν</span>'],
     cap:TX.a_nucleus_with_too,
     pen:TX.the_neutrino_passes_through,
     what:TX.a_proton_absorbs_an,
     leg:[['e⁻',TX.electron_from_the_atoms],['ν',TX.neutrino_an_almost_massless]]},
  g:{name:TX.radiation,col:GRAY,from:'Ba-137m',to:'Ba-137',dN:0,dZ:0,shift:TX.neither_z_nor_n,
     gen:[pre('A','Z','<i>X</i>*'),sp('→'),PX_,sp('+'),'<span class="c-g">γ</span>'],
     ex:['→','+','<span class="c-g">γ</span>'],
     cap:TX.after_or_decay_the,
     pen:TX.radiation_gets_through_paper,
     what:TX.an_excited_nucleus_marked,
     leg:[['X*',TX.excited_nucleus],['γ',TX.high_energy_photon]]},
  f:{name:TX.spontaneous_fission,col:GRAY,from:'Cf-252',to:null,shift:TX.z_and_n_drop,
     gen:[PX_,sp('→'),'<span><i>Y</i><sub>1</sub></span>',sp('+'),'<span><i>Y</i><sub>2</sub></span>',sp('+'),sp(TX.t_2_to_4),pre('1','0','n')],
     ex:null,
     cap:TX.a_very_heavy_nucleus,
     pen:TX.the_nuclear_fragments_stop,
     what:TX.the_nucleus_splits_into,
     leg:[['Y₁, Y₂',TX.two_smaller_nuclei_fragments],['n',TX.neutron]]}
};
const FISS='<span class="nuc"><span class="pre"><span>140</span><span>54</span></span>Xe</span>';
const FISS2='<span class="nuc"><span class="pre"><span>108</span><span>44</span></span>Ru</span>';
function fmA(t){
  const d=TY[t],from=info(d.from),to=d.to?info(d.to):null;
  let ex;
  if(t==='f')ex=[nucH(from),sp('→'),FISS,sp('+'),FISS2,sp('+'),sp('4'),pre('1','0','n')];
  else if(t==='e')ex=[nucH(from),sp('+'),'<span class="c-b">e⁻</span>',sp('→'),nucH(to),sp('+'),'<span class="c-g">ν</span>'];
  else{ex=[nucH(from)];d.ex.forEach(s=>{if(s==='→')ex.push(sp('→'),nucH(to));else ex.push(s==='+'?sp('+'):s);});}
  let leg=TX.x_y_original_parent;
  d.leg.forEach(l=>{leg+='<dt>'+l[0]+'</dt><dd>'+l[1]+'</dd>';});
  leg+='</dl>';
  return '<div class="fm-row">'+d.gen.join('')+'</div>'
    +'<div class="fm-row sub">'+ex.join('')+'</div>'
    +TX.half_life_t_2+hlText(from.hl)+'</b>'+(t==='f'?TX.only_3_of_nuclei:'')+'</div>'
    +'<p class="fm-text">'+d.what+'</p>'+leg
    +TX.the_total_of_mass;
}
function setType(t){
  ov.type=t;ov.ta=0;ov.ts=0;
  const d=TY[t],from=info(d.from);
  $('aName').textContent=d.name;
  $('aMeta').textContent=TX.example+nm(from)+' → '+(d.to?nm(info(d.to)):TX.xenon_140_ruthenium_108);
  $('aCap').innerHTML=d.cap;$('aPen').innerHTML=d.pen;$('aFm').innerHTML=fmA(t);
  Array.prototype.forEach.call(document.querySelectorAll('#tSeg button'),b=>b.setAttribute('aria-pressed',b.dataset.t===t?'true':'false'));
}

/* ---------- scéna A: jádro ---------- */
const LOOP=5.4;
function drawNucleus(c,t,ta){
  const cx=NCX,cy=NCY,ce=clamp((ta-1.0)/0.6,0,1),fl=clamp((ta-1.6)/2.2,0,1),e=ease(ce),ef=ease(fl);
  const fade=fl>0.75?1-(fl-0.75)/0.25:1,jit=(t==='g'&&ta<1.3)?2.8:0.9;
  /* záře vybuzeného jádra */
  if(t==='g'){const gl=clamp(1-(ta-1.2)/0.5,0,1);if(gl>0){c.globalAlpha=0.38*gl*(0.75+0.25*Math.sin(ta*9));c.beginPath();c.arc(cx,cy,94,0,TAU);c.fillStyle=YEL;c.fill();c.globalAlpha=1;}}
  /* obal atomu při záchytu elektronu */
  let capPos=null;
  if(t==='e'){
    c.setLineDash([6,6]);c.strokeStyle=GRAY;c.lineWidth=1.8;c.beginPath();c.ellipse(cx,cy,160,112,0,0,TAU);c.stroke();c.setLineDash([]);
    const orb=th=>[cx+160*Math.cos(th),cy+112*Math.sin(th)];
    const o2=orb(ta*2.4+Math.PI);pdot(c,o2[0],o2[1],BLUE,5,1);
    if(ce<1){const th=Math.min(ta,1.0)*2.4,o=orb(th),a=NUC[ACT.e];capPos=[lerp(o[0],cx+a.x,e),lerp(o[1],cy+a.y,e)];}
  }
  /* nukleony */
  NUC.forEach((n,i)=>{
    if(t==='a'&&ALPHA.indexOf(i)>=0)return;
    let x=n.x,y=n.y;
    const jx=jit*Math.sin(ta*7+n.s*1.7),jy=jit*Math.cos(ta*6.3+n.s*2.3);
    if(t==='f'){const side=n.x<0?-1:1,s1=clamp((ta-0.5)/1.1,0,1);x=n.x*(1+0.45*s1)+side*(8*s1+100*ef);y=n.y*(1-0.18*s1);}
    const px=cx+x+jx,py=cy+y+jy;
    if(ACT[t]===i){
      const sw=t==='e'?ce:ce;
      nucleon(c,px,py,n.p,n.s,1);
      if(sw>0)nucleon(c,px,py,!n.p,n.s,clamp(sw*1.4-0.2,0,1));
      if(sw>0&&sw<1){c.globalAlpha=1-sw;c.strokeStyle=YEL;c.lineWidth=4;c.beginPath();c.arc(px,py,12+24*sw,0,TAU);c.stroke();c.globalAlpha=1;}
    }else nucleon(c,px,py,n.p,n.s,1);
  });
  if(capPos&&ce<1)pdot(c,capPos[0],capPos[1],BLUE,5,1);
  /* částice */
  if(t==='a'){
    const dir=[0.93,-0.37],E=[90,-36],ctr=[E[0]+dir[0]*270*ef,E[1]+dir[1]*270*ef],off=[[-11,-11],[11,11],[11,-11],[-11,11]];
    ALPHA.forEach((i,k)=>{const n=NUC[i];nucleon(c,cx+lerp(n.x,ctr[0]+off[k][0],e),cy+lerp(n.y,ctr[1]+off[k][1],e),n.p,n.s,fade);});
    if(ce>0&&fade>0){c.globalAlpha=fade*Math.min(1,ce*2);c.strokeStyle=GREEN;c.lineWidth=3;circ(c,cx+ctr[0],cy+ctr[1],31,1,5);c.stroke();c.globalAlpha=1;
      label(c,'α',cx+ctr[0]+40,cy+ctr[1]-30,GREEN,30,fade*Math.min(1,ce*2));}
  }else if(t==='b'||t==='p'){
    const a=NUC[ACT[t]],sx=cx+a.x,sy=cy+a.y;
    if(ta>1.45&&fade>0){
      const nd=[0.9,0.43],nx=sx+nd[0]*280*ef,ny=sy+nd[1]*280*ef;nu(c,nx,ny,fade);label(c,t==='b'?'ν̄':'ν',nx+18,ny+16,GRAY,24,fade);
    }
    if(t==='b'&&ta>1.45&&fade>0){
      const d=[0.82,-0.57],x=sx+d[0]*300*ef,y=sy+d[1]*300*ef;pdot(c,x,y,BLUE,5.5,fade);label(c,'e⁻',x+18,y-16,BLUE,26,fade);
    }
    if(t==='p'&&ta>1.45){
      const d=[0.75,-0.66],f1=ease(clamp(fl/0.5,0,1)),M=[sx+d[0]*125,sy+d[1]*125];
      if(fl<0.55){
        const x=sx+d[0]*125*f1,y=sy+d[1]*125*f1;pdot(c,x,y,RED,5.5,1);label(c,'e⁺',x-20,y-16,RED,26,1);
        const ex=lerp(M[0]+140,M[0]+8,f1),ey=lerp(M[1]-6,M[1],f1);pdot(c,ex,ey,BLUE,5,1);label(c,'e⁻',ex+16,ey-16,BLUE,22,1);
      }
      if(fl>0.5&&fl<0.66){const s=(fl-0.5)/0.16;c.globalAlpha=1-s;c.strokeStyle=YEL;c.lineWidth=4;
        for(let k=0;k<8;k++){const an=k*TAU/8;c.beginPath();c.moveTo(M[0]+Math.cos(an)*8,M[1]+Math.sin(an)*8);c.lineTo(M[0]+Math.cos(an)*(14+20*s),M[1]+Math.sin(an)*(14+20*s));c.stroke();}c.globalAlpha=1;}
      if(fl>0.58&&fade>0){const f2=ease(clamp((fl-0.58)/0.42,0,1)),dd=30+200*f2;
        wave(c,M[0]+dd,M[1],0,34,GRAY,fade);wave(c,M[0]-dd,M[1],Math.PI,34,GRAY,fade);
        label(c,'γ',M[0]+dd-16,M[1]-20,GRAY,24,fade);label(c,'γ',M[0]-dd+16,M[1]-20,GRAY,24,fade);}
    }
  }else if(t==='e'){
    const a=NUC[ACT.e],sx=cx+a.x,sy=cy+a.y;
    if(ta>1.55&&fade>0){const nd=[0.9,-0.43],x=sx+nd[0]*300*ef,y=sy+nd[1]*300*ef;nu(c,x,y,fade);label(c,'ν',x+18,y-16,GRAY,24,fade);}
    if(fl>0.25&&fade>0){const f3=ease(clamp((fl-0.25)/0.75,0,1)),th=-0.5,ox=cx+160*Math.cos(th),oy=cy+112*Math.sin(th),d=[0.9,0.44];
      wave(c,ox+d[0]*(20+170*f3),oy+d[1]*(20+170*f3),Math.atan2(d[1],d[0]),26,GRAY,fade,3.5);label(c,TX.x_ray,ox+d[0]*(20+170*f3)+10,oy+d[1]*(20+170*f3)+22,GRAY,20,fade);}
  }else if(t==='g'){
    if(ta>1.3&&fade>0){const x0=cx+96,y0=cy-30,x=x0+0.95*270*ef,y=y0-0.3*270*ef;wave(c,x,y,Math.atan2(-0.3,0.95),40,GRAY,fade);label(c,'γ',x-10,y-24,GRAY,28,fade);}
  }else if(t==='f'){
    if(ta>1.6&&fade>0){[[0.08,-1],[0.72,0.7],[-0.6,0.8]].forEach((d,k)=>{const x=cx+d[0]*200*ef,y=cy+d[1]*170*ef;nucleon(c,x,y,false,40+k,fade);if(k===0)label(c,'n',x+20,y-6,INK,24,fade);});}
  }
  /* popisky */
  const d=TY[t],from=info(d.from),after=ta>=1.6;
  let txt;
  if(!after)txt=nm(from)+':  Z = '+from.Z+',  N = '+from.N;
  else if(d.to){const to=info(d.to);txt=nm(to)+':  Z = '+to.Z+',  N = '+to.N;}
  else txt=TX.xenon_140_ruthenium_108_2;
  haloText(c,txt,cx,cy+134,24,INK);
  haloText(c,TX.the_nucleus_is_drawn,cx,cy+160,16,SOFT);
  const step=ta<1?TX.t_1_unstable_nucleus:ta<1.6?TX.t_2_change_in_the:ta<3.8?TX.t_3_radiation_flies_out:(t==='g'?TX.t_4_the_nucleus_has:TX.t_4_a_new_nucleus);
  haloText(c,step,22,30,23,INK,'left');
}
/* ---------- scéna A: posun v mapě jader ---------- */
function drawMini(c,t,ta){
  const MX=860,MY=200,CS=38,R=3.5*CS,ce=ease(clamp((ta-1.0)/0.6,0,1)),d=TY[t];
  c.strokeStyle='#d5d8de';c.lineWidth=1.4;
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)c.strokeRect(MX+i*CS-CS/2+3,MY-j*CS-CS/2+3,CS-6,CS-6);
  /* osy */
  c.strokeStyle=INK;c.lineWidth=2.2;
  wl(c,MX-R,MY+R+12,MX+R+14,MY+R+12,4,0.8);chev(c,MX+R+14,MY+R+12,0,11,0.5);
  wl(c,MX-R-12,MY+R,MX-R-12,MY-R-14,6,0.8);chev(c,MX-R-12,MY-R-14,-Math.PI/2,11,0.5);
  haloText(c,TX.neutrons_n,MX+R+12,MY+R+34,20,INK,'right');
  haloText(c,TX.protons_z,MX-R-4,MY-R-26,20,INK,'left');
  const from=info(d.from),cell=(i,j,fill,txt)=>{const x=MX+i*CS-CS/2+3,y=MY-j*CS-CS/2+3;c.fillStyle=fill;c.fillRect(x,y,CS-6,CS-6);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(x,y,CS-6,CS-6);if(txt)haloText(c,txt,MX+i*CS,MY-j*CS+1,17,INK);};
  cell(0,0,YEL,from.el);
  if(t==='g'){
    if(ce>0){c.strokeStyle=GRAY;c.lineWidth=3.2;const a0=Math.PI*0.95,a1=a0+ce*Math.PI*1.55;c.beginPath();c.arc(MX+CS*0.55,MY-CS*0.55,17,a0,a1);c.stroke();
      chev(c,MX+CS*0.55+17*Math.cos(a1),MY-CS*0.55+17*Math.sin(a1),a1+Math.PI/2,10,0.5);}
  }else if(t==='f'){
    if(ce>0){cell(-3,-3,'#d5d8de','');cell(-3,-2,'#d5d8de','');
      arrowTo(c,MX-14,MY+14,MX-3*CS+16,MY+3*CS-16,GRAY,ce,true);arrowTo(c,MX-16,MY+10,MX-3*CS+18,MY+2*CS-8,GRAY,ce,true);
      haloText(c,TX.in_reality_much_further,MX-CS*0.4,MY+CS*2.5,17,SOFT,'left');}
  }else if(ce>0){
    const to=info(d.to);cell(d.dN,d.dZ,WASH[t],to.el);cell(0,0,YEL,from.el);
    {const L=Math.hypot(d.dN,d.dZ),ux=d.dN/L,uy=-d.dZ/L,s0=CS*0.42;arrowTo(c,MX+ux*s0,MY+uy*s0,MX+d.dN*CS-ux*s0,MY-d.dZ*CS-uy*s0,d.col,ce);}
  }
  haloText(c,d.shift,MX,MY+R+64,22,d.col===GRAY?INK:d.col);
}
/* ---------- scéna A: co záření zastaví ---------- */
const SY0=543,SRC=72,BAR=[{x:300,w:6,fill:'#f4efe1',lab:TX.paper},{x:540,w:16,fill:'#c9ced8',lab:TX.aluminium_a_few_mm},{x:790,w:46,fill:'#6b7080',lab:TX.lead_several_cm}];
const front=i=>BAR[i].x-BAR[i].w/2-5;
const STREAMS={
  a:[{k:'dot',col:GREEN,r:6.5,v:140,per:0.42,stop:0,lab:'α',lx:190}],
  b:[{k:'dot',col:BLUE,r:4.5,v:270,per:0.3,stop:1,lab:'e⁻',lx:190}],
  p:[{k:'dot',col:RED,r:4.5,v:270,per:0.3,stop:1,lab:'e⁺',lx:190},
     {k:'wave',col:GRAY,v:330,per:0.3,x0:front(1)+12,delay:(front(1)-SRC-14)/270,stop:2,pass:0.4,lab:'γ',lx:670,after:TX.only_weakened}],
  e:[{k:'nu',col:GRAY,v:320,per:0.45,stop:-1,lab:'ν',lx:190,after:TX.passes_through_everything},{k:'wave',col:GRAY,v:330,per:0.6,stop:1,lab:TX.x_ray,lx:420,amp:3}],
  g:[{k:'wave',col:GRAY,v:330,per:0.3,stop:2,pass:0.35,lab:'γ',lx:190,after:TX.only_weakened}],
  f:[{k:'frag',col:'#d5d8de',r:8,v:70,per:0.75,stopX:118,lab:TX.fragments,lx:110},{k:'neut',col:NEUTC,r:6.5,v:210,per:0.42,stop:2,pass:0.8,lab:'n',lx:220,after:TX.stopped_by_water_concrete}]
};
function drawStrip(c,t,ts){
  haloText(c,TX.what_stops_the_radiation,22,448,21,SOFT,'left');
  BAR.forEach((b,i)=>{wobRect(c,b.x-b.w/2,SY0-56,b.x+b.w/2,SY0+56,b.fill,20+i*4);haloText(c,b.lab,b.x,SY0+74,19,INK);});
  circ(c,SRC,SY0,14,1,3);c.fillStyle='#eef2fb';c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();
  haloText(c,TX.source,SRC,SY0+36,19,INK);
  (STREAMS[t]||[]).forEach((s,si)=>{
    const x0=s.x0||SRC+16,delay=s.delay||0,life=(1040-x0)/s.v+1;
    const k1=Math.floor((ts-delay)/s.per),k0=Math.max(0,Math.floor((ts-delay-life)/s.per));
    for(let k=k0;k<=k1;k++){
      const age=ts-delay-k*s.per;if(age<0)continue;
      let x=x0+age*s.v,al=1;
      const y=SY0+(hash(k*3.1+si*17)-0.5)*84;
      const stopX=s.stopX||(s.stop>=0?front(s.stop):1e9);
      if(x>stopX){
        if(s.pass&&hash(k*7.7+si*5)<s.pass){al=0.55;}
        else{const tStop=(stopX-x0)/s.v;al=1-(age-tStop)/0.5;x=stopX;if(al<=0)continue;}
      }
      if(x>1035)continue;
      if(s.k==='dot')pdot(c,x,y,s.col,s.r,al);
      else if(s.k==='nu')nu(c,x,y,al);
      else if(s.k==='wave')wave(c,x,y,0,28,s.col,al,s.amp||4.5);
      else{c.globalAlpha=al;circ(c,x,y,s.r,0.6,k);c.fillStyle=s.col;c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke();c.globalAlpha=1;}
    }
    haloText(c,s.lab,s.lx,SY0-70,22,s.col===GRAY||s.k==='neut'||s.k==='frag'?INK:s.col);
    if(s.after)haloText(c,s.after,925,SY0-70,18,SOFT);
  });
}
function drawA(){
  const c=begin(SA),t=ov.type;
  drawNucleus(c,t,ov.ta);drawMini(c,t,ov.ta);
  c.strokeStyle='#e3e5ea';c.lineWidth=1.5;wl(c,20,425,1020,425,9,0.8);
  drawStrip(c,t,ov.ts);
  pausedTag(c);
}

/* ---------- scéna B: poločas ---------- */
const NB=400,B={dec:new Float32Array(NB),sorted:null,track:0};
function resetB(){
  const r=mulberry((Math.random()*1e9)|0);
  for(let i=0;i<NB;i++)B.dec[i]=-Math.log(1-r())/Math.LN2;
  B.sorted=Array.from(B.dec).sort((a,b)=>a-b);B.track=Math.floor(r()*NB);ov.tau=0;ov.hold=0;ov.lastTau=-1;
}
function remain(t){let lo=0,hi=NB;while(lo<hi){const m=(lo+hi)>>1;if(B.sorted[m]<=t)lo=m+1;else hi=m;}return NB-lo;}
const GX0=48,GY0=132,GSP=22.4;
const gpos=i=>[GX0+(i%20)*GSP,GY0+Math.floor(i/20)*GSP];
const OX=600,OY=560,GW=400,GH=420;
const gx=tau=>OX+tau/5*GW,gy=n=>OY-n/NB*GH;
function drawB(){
  const c=begin(SB),tau=ov.tau,hn=info(ov.hl),col=STRONG[hn.mode]||BLUE,n=remain(tau);
  /* jádra */
  for(let i=0;i<NB;i++){
    const p=gpos(i),d=B.dec[i];
    c.beginPath();c.arc(p[0],p[1],8.2,0,TAU);
    if(d>tau){c.fillStyle=BLUE;c.fill();}
    else{c.fillStyle='#e3e5ea';c.fill();
      const age=tau-d;if(age<0.15){const a=hash(i)*TAU,r=10+age/0.15*22;c.globalAlpha=1-age/0.15;c.beginPath();c.arc(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r,3.6,0,TAU);c.fillStyle=col;c.fill();c.globalAlpha=1;}}
  }
  const tp=gpos(B.track),td=B.dec[B.track];
  c.beginPath();c.arc(tp[0],tp[1],12.5,0,TAU);c.strokeStyle=INK;c.lineWidth=6.5;c.stroke();c.strokeStyle='#ffd43b';c.lineWidth=4;c.stroke();
  haloText(c,TX.leftOf(n,NB),GX0+9.5*GSP,96,27,INK);
  /* poznámka ke sledovanému jádru */
  const nt=td<=tau?TX.the_yellow_nucleus_decayed+fmtN(td,2)+' T':TX.the_yellow_nucleus_has;
  const nx=GX0+9.5*GSP,ny=604;haloText(c,nt,nx,ny,21,INK);
  if(v.cssW>=0&&SB.cw>=560){c.strokeStyle=INK;c.lineWidth=2;const cx=(nx+tp[0])/2+40,cy=(ny-14+tp[1])/2;c.beginPath();c.moveTo(nx-60,ny-16);c.quadraticCurveTo(cx,cy,tp[0]+(tp[0]<nx-60?10:-10),tp[1]+14);c.stroke();
    chev(c,tp[0]+(tp[0]<nx-60?10:-10),tp[1]+14,Math.atan2(tp[1]+14-cy,tp[0]-cx),11,0.5);}
  /* graf */
  c.strokeStyle=INK;c.lineWidth=2.4;
  wl(c,OX,OY,OX+GW+24,OY,3,1);chev(c,OX+GW+24,OY,0,11,0.5);
  wl(c,OX,OY,OX,OY-GH-26,5,1);chev(c,OX,OY-GH-26,-Math.PI/2,11,0.5);
  haloText(c,TX.time_t,OX+GW+26,OY-18,21,INK,'right');
  haloText(c,TX.number_of_undecayed_nuclei,OX+12,OY-GH-30,21,INK,'left');
  const Ts=hn.hl;
  for(let k=1;k<=5;k++){const x=gx(k);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(x,OY);c.lineTo(x,OY+7);c.stroke();
    haloText(c,(k===1?'':k)+'T',x,OY+22,21,INK);haloText(c,hlText(k*Ts),x,OY+44,15,SOFT);}
  [[NB,'N₀'],[NB/2,'N₀/2'],[NB/4,'N₀/4'],[NB/8,'N₀/8']].forEach(q=>{const y=gy(q[0]);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(OX,y);c.lineTo(OX-7,y);c.stroke();haloText(c,q[1],OX-12,y,19,INK,'right');});
  c.setLineDash([7,6]);c.strokeStyle=GRAY;c.lineWidth=1.6;
  for(let k=1;k<=3;k++){const x=gx(k),y=gy(NB/Math.pow(2,k));c.beginPath();c.moveTo(OX,y);c.lineTo(x,y);c.lineTo(x,OY);c.stroke();}
  c.setLineDash([]);
  /* teorie */
  c.setLineDash([9,7]);c.strokeStyle=GRAY;c.lineWidth=2.4;c.beginPath();
  for(let i=0;i<=100;i++){const tt=i/20,x=gx(tt),y=gy(NB*Math.pow(2,-tt));i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.setLineDash([]);
  haloText(c,TX.formula,gx(4.2),gy(NB*Math.pow(2,-4.2))-26,18,SOFT);
  /* simulace */
  c.strokeStyle=BLUE;c.lineWidth=3.2;c.beginPath();c.moveTo(gx(0),gy(NB));let cnt=NB;
  for(let i=0;i<NB;i++){const d=B.sorted[i];if(d>tau||d>5)break;c.lineTo(gx(d),gy(cnt));cnt--;c.lineTo(gx(d),gy(cnt));}
  c.lineTo(gx(Math.min(tau,5)),gy(cnt));c.stroke();
  c.beginPath();c.arc(gx(Math.min(tau,5)),gy(n),6.5,0,TAU);c.fillStyle=BLUE;c.strokeStyle=PAPER;c.lineWidth=2.6;c.stroke();c.fill();
  haloText(c,TX.simulation,gx(0.45)+6,gy(NB*Math.pow(2,-0.45))-24,18,BLUE,'left');
  if(tau>=1&&SB.cw>=560){haloText(c,TX.after_one_half_life,OX+250,OY-GH+30,20,INK);
    c.strokeStyle=INK;c.lineWidth=2;const tx=gx(1)+8,ty=gy(NB/2)-8;c.beginPath();c.moveTo(OX+230,OY-GH+46);c.quadraticCurveTo(OX+200,ty-50,tx,ty);c.stroke();chev(c,tx,ty,Math.atan2(ty-(ty-50),tx-(OX+200)),11,0.5);}
  pausedTag(c);
}
function updB(){
  const tau=ov.tau;if(Math.abs(tau-ov.lastTau)<0.004)return;ov.lastTau=tau;
  const hn=info(ov.hl);
  $('bExp').textContent=fmtN(tau,2);$('bRes').textContent=String(Math.round(NB*Math.pow(2,-tau)));
  $('bSim').textContent=String(remain(tau));
  $('bTt').textContent=tau>0?TX.elapsed_t+fmtN(tau,2)+TX.t_for_the_nucleus+nm(hn)+TX.that_is_about+hlText(tau*hn.hl)+'.':'';
  $('tauOut').textContent=fmtN(tau,2)+' T';$('tau').value=tau;
}
function setHl(name){ov.hl=name;const hn=info(name);$('bMeta').textContent=nm(hn)+' · T = '+hlText(hn.hl)+TX.t_400_nuclei;ov.lastTau=-1;updB();}

/* ---------- scéna C: škála poločasů ---------- */
const SCALE=['Po-214','F-18','Rn-222','I-131','Co-60','Cs-137','C-14','Pu-239','U-235','K-40','U-238','Th-232'];
const AY=272,lx=s=>60+(Math.log10(s)+5)/23*930;
let HITS=[];
function drawC(){
  const c=begin(SC);HITS=[];
  c.strokeStyle=INK;c.lineWidth=2.4;wl(c,40,AY,1015,AY,7,1);chev(c,1015,AY,0,11,0.5);
  haloText(c,TX.half_life,1012,AY+50,20,INK,'right');
  const Y=31557600;
  [[1e-3,'1 ms'],[1,'1 s'],[3600,'1 h'],[86400,TX.t_1_day],[Y,TX.t_1_year],[1e3*Y,TX.t_1_000_years],[1e6*Y,TX.t_1_million_years],[1e9*Y,TX.t_1_billion_years]].forEach(r=>{
    const x=lx(r[0]);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(x,AY-6);c.lineTo(x,AY+6);c.stroke();haloText(c,r[1],x,AY+26,18,SOFT);});
  const xu=lx(13.8e9*Y);c.setLineDash([6,6]);c.strokeStyle=GRAY;c.lineWidth=1.8;c.beginPath();c.moveTo(xu,AY);c.lineTo(xu,34);c.stroke();c.setLineDash([]);
  haloText(c,TX.age_of_the_universe,xu-6,22,17,SOFT,'right');
  const pts=SCALE.map(n=>info(n)).filter(Boolean).sort((a,b)=>a.hl-b.hl);
  /* ruční rozmístění: [řada, popisek vlevo od bodu] */
  const POS={'Po-214':[0,0],'F-18':[0,1],'Rn-222':[1,1],'I-131':[0,0],'Co-60':[2,1],'Cs-137':[3,1],'C-14':[0,1],'Pu-239':[1,0],'U-235':[0,1],'K-40':[2,1],'U-238':[3,1],'Th-232':[4,1]};
  const LH=44,place=[];
  pts.forEach(n=>{
    const x=lx(n.hl),q=POS[n.name]||[0,0],right=!!q[1],t1=nm(n),t2=hlText(n.hl);
    c.font=Math.round(19*FS)+'px '+FONT;let w=c.measureText(t1).width;c.font=Math.round(16*FS)+'px '+FONT;w=Math.max(w,c.measureText(t2).width);
    place.push({n,x,L:q[0],right,t1,t2,a0:right?x-16-w:x-6,a1:right?x+6:x+16+w});
  });
  place.forEach(p=>{
    const n=p.n,x=p.x,y=AY-36-p.L*LH,col=STRONG[n.mode]||GRAY,hov=ov.hover===n.name;
    c.strokeStyle=col;c.lineWidth=hov?3:2;c.beginPath();c.moveTo(x,AY);c.lineTo(x,y);c.stroke();
    c.beginPath();c.arc(x,y,hov?9:7,0,TAU);c.fillStyle=col;c.strokeStyle=PAPER;c.lineWidth=2.6;c.stroke();c.fill();
    const tx=p.right?x-12:x+12,al=p.right?'right':'left';
    haloText(c,p.t1,tx,y-8,hov?20:19,INK,al);haloText(c,p.t2,tx,y+11,16,SOFT,al);
    HITS.push({name:n.name,x0:p.a0,x1:p.a1,y0:y-20,y1:y+20});
  });
  haloText(c,TX.shorter_half_life_strong,40,AY+76,19,SOFT,'left');
  haloText(c,TX.longer_half_life_weak,1012,AY+76,19,SOFT,'right');
}
function hitC(e){
  const r=SC.cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1040,y=(e.clientY-r.top)/r.height*400;
  for(const h of HITS)if(x>=h.x0&&x<=h.x1&&y>=h.y0&&y<=h.y1)return h.name;return null;
}

/* ---------- ovládání ---------- */
Array.prototype.forEach.call(document.querySelectorAll('#tSeg button'),b=>b.addEventListener('click',()=>setType(b.dataset.t)));
$('hlSel').addEventListener('change',()=>{setHl($('hlSel').value);resetB();});
$('tau').addEventListener('input',()=>{ov.tau=+$('tau').value;ov.hold=0;setPaused(true);updB();});
$('again').addEventListener('click',()=>{resetB();updB();setPaused(false);});
[SA.st,SB.st].forEach(st=>st.addEventListener('click',()=>toggleRun()));
SC.st.addEventListener('pointermove',e=>{const h=hitC(e);if(h!==ov.hover){ov.hover=h;SC.st.style.cursor=h?'pointer':'default';ov.cDirty=true;}});
SC.st.addEventListener('pointerleave',()=>{if(ov.hover){ov.hover=null;ov.cDirty=true;}});
SC.st.addEventListener('click',e=>{const h=hitC(e);if(h)goMap(h);});

resetB();setType('a');setHl(ov.hl);
return{
  show(on){ov.on=on;ov.cDirty=true;ov.lastTau=-1;},
  setType,
  frame(dt){
    if(!ov.on)return;
    const keep=FS;
    if(!state.paused){
      ov.ta=(ov.ta+dt)%LOOP;ov.ts+=dt;
      if(ov.tau<5){ov.tau=Math.min(5,ov.tau+dt/3);}
      else{ov.hold+=dt;if(ov.hold>3)resetB();}
    }
    drawA();drawB();updB();
    if(ov.cDirty){drawC();ov.cDirty=false;}
    FS=keep;
  }
};
})();
