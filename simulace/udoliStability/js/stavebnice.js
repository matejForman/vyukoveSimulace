/* Údolí stability – stavebnice jader a draslík-40 */
'use strict';
/* ================= DRASLÍK-40 A STAVEBNICE ================= */
const NW=(function(){
const clamp=(x,a,b)=>x<a?a:(x>b?b:x);
const PROTC='#ffc3b8',NEUTC='#b9d0ff';
const cz=(x,d)=>x.toFixed(d).replace('.',TX.DEC);
const SYMZ=[];T.forEach(t=>{SYMZ[t.Z]=t.el;});
function mkS(stId,cvId){
  const s=$(stId),cv=$(cvId),o={st:s,cv,ctx:cv.getContext('2d'),k:1,fs:1};
  function f(){const r=s.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width)),w=Math.round(cw*dpr),h=Math.round(cw*660/1040*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}o.k=w/1040;o.fs=clamp(600/cw,1,1.5);}
  if('ResizeObserver' in window)new ResizeObserver(f).observe(s);f();
  s.addEventListener('click',()=>toggleRun());return o;
}
function begin(o){const c=o.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,o.cv.width,o.cv.height);c.setTransform(o.k,0,0,o.k,0,0);
  c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);FS=o.fs;return c;}
function txt(c,t,x,y,size,col,align){haloText(c,t,x,y,size||20,col||INK,align);}
function ring(c,x,y,r,fill,seed,lw,col){circ(c,x,y,r,Math.min(1.4,r*0.04),seed||1);if(fill){c.fillStyle=fill;c.fill();}c.strokeStyle=col||INK;c.lineWidth=lw||2.2;c.stroke();}
function wrect(c,x0,y0,x1,y1,fill,seed,lw){if(fill){c.fillStyle=fill;c.fillRect(x0,y0,x1-x0,y1-y0);}
  c.strokeStyle=INK;c.lineWidth=lw||2.2;wl(c,x0,y0,x1,y0,seed,0.8);wl(c,x1,y0,x1,y1,seed+1,0.8);wl(c,x1,y1,x0,y1,seed+2,0.8);wl(c,x0,y1,x0,y0,seed+3,0.8);}
function arrow(c,x0,y0,x1,y1,col,w,bend){
  const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,b=bend||0,cx=mx-dy/L*b,cy=my+dx/L*b;
  c.strokeStyle=col||INK;c.lineWidth=w||2.2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();chev(c,x1,y1,Math.atan2(y1-cy,x1-cx),11,0.5);}
function wave(c,x0,y0,x1,y1,col,w){const L=Math.hypot(x1-x0,y1-y0);if(L<2)return;const ux=(x1-x0)/L,uy=(y1-y0)/L;c.strokeStyle=col;c.lineWidth=w||2.4;c.beginPath();
  for(let s=0;s<=L;s+=3){const a=Math.sin(s/7)*5;const x=x0+ux*s-uy*a,y=y0+uy*s+ux*a;s?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
const CATC={s:INK,b:BLUE,p:RED,a:GREEN,x:GRAY,f:GRAY,g:GRAY};
const CATW={s:'#1d1d1f',b:'#b9d0ff',p:'#ffc3b8',a:'#c9ecc4',x:'#d5d8de',f:'#d5d8de',g:'#d5d8de'};
const visible=o=>{const r=o.st.getBoundingClientRect();return r.bottom>0&&r.top<window.innerHeight&&o.st.offsetParent!==null;};

/* ---------- draslík-40 ---------- */
const SK=mkS('stK','cvK');
const kst={t:0,acc:0,nCa:0,nAr:0,flash:[],gam:[]};
function drawK(dt){
  const c=begin(SK);
  if(!state.paused){kst.t+=dt;kst.acc+=dt;while(kst.acc>0.06){kst.acc-=0.06;
    if(kst.nCa+kst.nAr>=1000){kst.nCa=0;kst.nAr=0;}
    const ar=Math.random()<0.107;if(ar){kst.nAr++;kst.flash.push({k:'ar',a:0});if(Math.random()<0.995)kst.gam.push({a:0});}else{kst.nCa++;kst.flash.push({k:'ca',a:0});}}}
  /* dlaždice */
  const TI=[['Ca-40',170,190],['K-40',310,330],['Ar-40',450,470]];
  txt(c,TX.number_of_neutrons_n,470,628,18,INK,'center');txt(c,TX.number_of_protons_z,40,60,18,INK,'left');
  TI.forEach((q,i)=>{const n=info(q[0]),x=q[1],y=q[2],st=!n.hl;
    wrect(c,x-62,y-62,x+62,y+62,st?'#1d1d1f':'#b9d0ff',10+i*4,2.4);
    const col=st?'#ffffff':INK;
    haloTextNo(c,String(n.A),x-30,y-30,20,col);haloTextNo(c,String(n.Z),x-30,y+2,20,col);haloTextNo(c,n.el,x+12,y-14,42,col);
    txt(c,CZ[n.Z]+'-'+n.A,x,y+90,20,INK,'center');txt(c,st?TX.stable_3:TX.t_1_25_billion,x,y+112,17,SOFT,'center');});
  arrow(c,262,282,222,242,BLUE,4,0);arrow(c,358,378,398,418,RED,4,0);
  txt(c,TX.t_89_3,262,232,22,BLUE,'left');txt(c,TX.e_capture,420,352,20,RED,'left');txt(c,TX.t_10_7,420,376,20,RED,'left');
  txt(c,TX.only_0_001,420,400,16,SOFT,'left');
  if(!state.paused)kst.flash.forEach(f=>{f.a+=dt*2;});
  kst.flash=kst.flash.filter(f=>f.a<1).slice(-14);
  kst.flash.forEach(f=>{const p=f.a;c.globalAlpha=1-p;c.fillStyle=f.k==='ca'?BLUE:RED;const x=f.k==='ca'?310-p*140:310+p*140,y=f.k==='ca'?330-p*140:330+p*140;c.beginPath();c.arc(x,y,6,0,TAU);c.fill();c.globalAlpha=1;});
  kst.gam=kst.gam.filter(g=>(g.a+=state.paused?0:dt*1.6)<1).slice(-6);kst.gam.slice(-3).forEach(g=>{c.globalAlpha=1-g.a;wave(c,512,470,512+g.a*90,470-g.a*30,GRAY,2.4);c.globalAlpha=1;});
  if(kst.gam.length)txt(c,TX.t_1_46_mev,560,420,17,GRAY,'left');
  /* počitadlo */
  const tot=kst.nCa+kst.nAr,X0=640,X1=1000;
  txt(c,TX.decayed+tot+' '+(tot===1?TX.nucleus:tot>=2&&tot<=4?TX.nuclei:TX.nuclei_2),X0,90,24,INK,'left');
  [[TX.calcium_40,kst.nCa,BLUE,170],['argon-40',kst.nAr,RED,330]].forEach(b=>{
    txt(c,b[0],X0,b[3],21,INK,'left');
    c.fillStyle='#eef2fb';c.fillRect(X0,b[3]+18,X1-X0,38);c.fillStyle=b[2];c.fillRect(X0,b[3]+18,(X1-X0)*b[1]/1000,38);
    c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(X0,b[3]+18,X1-X0,38);
    txt(c,b[1]+(tot?' ('+cz(100*b[1]/tot,1)+' %)':''),X1,b[3],20,b[2],'right');});
  txt(c,TX.bar_up_to_1,X1,470,16,SOFT,'right');
  txt(c,TX.each_nucleus_draws_lots,X0,520,19,INK,'left');
  txt(c,TX.the_more_decays_the,X0,548,19,INK,'left');
  if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');
  $('kTxt').textContent=tot?(TX.so_far+tot+TX.decays_calcium+cz(100*kst.nCa/tot,1)+TX.argon+cz(100*kst.nAr/tot,1)+' %.'):'';
}
function haloTextNo(c,t,x,y,size,col){c.font=Math.round(size*FS)+'px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y);}

/* ---------- stavebnice ---------- */
const SX=mkS('stX','cvX');
const bs={Z:6,N:6,seq:[],t:0,emit:-1,em:null,e:[]};
function rebuildSeq(){const s=[];let p=0,n=0;const A=bs.Z+bs.N;let r=12345;
  for(let i=0;i<A;i++){r=(r*1103515245+12345)&0x7fffffff;const wantP=(bs.Z-p)/(A-i);if((r/0x7fffffff)<wantP&&p<bs.Z||n>=bs.N){s.push('p');p++;}else{s.push('n');n++;}}bs.seq=s;}
function setZN(z,n,keep){bs.Z=clamp(z,0,100);bs.N=clamp(n,0,160);if(!keep)rebuildSeq();upd();}
function addP(d){if(d>0){if(bs.Z>=100)return;bs.Z++;bs.seq.push('p');}else{if(bs.Z<=0)return;bs.Z--;const i=bs.seq.lastIndexOf('p');bs.seq.splice(i,1);}$('preSel').value='';upd();}
function addN(d){if(d>0){if(bs.N>=160)return;bs.N++;bs.seq.push('n');}else{if(bs.N<=0)return;bs.N--;const i=bs.seq.lastIndexOf('n');bs.seq.splice(i,1);}$('preSel').value='';upd();}
const cur=()=>BYZN[bs.Z*200+bs.N];
const MNAME={a:TX.decay_2,b:TX.decay_3,p:TX.decay_or_electron_capture_2,e:TX.electron_capture,f:TX.spontaneous_fission,x:TX.proton_or_neutron_emission_2};
function stableIso(Z){return T.filter(t=>t.Z===Z&&!t.hl).sort((a,b)=>a.N-b.N);}
function upd(){
  $('pOut').textContent=bs.Z;$('nOut').textContent=bs.N;
  const Z=bs.Z,N=bs.N,A=Z+N,t=cur(),F=$('xFm');
  let h='<div class="fm-row"><span class="it b">A</span><span>=</span><span><i>Z</i></span><span>+</span><span><i>N</i></span></div>'+
    '<div class="fm-row sub"><span>'+A+' = '+Z+' + '+N+'</span></div>';
  let meta='';
  if(Z===0){h+=TX.without_a_proton_it+(N===1?TX.a_free_neutron_on:TX.a_cluster_of_neutrons)+'</p>';meta=N===1?TX.free_neutron:TX.no_element;}
  else{
    const el=CZ[Z],sym=SYMZ[Z];
    h+='<p class="fm-text">Z = '+Z+' → <b>'+el+'</b> ('+sym+TX.a_neutral_atom_has+Z+' '+(Z===1?TX.electron:Z<5?TX.electrons:TX.electrons_2)+'.</p>';
    meta=el+'-'+A;
    if(t){if(!t.hl)h+='<p class="fm-text">'+el+'-'+A+TX.is_stable_2+(Z===83?TX.bismuth_209_actually_decays:'')+'</p>';
      else{const d=t.dau?info(t.dau):null;h+='<p class="fm-text">'+el+'-'+A+TX.is_radioactive+(MNAME[t.mode]||TX.decay_5)+TX.half_life_2+hlText(t.hl)+'</b>'+(d&&d.Z?TX.producing+CZ[d.Z]+'-'+d.A:'')+'.</p>';}}
    else h+='<p class="fm-text">'+el+'-'+A+TX.is_not_in_the+(N>Z*1.6+10||(Z>10&&N>Z*1.7)?TX.neutrons:TX.nucleons)+TX.txt;
    const S=stableIso(Z);
    if(S.length){const ns=S.map(s=>s.N),mn=Math.min(...ns),mx=Math.max(...ns);
      h+=TX.stable_isotopes_of+el+': '+S.map(s=>s.el+'-'+s.A).join(', ')+'.'+(N<mn?TX.your_nucleus_is_short+(mn-N)+').':N>mx?TX.your_nucleus_has_too+(N-mx)+TX.extra:'')+'</p>';}
    else h+=TX.noStable(el,Z)+'</p>';
  }
  F.innerHTML=h;$('xMeta').textContent=meta+' · Z = '+Z+', N = '+N;
  bs.emit=-1;
}
const GA=Math.PI*(3-Math.sqrt(5));
function drawX(dt){
  const c=begin(SX);if(!state.paused)bs.t+=dt;
  const A=bs.Z+bs.N,cx=260,cy=320;
  /* elektrony */
  c.globalAlpha=0.5;c.strokeStyle=SOFT;c.lineWidth=1.2;c.setLineDash([3,5]);c.beginPath();c.arc(cx,cy,150,0,TAU);c.stroke();c.beginPath();c.arc(cx,cy,215,0,TAU);c.stroke();c.setLineDash([]);c.globalAlpha=1;
  for(let k=0;k<bs.Z;k++){const r=150+65*((k*0.618)%1),an=k*GA+bs.t*(0.5+((k*0.37)%1)*0.4);c.fillStyle=BLUE;c.beginPath();c.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r,4,0,TAU);c.fill();}
  txt(c,bs.Z+' '+(bs.Z===1?TX.electron:bs.Z>=2&&bs.Z<=4?TX.electrons:TX.electrons_2)+TX.in_the_shell,cx,cy+250,18,BLUE,'center');
  /* jádro */
  const r=clamp(16-A/22,5,16),cc=2*r/1.77*0.98;
  for(let i=A-1;i>=0;i--){const rr=cc*Math.sqrt(i+0.5),an=i*GA,j=Math.sin(bs.t*3+i)*0.6;const x=cx+Math.cos(an)*rr+j,y=cy+Math.sin(an)*rr;
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=bs.seq[i]==='p'?PROTC:NEUTC;c.fill();c.strokeStyle=INK;c.lineWidth=r>9?1.8:1.1;c.stroke();
    if(bs.seq[i]==='p'&&r>9){c.fillStyle=INK;c.font=Math.round(r*1.2*FS)+'px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('+',x,y+1);}}
  if(!A)txt(c,TX.add_a_proton_or,cx,cy,20,SOFT,'center');
  txt(c,TX.the_nucleus_is_in,cx,40,16,SOFT,'center');
  /* ukázka rozpadu */
  const t=cur();
  if(t&&t.hl&&!state.paused){if(bs.emit<0||bs.emit>2.4){bs.emit=0;bs.em={an:Math.random()*TAU,m:t.mode};}bs.emit+=dt;}
  if(t&&t.hl&&bs.em&&bs.emit>=0&&bs.emit<1.4){const p=bs.emit/1.4,R0=cc*Math.sqrt(A)+10,d=R0+p*200,x=cx+Math.cos(bs.em.an)*d,y=cy+Math.sin(bs.em.an)*d;
    const col=CATC[bs.em.m]||GRAY,lab={a:'α',b:'β⁻',p:'β⁺',e:'ν',x:'p/n',f:TX.fission}[bs.em.m]||'';
    c.globalAlpha=1-p*0.7;c.fillStyle=col;c.beginPath();c.arc(x,y,bs.em.m==='a'?8:5,0,TAU);c.fill();txt(c,lab,x+14,y-14,20,col,'left');c.globalAlpha=1;}
  /* výřez mapy */
  const S=26,X0=580,Y0=86,cN=clamp(bs.N,8,152),cZ=clamp(bs.Z,6,94);
  txt(c,TX.section_of_the_chart,X0,52,20,INK,'left');
  for(let dz=6;dz>=-6;dz--)for(let dn=-8;dn<=8;dn++){const Z=cZ+dz,N=cN+dn;if(Z<0||N<0)continue;const q=BYZN[Z*200+N];const x=X0+(dn+8)*S,y=Y0+(6-dz)*S;
    if(q){c.fillStyle=CATW[q.cat]||'#d5d8de';c.fillRect(x+1,y+1,S-2,S-2);}
    else{c.strokeStyle='#e3e5ea';c.lineWidth=1;c.strokeRect(x+1.5,y+1.5,S-3,S-3);}}
  const hx=X0+(bs.N-cN+8)*S,hy=Y0+(6-(bs.Z-cZ))*S;
  c.strokeStyle=t?'#e5a50a':RED;c.lineWidth=4;c.setLineDash(t?[]:[5,4]);c.strokeRect(hx-1,hy-1,S+2,S+2);c.setLineDash([]);
  if(!t)txt(c,'?',hx+S/2,hy+S/2+1,20,RED,'center');
  txt(c,'N →',X0+17*S,Y0+13*S+22,18,INK,'right');txt(c,'Z ↑',X0-8,Y0+8,18,INK,'right');
  txt(c,'N = '+(cN-8),X0,Y0+13*S+22,15,SOFT,'left');txt(c,'Z = '+(cZ-6),X0-8,Y0+13*S-8,15,SOFT,'right');
  const lg=[[TX.stable_3,'#1d1d1f'],['β⁻','#b9d0ff'],['β⁺/e⁻','#ffc3b8'],['α','#c9ecc4'],[TX.other,'#d5d8de']];
  lg.forEach((l,i)=>{const x=X0-10+i*96,y=Y0+13*S+50;c.fillStyle=l[1];c.fillRect(x,y-9,18,18);c.strokeStyle=INK;c.lineWidth=1.2;c.strokeRect(x,y-9,18,18);txt(c,l[0],x+24,y+1,16,INK,'left');});
  /* název */
  const nm=bs.Z?CZ[bs.Z]+'-'+A:(bs.N===1?TX.free_neutron:'—');
  const st=!bs.Z?(bs.N===1?TX.radioactive_10_min:''):t?(!t.hl?TX.stable_3:TX.radioactive_t+hlText(t.hl)):TX.does_not_exist;
  txt(c,nm,X0,Y0+13*S+104,34,INK,'left');
  txt(c,st,X0,Y0+13*S+140,21,!t&&bs.Z?RED:t&&!t.hl?INK:t?(CATC[t.cat]||GRAY):SOFT,'left');
  if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');
}
function rep(btn,fn){let tm=null,iv=null;const stop=()=>{clearTimeout(tm);clearInterval(iv);tm=iv=null;};
  btn.addEventListener('pointerdown',e=>{fn();tm=setTimeout(()=>{iv=setInterval(fn,90);},400);});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,stop));
  btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});}
rep($('pP'),()=>addP(1));rep($('pM'),()=>addP(-1));rep($('nP'),()=>addN(1));rep($('nM'),()=>addN(-1));
$('preSel').addEventListener('change',()=>{const v=$('preSel').value;if(!v)return;const a=v.split(',').map(Number);setZN(a[0],a[1]);});
setZN(6,6);
return{
  frame(dt){const keep=FS;
    if(state.mode==='prehled'&&visible(SK))drawK(dt);
    if(state.mode==='stavebnice')drawX(dt);
    FS=keep;}
};
})();
