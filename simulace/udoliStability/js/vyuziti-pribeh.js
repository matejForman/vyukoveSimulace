/* Údolí stability – využití, dávky a příběh Davida Hahna */
'use strict';
/* ================= VYUŽITÍ A PŘÍBĚH ================= */
const EX=(function(){
const clamp=(x,a,b)=>x<a?a:(x>b?b:x),lerp=(a,b,t)=>a+(b-a)*t;
const hash=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const nm=n=>CZ[n.Z]+'-'+n.A+n.m;
const WASHM={a:'#c9ecc4',b:'#b9d0ff',p:'#ffc3b8',e:'#ffc3b8',g:'#eef2fb'};
const SAND='#f4efe1',STEEL='#d5d8de',LEAD='#6b7080';
const ex={mode:null,app:'pet',t:0,panel:0,wr:1,D:1,dDirty:true};

function mkS(stId,cvId,Wd,Hd){
  const st=$(stId),cv=$(cvId),o={st,cv,ctx:cv.getContext('2d'),W:Wd,H:Hd,k:1,cw:1000,fs:1};
  function f(){const r=st.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width)),w=Math.round(cw*dpr),h=Math.round(cw*Hd/Wd*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}o.k=w/Wd;o.cw=cw;o.fs=clamp(600/cw,1,1.5);ex.dDirty=true;}
  if('ResizeObserver' in window)new ResizeObserver(f).observe(st);f();return o;
}
const SU=mkS('stU','cvU',1040,660),SD=mkS('stD','cvD',1040,420),SS=mkS('stS','cvS',1040,660);
function begin(o){const c=o.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,o.cv.width,o.cv.height);c.setTransform(o.k,0,0,o.k,0,0);
  c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);FS=o.fs;return c;}

/* ---------- kreslicí primitiva ---------- */
function wrect(c,x0,y0,x1,y1,fill,seed,lw){
  if(fill){c.fillStyle=fill;c.fillRect(x0,y0,x1-x0,y1-y0);}
  c.strokeStyle=INK;c.lineWidth=lw||2.2;wl(c,x0,y0,x1,y0,seed,0.8);wl(c,x1,y0,x1,y1,seed+1,0.8);wl(c,x1,y1,x0,y1,seed+2,0.8);wl(c,x0,y1,x0,y0,seed+3,0.8);
}
function ln(c,x0,y0,x1,y1,col,w,seed){c.strokeStyle=col||INK;c.lineWidth=w||2.4;wl(c,x0,y0,x1,y1,seed||1,0.8);}
function ring(c,x,y,r,fill,seed,lw,col){circ(c,x,y,r,Math.min(1.4,r*0.04),seed||1);if(fill){c.fillStyle=fill;c.fill();}c.strokeStyle=col||INK;c.lineWidth=lw||2.2;c.stroke();}
function poly(c,pts,fill,lw){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill();}c.strokeStyle=INK;c.lineWidth=lw||2.2;c.stroke();}
function txt(c,t,x,y,size,col,align){haloText(c,t,x,y,size||20,col||INK,align);}
function arrow(c,x0,y0,x1,y1,col,w,bend){
  const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,b=bend||0,cx=mx-dy/L*b,cy=my+dx/L*b;
  c.strokeStyle=col||INK;c.lineWidth=w||2.2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();chev(c,x1,y1,Math.atan2(y1-cy,x1-cx),11,0.5);
}
/* panáček; nohy v (x,y), s = měřítko, o.ra/o.la = konce rukou (místní souřadnice) */
function stick(c,x,y,s,o){
  o=o||{};c.save();c.translate(x,y);c.scale(s,s);
  const lw=2.6/s;c.lineCap='round';c.lineJoin='round';
  if(o.suit){c.fillStyle='#ffffff';c.beginPath();c.moveTo(-11,-50);c.lineTo(11,-50);c.lineTo(13,-20);c.lineTo(-13,-20);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=lw;c.stroke();}
  c.strokeStyle=INK;c.lineWidth=lw;
  c.beginPath();c.moveTo(0,-51);c.lineTo(0,-22);c.moveTo(0,-22);c.lineTo(-10,0);c.moveTo(0,-22);c.lineTo(10,0);
  const la=o.la||[-15,-28],ra=o.ra||[15,-28];c.moveTo(0,-44);c.lineTo(la[0],la[1]);c.moveTo(0,-44);c.lineTo(ra[0],ra[1]);c.stroke();
  c.beginPath();c.arc(0,-62,11,0,TAU);c.fillStyle=o.suit?'#ffffff':PAPER;c.fill();c.stroke();
  if(o.hat==='scout'){c.fillStyle='#c9ecc4';c.beginPath();c.moveTo(-17,-70);c.lineTo(17,-70);c.lineTo(8,-73);c.lineTo(0,-84);c.lineTo(-8,-73);c.closePath();c.fill();c.stroke();}
  if(o.hat==='police'){c.fillStyle='#2c5fd6';c.fillRect(-12,-78,24,8);c.strokeRect(-12,-78,24,8);c.beginPath();c.moveTo(-15,-70);c.lineTo(15,-70);c.stroke();}
  if(o.suit){c.fillStyle='#ffffff';c.beginPath();c.arc(0,-62,15,Math.PI*0.95,Math.PI*2.05);c.fill();c.stroke();c.fillStyle='#b9d0ff';c.fillRect(-7,-66,14,7);c.strokeRect(-7,-66,14,7);}
  c.restore();
}
function lying(c,x,y,s){ /* hlava vlevo v (x,y) */
  c.strokeStyle=INK;c.lineWidth=2.6;
  c.beginPath();c.arc(x,y,11*s,0,TAU);c.fillStyle=PAPER;c.fill();c.stroke();
  c.beginPath();c.moveTo(x+11*s,y);c.lineTo(x+40*s,y);c.moveTo(x+18*s,y);c.lineTo(x+32*s,y-8*s);c.moveTo(x+18*s,y);c.lineTo(x+32*s,y+8*s);
  c.moveTo(x+40*s,y);c.lineTo(x+62*s,y-6*s);c.moveTo(x+40*s,y);c.lineTo(x+62*s,y+6*s);c.stroke();
}
function trefoil(c,x,y,r){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=YEL;c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();
  c.fillStyle=INK;for(let k=0;k<3;k++){const a=-Math.PI/2+k*TAU/3;c.beginPath();c.arc(x,y,r*0.82,a-Math.PI/6,a+Math.PI/6);c.arc(x,y,r*0.3,a+Math.PI/6,a-Math.PI/6,true);c.closePath();c.fill();}
  c.beginPath();c.arc(x,y,r*0.16,0,TAU);c.fill();
}
function badge(c,x,y,name,r){
  const n=info(name);if(!n)return;r=r||40;
  ring(c,x,y,r,n.hl?(WASHM[n.mode]||'#eef2fb'):'#ffffff',n.Z,2.6);
  c.textBaseline='middle';c.lineJoin='round';
  c.font=Math.round(16*FS)+'px '+FONT;c.textAlign='right';c.fillStyle=INK;c.fillText(String(n.A)+n.m,x-r*0.18,y-r*0.36);
  c.font=Math.round(32*FS)+'px '+FONT;c.textAlign='left';c.fillText(n.el,x-r*0.2,y+3);
  txt(c,nm(n),x,y+r+18,18,INK);txt(c,'T = '+hlText(n.hl),x,y+r+40,16,SOFT);
}
function gwave(c,x0,y0,x1,y1,t,col,alpha,amp){
  const L=Math.hypot(x1-x0,y1-y0);if(L<4)return;const ux=(x1-x0)/L,uy=(y1-y0)/L,A=amp||4;
  c.globalAlpha=alpha==null?1:alpha;c.strokeStyle=col||GRAY;c.lineWidth=2.2;c.beginPath();
  const n=Math.ceil(L/3);for(let i=0;i<=n;i++){const s=i/n*L,o=A*Math.sin(s/7-t*9);const px=x0+ux*s-uy*o,py=y0+uy*s+ux*o;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
  chev(c,x1,y1,Math.atan2(uy,ux),9,0.5);c.globalAlpha=1;
}
function dotsAlong(c,x0,y0,x1,y1,t,col,r,gap,speed){
  const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.floor(L/gap));
  for(let k=0;k<n;k++){const s=((t*speed+k*gap)%L+L)%L,f=s/L;c.beginPath();c.arc(x0+(x1-x0)*f,y0+(y1-y0)*f,r,0,TAU);c.fillStyle=col;c.strokeStyle=PAPER;c.lineWidth=2;c.stroke();c.fill();}
}
function bubble(c,x,y,w,h,t,tx,ty){
  c.fillStyle='#ffffff';c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,14);else c.rect(x,y,w,h);c.fill();c.stroke();
  c.beginPath();c.moveTo(x+w*0.3,y+h);c.lineTo(tx,ty);c.lineTo(x+w*0.45,y+h);c.fillStyle='#ffffff';c.fill();c.stroke();
  c.fillStyle='#ffffff';c.fillRect(x+w*0.3+2,y+h-3,w*0.15-4,5);
  txt(c,t,x+w/2,y+h/2+1,21,INK);
}
function shed(c,x,y,w,h,fill){
  wrect(c,x,y,x+w,y+h,fill||SAND,11);poly(c,[[x-14,y],[x+w/2,y-h*0.45],[x+w+14,y]],'#d5c4a1');
}
function house(c,x,y,s,seed){wrect(c,x,y,x+60*s,y+46*s,'#ffffff',seed);poly(c,[[x-6*s,y],[x+30*s,y-26*s],[x+66*s,y]],'#eef2fb');wrect(c,x+24*s,y+22*s,x+36*s,y+46*s,null,seed+5,1.6);}

/* ================= APLIKACE ================= */
const APPS=[
 {id:'pet',name:TX.pet_finding_tumours,iso:'F-18',
  rad:TX.the_positron_annihilates_at,act:TX.typically_250_to_450,
  dose:TX.pet_alone_about_6,
  shield:TX.syringes_in_tungsten_shields,
  fact:TX.fluorine_18_is_made,
  why:TX.why_fluorine_18_it},
 {id:'scint',name:TX.bone_scintigraphy,iso:'Tc-99m',
  rad:TX.t_140_kev_no,act:TX.adult_typically_555_to,dose:TX.about_3_to_6,
  shield:TX.time_and_distance_are,
  fact:TX.hospitals_milk_technetium_from,
  why:TX.why_technetium_99m_it},
 {id:'thyr',name:TX.radioiodine_treatment_of_the,iso:'I-131',
  rad:TX.treats_and_can_be,act:TX.for_an_overactive_thyroid,
  dose:TX.the_thyroid_receives_hundreds,
  shield:TX.capsule_in_a_lead,
  fact:TX.after_the_chernobyl_and,
  why:TX.why_iodine_131_the},
 {id:'knife',name:TX.gamma_knife,iso:'Co-60',
  rad:TX.t_1_17_and_1,act:TX.t_192_small_cobalt_sources,
  dose:TX.the_lesion_receives_a,
  shield:TX.massive_shielding_of_the,
  fact:TX.in_the_czech_republic,
  why:TX.why_cobalt_60_its},
 {id:'brachy',name:TX.irradiation_from_inside_brachytherapy,iso:'Ir-192',
  rad:TX.average_energy_about_0,act:TX.one_source_smaller_than,
  dose:TX.in_the_tumour_several,
  shield:TX.staff_leave_the_room,
  fact:TX.iridium_has_a_half,
  why:TX.why_iridium_192_a},
 {id:'target',name:TX.targeted_treatment_with_radiopharmaceuticals,iso:'Lu-177',
  rad:TX.treats_and_weak_for,act:TX.t_7_4_gbq_once,
  dose:TX.the_radiation_concentrates_in,
  shield:TX.for_a_few_days,
  fact:TX.radium_223_behaves_like,
  why:TX.why_lutetium_177_its},
 {id:'smoke',name:TX.smoke_detector,iso:'Am-241',
  rad:TX.and_weak,act:TX.usually_37_kbq_1,
  dose:TX.negligible_the_particles_do,
  shield:TX.is_stopped_by_the,
  fact:TX.over_a_detectors_10,
  cap:TX.the_chamber_has_two,
  why:TX.why_americium_241_ionizes},
 {id:'ndt',name:TX.weld_inspection_industrial_radiography,iso:'Ir-192',
  rad:'γ',act:TX.of_the_order_of,
  dose:TX.t_1_m_from_an,
  shield:TX.the_source_is_in,
  fact:TX.iridium_192_is_used,
  cap:TX.a_film_or_digital,
  why:TX.why_iridium_192_a_2},
 {id:'steril',name:TX.sterilization_of_medical_supplies,iso:'Co-60',
  rad:'γ',act:TX.a_large_irradiation_plant,
  dose:TX.the_goods_receive_about,
  shield:TX.thick_concrete_walls_when,
  fact:TX.irradiated_goods_are_not,
  cap:TX.boxes_of_syringes_gloves,
  why:TX.why_cobalt_60_its_2},
 {id:'c14',name:TX.radiocarbon_dating,iso:'C-14',
  rad:TX.weak,act:TX.a_living_organism_about,
  dose:TX.nothing_is_irradiated_only,
  shield:TX.not_needed,
  fact:TX.the_method_was_devised,
  cap:TX.neutrons_from_cosmic_rays,
  why:TX.why_carbon_14_every},
 {id:'rtg',name:TX.a_nuclear_battery_on,iso:'Pu-238',
  rad:TX.almost_all_the_energy,act:TX.t_4_8_kg_of,
  dose:TX.is_stopped_by_the_2,
  shield:TX.the_fuel_is_ceramic,
  fact:TX.from_2_000_w,
  cap:TX.plutonium_238_heats_itself,
  why:TX.why_plutonium_238_a},
 {id:'xray',name:TX.x_rays_and_contrast,iso:null,
  rad:TX.x_rays_from_an,act:TX.nothing_decays_there_is,
  dose:TX.chest_x_ray_about,
  shield:TX.lead_aprons_and_walls,
  fact:TX.contrast_agents_barium_iodine,
  why:TX.why_there_is_no}
];
const APP={};APPS.forEach(a=>APP[a.id]=a);
/* podrobnější texty k aplikacím (pro samostudium) */
const TXT={
 pet:{rs:TX.the_positron_annihilates_at_2,
  cap:TX.the_patient_is_injected,
  radText:TX.fluorine_18_undergoes_decay,
  proc:TX.the_patient_comes_fasting},
 scint:{rs:TX.t_140_kev_almost_no,
  cap:TX.technetium_99m_is_attached,
  radText:TX.technetium_99m_is_an,
  proc:TX.the_substance_is_injected},
 thyr:{rs:TX.treats_and_364_kev,
  cap:TX.the_thyroid_needs_iodine,
  radText:TX.iodine_131_undergoes_decay,
  proc:TX.the_patient_swallows_a},
 knife:{rs:TX.t_1_17_and_1,
  cap:TX.the_gamma_knife_is,
  radText:TX.cobalt_60_undergoes_decay,
  proc:TX.the_treatment_is_a},
 brachy:{rs:TX.t_0_3_to_0,
  cap:TX.brachytherapy_means_irradiation_at,
  radText:TX.iridium_192_mostly_undergoes,
  proc:TX.thin_tubes_applicators_are},
 target:{rs:TX.and_weak_radium_223,
  cap:TX.a_radiopharmaceutical_is_a,
  radText:TX.lutetium_177_undergoes_decay,
  proc:TX.the_drug_is_given},
 smoke:{rs:TX.and_weak,
  radText:TX.americium_241_undergoes_decay},
 ndt:{rs:TX.t_0_3_to_0,
  radText:TX.iridium_192_emits_radiation},
 steril:{rs:TX.t_1_17_and_1,
  radText:TX.cobalt_60_emits_two},
 c14:{rs:TX.weak,
  radText:TX.carbon_14_undergoes_weak},
 rtg:{rs:TX.the_energy_turns_into,
  radText:TX.plutonium_238_undergoes_decay},
 xray:{rs:TX.x_rays_photons_from,
  cap:TX.do_not_confuse_neither,
  radText:TX.radiation_is_produced_at,
  proc:TX.bones_contain_calcium_and}
};
APPS.forEach(a=>{if(TXT[a.id])Object.assign(a,TXT[a.id]);});


/* ---------- scény aplikací ---------- */
const SCN={
pet(c,t){
  const X=560,Y=320,R1=228,R0=158;
  c.beginPath();c.arc(X,Y,R1,0,TAU);c.arc(X,Y,R0,TAU,0,true);c.fillStyle='#eef2fb';c.fill('evenodd');
  ring(c,X,Y,R1,null,3,2.6);ring(c,X,Y,R0,null,4,2.2);
  c.strokeStyle='#b8bfcc';c.lineWidth=1.3;for(let k=0;k<48;k++){const a=k*TAU/48;c.beginPath();c.moveTo(X+Math.cos(a)*R0,Y+Math.sin(a)*R0);c.lineTo(X+Math.cos(a)*R1,Y+Math.sin(a)*R1);c.stroke();}
  wrect(c,300,342,880,356,STEEL,7);
  lying(c,452,326,1.9);
  const tx=520,ty=326;
  for(let k=Math.floor(t/0.45)-2;k<=Math.floor(t/0.45);k++){
    if(k<0)continue;const p=(t-k*0.45)/0.9;if(p<0||p>1)continue;
    const a=hash(k)*Math.PI,ux=Math.cos(a),uy=Math.sin(a);
    const hit=s=>{const bx=tx-X,by=ty-Y,b=bx*ux+by*uy,cc=bx*bx+by*by-R0*R0;return -b+s*Math.sqrt(b*b-cc);};
    const d1=hit(1),d2=-hit(-1),f=Math.min(1,p*1.6);
    gwave(c,tx,ty,tx+ux*d1*f,ty+uy*d1*f,t,INK,1-p*0.5,3);gwave(c,tx,ty,tx-ux*d2*f,ty-uy*d2*f,t,INK,1-p*0.5,3);
    if(f>=1){c.globalAlpha=1-p;[[d1,1],[d2,-1]].forEach(q=>{c.beginPath();c.arc(tx+ux*q[0]*q[1]+ux*q[1]*30,ty+uy*q[0]*q[1]+uy*q[1]*30,13,0,TAU);c.fillStyle=YEL;c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();});c.globalAlpha=1;}
  }
  ring(c,tx,ty,9,'#ffc3b8',9);
  txt(c,TX.ring_of_detectors,X+170,Y-R1-16,21);txt(c,TX.tumour_with_fluorine_18,230,520,20);arrow(c,250,500,tx-8,ty+12,INK,2,30);
  txt(c,TX.t_2_photons_opposite_directions,860,560,20);arrow(c,860,540,X+70,Y+90,INK,2,-30);
  badge(c,92,100,'F-18');
},
scint(c,t){
  wrect(c,300,150,800,220,STEEL,3,2.6);txt(c,TX.gamma_camera,550,185,22);
  wrect(c,250,468,860,482,STEEL,8);lying(c,330,450,2.6);
  [[380,450],[430,450],[480,440],[520,460],[560,450],[600,438]].forEach((p,k)=>{
    ring(c,p[0],p[1],7,'#eef2fb',k+3,1.6);if(((t*1.3+k*0.37)%1)<0.65)gwave(c,p[0],p[1]-10,p[0],226,t+k,GRAY,0.9,3.5);});
  wrect(c,880,150,1010,290,'#ffffff',5);txt(c,TX.image,945,132,18,SOFT);
  c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(945,178,13,0,TAU);c.moveTo(945,191);c.lineTo(945,240);c.moveTo(945,205);c.lineTo(918,232);c.moveTo(945,205);c.lineTo(972,232);c.moveTo(945,240);c.lineTo(925,280);c.moveTo(945,240);c.lineTo(965,280);c.stroke();
  c.fillStyle=BLUE;c.beginPath();c.arc(960,262,6,0,TAU);c.fill();
  wrect(c,60,470,190,600,'#eef2fb',12);txt(c,TX.generator,125,500,19);txt(c,'⁹⁹Mo → ⁹⁹ᵐTc',125,532,20);
  arrow(c,190,520,300,470,INK,2,-20);
  badge(c,92,100,'Tc-99m');
},
thyr(c,t){
  const hx=470,hy=200;
  c.strokeStyle=INK;c.lineWidth=2.8;c.beginPath();c.arc(hx,hy,78,0,TAU);c.fillStyle=PAPER;c.fill();c.stroke();
  c.beginPath();c.moveTo(hx-30,hy+74);c.lineTo(hx-34,hy+160);c.moveTo(hx+30,hy+74);c.lineTo(hx+34,hy+160);
  c.moveTo(hx-34,hy+160);c.quadraticCurveTo(hx-150,hy+170,hx-210,hy+250);c.moveTo(hx+34,hy+160);c.quadraticCurveTo(hx+150,hy+170,hx+210,hy+250);c.stroke();
  const gx=hx,gy=hy+124;
  [[-1],[1]].forEach(s=>{c.beginPath();c.ellipse(gx+s[0]*20,gy,20,30,s[0]*0.25,0,TAU);c.fillStyle='#ffc3b8';c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();});
  for(let k=0;k<10;k++){const a=hash(k)*TAU,r=6+hash(k+9)*16,ph=(t*1.7+hash(k+3))%1,sx=gx+(k%2?20:-20)+Math.cos(a)*r*0.5,sy=gy+Math.sin(a)*r;
    c.globalAlpha=1-ph;c.fillStyle=BLUE;c.beginPath();c.arc(sx+Math.cos(a)*ph*10,sy+Math.sin(a)*ph*10,3.4,0,TAU);c.fill();c.globalAlpha=1;}
  wrect(c,760,250,880,330,STEEL,4);txt(c,TX.measuring_probe,820,226,19);
  for(let k=0;k<3;k++)if(((t+k*0.33)%1)<0.7)gwave(c,gx+30,gy-10+k*10,752,280+k*12,t+k,GRAY,0.9,3);
  txt(c,TX.travels_only_1_to,gx,gy+70,20,BLUE);txt(c,TX.passes_out,660,360,20,SOFT);
  c.save();c.translate(170,470);c.rotate(-0.4);c.fillStyle='#ffffff';c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();if(c.roundRect)c.roundRect(-40,-16,80,32,16);else c.rect(-40,-16,80,32);c.fill();c.stroke();c.fillStyle='#b9d0ff';c.fillRect(0,-15,39,30);c.restore();
  txt(c,TX.capsule_with_iodine_131,170,520,19);arrow(c,215,440,hx-60,hy+120,INK,2,-50);
  badge(c,92,100,'I-131');
},
knife(c,t){
  const hx=540,hy=420,fx=565,fy=390;
  ring(c,hx,hy,120,PAPER,3,2.8);
  c.beginPath();c.arc(hx,hy,250,Math.PI*1.06,Math.PI*1.94);c.strokeStyle=INK;c.lineWidth=14;c.stroke();c.strokeStyle='#d5d8de';c.lineWidth=10;c.stroke();
  for(let k=0;k<15;k++){const a=Math.PI*(1.1+k*0.8/14),sx=hx+Math.cos(a)*250,sy=hy+Math.sin(a)*250;
    c.setLineDash([10,8]);c.lineDashOffset=-t*30;c.strokeStyle=GRAY;c.globalAlpha=0.7;c.lineWidth=1.8;c.beginPath();c.moveTo(sx,sy);c.lineTo(fx,fy);c.stroke();c.setLineDash([]);c.lineDashOffset=0;c.globalAlpha=1;
    c.fillStyle=BLUE;c.beginPath();c.arc(sx,sy,5,0,TAU);c.fill();}
  const pr=10+3*Math.sin(t*5);c.beginPath();c.arc(fx,fy,pr+8,0,TAU);c.fillStyle=YEL;c.globalAlpha=0.6;c.fill();c.globalAlpha=1;ring(c,fx,fy,pr,'#ffc3b8',5,2);
  txt(c,TX.cobalt_60_sources_15,hx,128,20);
  txt(c,TX.focus_the_beams_meet,820,470,20);arrow(c,760,450,fx+18,fy+6,INK,2,30);
  txt(c,TX.elsewhere_the_dose_is,260,560,20,SOFT);
  badge(c,92,100,'Co-60');
},
brachy(c,t){
  c.beginPath();c.ellipse(680,380,250,170,0,0,TAU);c.fillStyle=PAPER;c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
  ring(c,690,390,60,'#ffc3b8',6,2.2);txt(c,TX.tumour,690,470,20);
  wrect(c,60,330,250,500,STEEL,4,2.6);txt(c,TX.machine_with_a_safe,155,310,19);trefoil(c,155,420,26);
  const cats=[[640,350],[690,330],[740,350]];
  cats.forEach((e,k)=>{c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(250,400+k*14);c.bezierCurveTo(400,400+k*14,420,e[1]+150,e[0],e[1]+130);c.lineTo(e[0],e[1]);c.stroke();});
  const k=Math.floor(t/3)%3,ph=(t%3)/3,e=cats[k],sy=e[1]+120-ph*110,sx=e[0];
  [70,45,22].forEach((r,i)=>{c.globalAlpha=0.25+i*0.2;c.beginPath();c.arc(sx,sy,r,0,TAU);c.fillStyle=YEL;c.fill();});c.globalAlpha=1;
  c.fillStyle=INK;c.beginPath();c.arc(sx,sy,5,0,TAU);c.fill();
  txt(c,TX.source_on_a_wire,sx+170,sy-120,19);arrow(c,sx+130,sy-104,sx+8,sy-8,INK,2,20);
  txt(c,TX.the_dose_falls_quickly,680,600,20,SOFT);
  badge(c,92,100,'Ir-192');
},
target(c,t){
  c.fillStyle='#ffe1dc';c.fillRect(40,230,1000,90);ln(c,40,230,1000,230,INK,2.2,3);ln(c,40,320,1000,320,INK,2.2,4);txt(c,TX.blood_vessel,80,212,19,SOFT,'left');
  const cells=[[620,470],[690,450],[760,480],[650,540],[730,545],[810,520]];
  cells.forEach((p,k)=>ring(c,p[0],p[1],34,'#ffc3b8',k+11,2));txt(c,TX.tumour_cells_with_psma,715,610,20);
  for(let k=0;k<7;k++){const ph=((t*0.12+k/7)%1);let x,y;
    if(ph<0.6){x=60+ph/0.6*560;y=275+12*Math.sin(k+ph*12);}else{const q=(ph-0.6)/0.4,cl=cells[k%cells.length];x=lerp(620,cl[0],q);y=lerp(275,cl[1]-34,q);}
    c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(x-12,y);c.lineTo(x+4,y);c.stroke();c.beginPath();c.arc(x+9,y,6,0,TAU);c.fillStyle=YEL;c.fill();c.stroke();
    if(ph>0.95){for(let j=0;j<3;j++){const a=j*2.1+k;c.fillStyle=BLUE;c.beginPath();c.arc(x+9+Math.cos(a)*14,y+Math.sin(a)*14,3,0,TAU);c.fill();}}}
  txt(c,TX.drug_molecule_lutetium_177,300,190,20);
  badge(c,92,100,'Lu-177');badge(c,940,100,'Ra-223',34);
},
smoke(c,t){
  const cyc=t%8,smoky=cyc>4,amt=smoky?Math.min(1,(cyc-4)/1.2):0;
  wrect(c,280,170,760,186,LEAD,3);wrect(c,280,454,760,470,LEAD,4);txt(c,'+',266,178,26,RED,'right');txt(c,'−',266,462,26,INK,'right');
  wrect(c,490,430,550,454,'#c9ecc4',6);txt(c,'americium',520,494,18);
  for(let k=0;k<8;k++){const ph=(t*1.4+k/8)%1,a=-Math.PI/2+(hash(k)-0.5)*1.6,r=ph*70;c.globalAlpha=1-ph;c.fillStyle=GREEN;c.beginPath();c.arc(520+Math.cos(a)*r,430+Math.sin(a)*r,4,0,TAU);c.fill();c.globalAlpha=1;}
  const nion=Math.round(16*(1-0.8*amt));
  for(let k=0;k<16;k++){const ph=(t*0.35+hash(k))%1,x=320+hash(k+5)*400,pos=k%2===0;
    if(k>=nion)continue;const y=pos?lerp(330,454,ph):lerp(330,186,ph);c.fillStyle=pos?RED:BLUE;c.beginPath();c.arc(x,y,4,0,TAU);c.fill();}
  for(let k=0;k<12;k++){if(!smoky)break;const x=200+((t-4)*60+hash(k)*500)%560,y=230+hash(k+2)*200;c.globalAlpha=0.55*amt;c.fillStyle='#9aa0ab';c.beginPath();c.arc(x,y,10+hash(k)*8,0,TAU);c.fill();c.globalAlpha=1;}
  c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();c.moveTo(760,178);c.lineTo(880,178);c.lineTo(880,280);c.moveTo(880,360);c.lineTo(880,462);c.lineTo(760,462);c.stroke();
  ring(c,880,320,40,'#ffffff',8);const ang=-Math.PI/2+(1-0.8*amt)*1.1-0.55;c.strokeStyle=RED;c.lineWidth=3;c.beginPath();c.moveTo(880,335);c.lineTo(880+Math.cos(ang)*32,335+Math.sin(ang)*32);c.stroke();txt(c,TX.current,880,384,18,SOFT);
  if(smoky&&amt>0.8&&Math.floor(t*4)%2===0)txt(c,TX.beep_beep,880,110,34,RED);
  txt(c,smoky?TX.smoke_catches_the_ions:TX.ionizes_the_air_a,520,128,22);
  badge(c,92,100,'Am-241');
},
ndt(c,t){
  wrect(c,120,300,920,380,STEEL,3,2.6);c.fillStyle='#b8bfcc';c.fillRect(505,300,50,80);ln(c,505,300,505,380,INK,1.6,5);ln(c,555,300,555,380,INK,1.6,6);
  ring(c,530,342,8,'#ffffff',7,1.6);txt(c,TX.weld_with_a_bubble,530,284,19);
  wrect(c,230,130,340,200,LEAD,8,2.6);txt(c,TX.container,285,112,19);
  c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(340,165);c.quadraticCurveTo(470,150,530,250);c.stroke();
  ring(c,530,262,7,'#ffc3b8',9,2);
  for(let k=0;k<5;k++){const x=470+k*30;gwave(c,530,270,x,430,t+k,GRAY,0.8,3);}
  wrect(c,380,440,680,462,'#2a2d33',10);txt(c,TX.film,700,452,19,INK,'left');
  c.fillStyle='#9aa0ab';c.beginPath();c.arc(530,451,8,0,TAU);c.fill();
  c.setLineDash([10,8]);c.strokeStyle=RED;c.lineWidth=2.2;c.beginPath();c.rect(90,90,860,430);c.stroke();c.setLineDash([]);
  txt(c,TX.restricted_zone,870,74,19,RED);trefoil(c,900,150,26);
  stick(c,1000,620,1.4,{ra:[16,-40]});txt(c,TX.remote_operator,990,520,18,INK,'right');
  txt(c,TX.bubble_darker_spot_on,530,494,20,SOFT);
  badge(c,92,100,'Ir-192');
},
steril(c,t){
  wrect(c,120,120,920,560,'#e3e5ea',3,3);wrect(c,170,170,870,510,PAPER,4);txt(c,TX.concrete_walls,520,100,19,SOFT);
  wrect(c,470,270,570,410,'#eef2fb',5);for(let k=0;k<6;k++){c.fillStyle=BLUE;c.fillRect(482+k*15,282,8,116);}txt(c,TX.cobalt_60,520,430,19);
  for(let k=0;k<8;k++){const a=k*TAU/8;gwave(c,520+Math.cos(a)*60,340+Math.sin(a)*60,520+Math.cos(a)*150,340+Math.sin(a)*130,t+k,GRAY,0.7,3);}
  const path=s=>{s=((s%1)+1)%1;const P=[[230,220],[810,220],[810,460],[230,460]],L=[580,240,580,240],T=1640;let d=s*T;for(let i=0;i<4;i++){if(d<=L[i]){const a=P[i],b=P[(i+1)%4],f=d/L[i];return[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];}d-=L[i];}return P[0];};
  c.strokeStyle='#b8bfcc';c.lineWidth=18;c.beginPath();c.rect(230,220,580,240);c.stroke();
  for(let k=0;k<10;k++){const p=path(t*0.03+k/10);wrect(c,p[0]-20,p[1]-16,p[0]+20,p[1]+16,SAND,k+20,1.8);}
  txt(c,TX.boxes_of_syringes_ride,520,600,20);
  badge(c,92,100,'Co-60');
},
c14(c,t){
  for(let k=0;k<4;k++){const x=180+k*90;c.strokeStyle=GRAY;c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(x-40,40);c.lineTo(x,150);c.stroke();c.setLineDash([]);chev(c,x,150,Math.atan2(110,40),10,0.5);}
  txt(c,TX.cosmic_rays_nitrogen_14,300,190,20);
  c.fillStyle='#d5c4a1';c.fillRect(280,400,24,140);c.strokeStyle=INK;c.lineWidth=2.2;c.strokeRect(280,400,24,140);
  ring(c,292,350,80,'#c9ecc4',5,2.4);ln(c,120,540,520,540,INK,2.4,9);
  txt(c,TX.living_tree_c_14,292,580,19);
  const OX=600,OY=560,GW=380,GH=300;
  c.strokeStyle=INK;c.lineWidth=2.4;wl(c,OX,OY,OX+GW+20,OY,3,1);chev(c,OX+GW+20,OY,0,11,0.5);wl(c,OX,OY,OX,OY-GH-20,5,1);chev(c,OX,OY-GH-20,-Math.PI/2,11,0.5);
  txt(c,TX.c_14_left,OX+10,OY-GH-30,19,INK,'left');txt(c,TX.time_since_death,OX+GW+16,OY+48,19,INK,'right');
  for(let k=1;k<=4;k++){const x=OX+k*GW/4.5;c.beginPath();c.moveTo(x,OY);c.lineTo(x,OY+7);c.stroke();txt(c,String(k*5700).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'),x,OY+24,15,SOFT);}
  txt(c,TX.years_2,OX+GW+16,OY+24,15,SOFT,'right');
  c.strokeStyle=BLUE;c.lineWidth=3;c.beginPath();for(let i=0;i<=90;i++){const tt=i/20,x=OX+tt*GW/4.5,y=OY-GH*Math.pow(2,-tt);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  const tt=(t*0.35)%4.5,px=OX+tt*GW/4.5,py=OY-GH*Math.pow(2,-tt);c.beginPath();c.arc(px,py,7,0,TAU);c.fillStyle=YEL;c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();
  txt(c,Math.round(100*Math.pow(2,-tt))+' %',px+14,py-16,19,INK,'left');
  badge(c,92,100,'C-14');
},
rtg(c,t){
  c.fillStyle='#f6e7dc';c.fillRect(0,470,1040,190);ln(c,0,470,1040,470,INK,2.2,3);
  for(let k=0;k<14;k++){c.fillStyle=INK;c.beginPath();c.arc(hash(k)*1040,30+hash(k+7)*150,1.8,0,TAU);c.fill();}
  wrect(c,420,330,720,400,'#ffffff',5,2.6);ln(c,560,330,560,250,INK,3,7);wrect(c,535,225,600,252,'#eef2fb',8);
  [450,540,630,700].forEach((x,k)=>ring(c,x,438,28,'#d5d8de',k+3,2.4));
  wrect(c,330,330,410,410,'#ffc3b8',9,2.6);for(let k=0;k<5;k++)ln(c,330+k*16+8,330,330+k*16+8,300,INK,2,k);
  for(let k=0;k<3;k++){const ph=(t*0.6+k/3)%1;c.globalAlpha=1-ph;gwave(c,300-k*18,320-ph*110,300-k*18,300-ph*110-40,t,RED,1-ph,3);}c.globalAlpha=1;
  txt(c,TX.heat_from_plutonium,250,230,20,RED);txt(c,TX.thermocouples_about_110_w,570,560,21);
  badge(c,92,100,'Pu-238');
},
xray(c,t){
  const on=(t%6)<4;
  c.beginPath();c.ellipse(520,110,120,46,0,0,TAU);c.fillStyle='#eef2fb';c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
  wrect(c,430,98,470,122,LEAD,3);poly(c,[[570,92],[610,110],[570,128]],LEAD);txt(c,TX.x_ray_tube,700,80,20,INK,'left');
  wrect(c,860,70,980,140,'#ffffff',4);txt(c,on?TX.on:TX.off,920,105,22,on?RED:SOFT);
  if(on){c.fillStyle='rgba(255,227,110,0.35)';c.beginPath();c.moveTo(560,150);c.lineTo(380,560);c.lineTo(740,560);c.closePath();c.fill();
    for(let k=0;k<5;k++)gwave(c,560,152,420+k*70,555,t+k,GRAY,0.8,3);}
  stick(c,560,520,4.2,{la:[-20,-26],ra:[20,-26]});
  c.beginPath();c.ellipse(572,388,26,18,0.3,0,TAU);c.fillStyle=on?'#4a4d55':'#9aa0ab';c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();
  txt(c,TX.stomach_with_barium_not,560,610,19,SOFT);
  wrect(c,360,560,760,578,'#2a2d33',6);txt(c,TX.detector,780,569,18,INK,'left');
  txt(c,TX.no_radioactive_isotope,150,110,22,RED);txt(c,on?TX.radiation_only_when_switched:TX.off_no_radiation,150,142,19,SOFT);
}
};
function cardHTML(a){
  let head;
  if(a.iso){const n=info(a.iso);head='<div class="fm-row head">'+nucH(n)+'<span class="nm">'+nm(n)+'</span><span class="nm">T = <b class="res" style="font-weight:400">'+hlText(n.hl)+'</b></span></div>';}
  else head=TX.x_ray_tube_no;
  return head+TX.radiation_2+(a.rs||a.rad)+TX.typical_activity+a.act+TX.dose+a.dose+'</dd><dt>ochrana</dt><dd>'+a.shield+TX.did_you_know+a.fact+'</dd></dl>';
}
function setApp(id){
  const a=APP[id]||APPS[0];ex.app=a.id;ex.t=0;
  $('uTitle').textContent=a.name;$('uMeta').textContent=a.iso?nm(info(a.iso))+' · '+(a.rs||a.rad).split(',')[0].split(';')[0]:TX.ionizing_radiation_without_radioactivity;
  const H=t=>'<h4 class="u-h">'+t+'</h4>',P=t=>'<p class="s-caption">'+t+'</p>';
  $('uCap').innerHTML=H(TX.how_it_works)+P(a.cap)+(a.radText?H(a.iso?TX.what_radiation:TX.how_x_rays_are)+P(a.radText):'')+(a.proc?H(a.id==='xray'?TX.how_the_image_forms:TX.what_happens)+P(a.proc):'');
  const w=a.why.replace(/^Proč[^:]*:\s*/,'');$('uWhy').innerHTML=H(a.iso?TX.why_this_isotope:TX.why_there_is_no_2)+P(w.charAt(0).toUpperCase()+w.slice(1));$('uFm').innerHTML=cardHTML(a);$('appSel').value=a.id;
}
(function(){const s=$('appSel');APPS.forEach(a=>{const o=document.createElement('option');o.value=a.id;o.textContent=a.name;s.appendChild(o);});
  s.addEventListener('change',()=>setApp(s.value));})();

/* ================= DÁVKY ================= */
const AY=304,lxD=v=>70+(Math.log10(v)+3)/7*920;
const DP=[
  {v:0.005,t1:TX.dental_x_ray,L:0,r:0},{v:0.02,t1:TX.chest_x_ray,L:1,r:0},{v:0.08,t1:TX.flight_across_the_atlantic,L:2,r:0},
  {v:1.4,t1:TX.head_ct,L:0,r:1},{v:4,t1:TX.bone_scintigraphy_2,L:1,r:1},{v:8,t1:TX.pet_fluorine_18_only,L:3,r:1},
  {v:10,t1:TX.abdominal_ct,L:0,r:0},{v:1000,t1:TX.radiation_sickness_all_at,L:1,r:1,col:RED}
];
function drawD(){
  const c=begin(SD);
  c.strokeStyle=INK;c.lineWidth=2.4;wl(c,50,AY,1015,AY,7,1);chev(c,1015,AY,0,11,0.5);
  for(let e=-3;e<=4;e++){const x=lxD(Math.pow(10,e));c.beginPath();c.moveTo(x,AY-6);c.lineTo(x,AY+6);c.stroke();
    txt(c,(e<0?fmtN(Math.pow(10,e),-e):String(Math.pow(10,e)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')),x,AY+26,17,SOFT);}
  txt(c,'mSv',1012,AY+50,19,INK,'right');
  [[1,TX.t_1_msv_per_year,36],[20,TX.t_20_msv_per_year,60]].forEach(q=>{
    const x=lxD(q[0]);c.setLineDash([7,6]);c.strokeStyle=RED;c.lineWidth=2;c.beginPath();c.moveTo(x,AY);c.lineTo(x,q[2]+12);c.stroke();c.setLineDash([]);
    txt(c,q[1],x+(q[0]===1?-8:8),q[2],18,RED,q[0]===1?'right':'left');});
  [[3,6,TX.natural_radiation_in_czechia,4,1,GREEN],[10,25,TX.pet_ct_total,4,0,BLUE]].forEach(b=>{
    const x0=lxD(b[0]),x1=lxD(b[1]),y=AY-36-b[3]*44;c.strokeStyle=b[5];c.lineWidth=8;c.globalAlpha=0.6;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.globalAlpha=1;
    txt(c,b[2],b[4]?x0-12:x1+12,y,18,INK,b[4]?'right':'left');});
  DP.forEach(p=>{
    const x=lxD(p.v),y=AY-36-p.L*44,col=p.col||BLUE;
    c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x,AY);c.lineTo(x,y);c.stroke();
    c.beginPath();c.arc(x,y,6.5,0,TAU);c.fillStyle=col;c.strokeStyle=PAPER;c.lineWidth=2.4;c.stroke();c.fill();
    txt(c,p.t1,p.r?x-12:x+12,y-8,18,INK,p.r?'right':'left');txt(c,fmtD(p.v),p.r?x-12:x+12,y+11,15,SOFT,p.r?'right':'left');
  });
  const H=ex.wr*ex.D,x=lxD(clamp(H,0.001,9999));
  c.fillStyle=YEL;c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(x,AY+40);c.lineTo(x-10,AY+58);c.lineTo(x+10,AY+58);c.closePath();c.fill();c.stroke();
  txt(c,TX.h_from_the_slider+fmtD(H),x,AY+78,18,INK);
}
function fmtD(v){if(v>=100)return Math.round(v).toLocaleString(TX.LOCALE)+' mSv';if(v>=1)return two(v)+' mSv';if(v>=0.1)return fmtN(v,2).replace(/0$/,'')+' mSv';return fmtN(v,3).replace(/0+$/,'').replace(/,$/,'')+' mSv';}
function updD(){
  const v=+$('dSl').value;ex.D=Math.pow(10,-2+4*v/100);ex.wr=+$('wrSel').value;
  const Dt=fmtD(ex.D).replace('mSv','mGy'),H=ex.wr*ex.D;
  $('dOut').textContent=Dt;$('dW').textContent=String(ex.wr);$('dD').textContent=Dt;$('dH').textContent=fmtD(H);
  $('dTxt').textContent=ex.wr===20?TX.the_same_energy_deposited:ex.wr===2?TX.protons_have_a_weighting:TX.for_x_rays_and;
  ex.dDirty=true;
}
['input','change'].forEach(ev=>{$('dSl').addEventListener(ev,updD);$('wrSel').addEventListener(ev,updD);});

/* ================= PŘÍBĚH ================= */
const eq=(arr)=>'<div class="fm-row">'+arr.join('')+'</div>';
const N=n=>nucH(info(n));
const S_=t=>'<span>'+t+'</span>';
const P_=(A,Z,s,cls)=>'<span class="nuc'+(cls?' '+cls:'')+'"><span class="pre"><span>'+A+'</span><span>'+Z+'</span></span>'+s+'</span>';
const PANELS=[
 {title:TX.a_chemist_in_his,meta:'Michigan, USA',
  cap:TX.as_a_boy_david,
  fm:()=>TX.which_elements_have_no,
  draw(c,t){
    wrect(c,120,70,540,250,'#ffffff',3);txt(c,TX.periodic_table,330,52,19,SOFT);
    const rows=[[0,17],[0,1,12,13,14,15,16,17]];for(let r=0;r<7;r++)for(let k=0;k<18;k++){if(r===0&&k>0&&k<17)continue;if((r===1||r===2)&&k>1&&k<12)continue;const x=134+k*22.4,y=84+r*23;c.strokeStyle='#b8bfcc';c.lineWidth=1.2;c.strokeRect(x,y,19,19);if(hash(r*18+k)<0.35){c.fillStyle=r>=5&&k>=13||r===6?'#c9ecc4':'#b9d0ff';c.fillRect(x+1,y+1,17,17);}}
    wrect(c,90,430,700,446,SAND,5);ln(c,120,446,120,600,INK,3,6);ln(c,670,446,670,600,INK,3,7);
    poly(c,[[200,430],[214,380],[214,350],[234,350],[234,380],[248,430]],'#c9ecc4');poly(c,[[290,430],[296,340],[316,340],[322,430]],'#b9d0ff');
    for(let k=0;k<4;k++){const ph=(t*0.8+k/4)%1;c.globalAlpha=1-ph;ring(c,224+Math.sin(k*3+t)*6,345-ph*70,5+ph*8,'#ffffff',k,1.4);}c.globalAlpha=1;
    c.save();c.translate(470,418);c.rotate(-0.12);wrect(c,-70,-12,70,12,YEL,9);c.restore();txt(c,TX.the_golden_book_of,470,386,18);
    stick(c,820,600,2.6,{ra:[22,-46],la:[-18,-30]});ring(c,880,470,12,'#ffc3b8',4,1.8);
    for(let k=0;k<6;k++){const a=k*TAU/6+t;c.strokeStyle=RED;c.lineWidth=2;c.beginPath();c.moveTo(880+Math.cos(a)*16,450+Math.sin(a)*16);c.lineTo(880+Math.cos(a)*26,450+Math.sin(a)*26);c.stroke();}
  }},
 {title:TX.atomic_energy_merit_badge,meta:TX.scouts,
  cap:TX.in_the_scouts_david,
  fm:()=>TX.how_a_geiger_counter,
  draw(c,t){
    stick(c,300,600,3.2,{hat:'scout',ra:[24,-34]});
    ring(c,700,230,110,'#ffffff',3,3);c.strokeStyle=BLUE;c.lineWidth=2.4;for(let k=0;k<3;k++){c.beginPath();c.ellipse(700,230,70,24,k*Math.PI/3,0,TAU);c.stroke();}
    c.fillStyle=RED;c.beginPath();c.arc(700,230,10,0,TAU);c.fill();txt(c,TX.atomic_energy_merit_badge_2,700,370,21);
    wrect(c,560,450,760,540,STEEL,5,2.6);wrect(c,760,478,900,500,'#eef2fb',7);ring(c,610,495,22,'#ffffff',8);
    c.strokeStyle=RED;c.lineWidth=3;const a=-Math.PI*0.75+0.5*Math.abs(Math.sin(t*3));c.beginPath();c.moveTo(610,500);c.lineTo(610+Math.cos(a)*18,500+Math.sin(a)*18);c.stroke();
    if(Math.sin(t*9)>0.3)txt(c,TX.click,830,440,24,RED);txt(c,TX.geiger_counter,660,570,20);
  }},
 {title:TX.source_no_1_smoke,meta:'americium-241',
  cap:TX.david_knew_that_smoke,
  fm:()=>eq([N('Am-241'),S_('→'),N('Np-237'),S_('+'),'<span class="c-a">α</span>'])+TX.half_life_t_3+hlText(info('Am-241').hl)+TX.a_detector_has_37,
  draw(c,t){
    for(let k=0;k<26;k++){const x=520+(k%7)*62+(Math.floor(k/7)%2)*31,y=560-Math.floor(k/7)*34;c.beginPath();c.ellipse(x,y,30,13,0,0,TAU);c.fillStyle='#ffffff';c.fill();c.strokeStyle=INK;c.lineWidth=1.8;c.stroke();c.beginPath();c.ellipse(x,y-3,10,4,0,0,TAU);c.stroke();}
    wrect(c,700,190,900,300,SAND,7,2.4);txt(c,TX.parcel_100_detectors,800,245,19);ln(c,700,190,900,300,INK,1.2,8);
    ring(c,420,300,110,'#ffffff',3,2.6);txt(c,TX.inside_the_detector,420,170,19,SOFT);wrect(c,390,350,450,370,'#c9ecc4',5);
    for(let k=0;k<6;k++){const ph=(t*1.2+k/6)%1,a=-Math.PI/2+(hash(k)-0.5)*1.4;c.globalAlpha=1-ph;c.fillStyle=GREEN;c.beginPath();c.arc(420+Math.cos(a)*ph*60,350+Math.sin(a)*ph*60,4,0,TAU);c.fill();}c.globalAlpha=1;
    txt(c,TX.americium_less_than_a,420,392,18);
    stick(c,120,600,2.2,{ra:[20,-52]});bubble(c,30,440,220,54,TX.for_a_school_project,110,450+44);
    badge(c,92,100,'Am-241',36);
  }},
 {title:TX.source_no_2_lantern,meta:'thorium-232',
  cap:TX.older_mantles_for_camping,
  fm:()=>eq([N('Th-232'),S_('→'),N('Ra-228'),S_('+'),'<span class="c-a">α</span>'])+TX.half_life_t_3+hlText(info('Th-232').hl)+TX.thorium_232_does_not,
  draw(c,t){
    [[200,330],[340,330],[480,330]].forEach((p,k)=>{wrect(c,p[0]-30,p[1]+60,p[0]+30,p[1]+80,STEEL,k);c.beginPath();c.ellipse(p[0],p[1]+10,38,52,0,0,TAU);c.fillStyle='#eef2fb';c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke();
      c.beginPath();c.ellipse(p[0],p[1]+12,16,22,0,0,TAU);c.fillStyle=YEL;c.globalAlpha=0.6+0.3*Math.sin(t*6+k);c.fill();c.globalAlpha=1;c.stroke();wrect(c,p[0]-30,p[1]-52,p[0]+30,p[1]-40,STEEL,k+3);});
    txt(c,TX.lanterns_with_thorium_mantles,340,230,20);
    c.fillStyle='#9aa0ab';c.beginPath();c.moveTo(640,560);c.quadraticCurveTo(760,440,880,560);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke();txt(c,TX.ash_from_thousands_of,760,600,20);
    wrect(c,880,380,960,410,STEEL,6);const fl=8*Math.sin(t*14);poly(c,[[880,395],[820,380+fl],[790,395],[820,410-fl]],'#ffc3b8',1.8);txt(c,TX.blowtorch,920,360,18);
    badge(c,92,100,'Th-232',36);
  }},
 {title:TX.source_no_3_radium,meta:TX.radium_226_and_tritium,
  cap:TX.david_drove_around_junkyards,
  fm:()=>eq([N('Ra-226'),S_('→'),N('Rn-222'),S_('+'),'<span class="c-a">α</span>'])+eq([N('H-3'),S_('→'),N('He-3'),S_('+'),'<span class="c-b">e⁻</span>',S_('+'),'<span class="c-g">ν̄</span>'])+'<div class="fm-row sub"><span>radium</span><i>T</i><span>=</span><span>'+hlText(info('Ra-226').hl)+'</span><span>· tritium</span><i>T</i><span>=</span><span>'+hlText(info('H-3').hl)+TX.luminous_paint_is_a,
  draw(c,t){
    wrect(c,560,180,960,470,'#ffffff',3,2.6);poly(c,[[540,180],[760,90],[980,180]],'#eef2fb');wrect(c,620,250,740,350,'#eef2fb',5);wrect(c,800,300,880,470,SAND,6);
    wrect(c,600,196,920,232,YEL,9);txt(c,TX.antiques,760,214,21);
    ring(c,680,300,38,'#ffffff',8,2.4);for(let k=0;k<12;k++){const a=k*TAU/12;c.fillStyle='#8fd18a';c.globalAlpha=0.6+0.4*Math.sin(t*3);c.beginPath();c.arc(680+Math.cos(a)*28,300+Math.sin(a)*28,3,0,TAU);c.fill();}c.globalAlpha=1;
    ln(c,680,300,680,278,INK,2.4,4);ln(c,680,300,696,306,INK,2.4,5);
    const cx=150+((t*40)%260);wrect(c,cx,500,cx+230,560,'#b9d0ff',7,2.6);poly(c,[[cx+50,500],[cx+80,460],[cx+170,460],[cx+200,500]],'#eef2fb');
    ring(c,cx+50,568,20,'#6b7080',3);ring(c,cx+180,568,20,'#6b7080',4);
    if(Math.sin(t*12)>0)txt(c,TX.click_click_click,cx+120,430,24,RED);
    c.save();c.translate(470,330);c.rotate(0.15);wrect(c,-14,-30,14,30,'#c9ecc4',31,2.2);wrect(c,-9,-42,9,-30,STEEL,32,2);c.restore();txt(c,TX.vial_of_radium_paint,470,388,18,INK);arrow(c,500,320,640,300,INK,2,-20);
    badge(c,92,100,'Ra-226',36);badge(c,240,100,'H-3',30);
  }},
 {title:TX.the_shed_behind_the,meta:'1994, Commerce Township, Michigan',
  cap:TX.in_his_mothers_garden,
  fm:()=>TX.what_he_wanted_to
    +eq([P_('1','0','n'),S_('+'),N('Th-232'),S_('→'),N('Th-233')])
    +eq([N('Th-233'),S_('→'),N('Pa-233'),S_('+'),'<span class="c-b">e⁻</span>',S_('('+hlText(info('Th-233').hl)+')')])
    +eq([N('Pa-233'),S_('→'),N('U-233'),S_('+'),'<span class="c-b">e⁻</span>',S_('('+hlText(info('Pa-233').hl)+')')])+'</div>'
    +TX.simple_neutron_sources_use,
  draw(c,t){
    shed(c,260,260,300,260);wrect(c,360,400,460,470,LEAD,5,2.6);txt(c,TX.lead_block,410,505,19,INK);
    for(let k=0;k<6;k++){const a=-Math.PI/2+(k-2.5)*0.45;gwave(c,410+Math.cos(a)*40,410+Math.sin(a)*40,410+Math.cos(a)*(140+20*Math.sin(t+k)),410+Math.sin(a)*(140+20*Math.sin(t+k)),t+k,GRAY,0.7,3);}
    [620,730,840,950].forEach((x,k)=>house(c,x-30,460,1.3,k+20));
    arrow(c,560,560,980,560,INK,2,0);txt(c,TX.it_clicks_even_five,780,600,20);
    stick(c,130,600,2.4,{la:[-22,-40],ra:[18,-46]});bubble(c,20,330,330,56,TX.too_much_radioactivity_in,110,430);
    txt(c,TX.contaminated_items_up_to,410,104,21,RED);
  }},
 {title:TX.police_stop,meta:TX.t_31_august_1994,
  cap:TX.the_police_stopped_david,
  fm:()=>TX.why_distance_helps_h,
  draw(c,t){
    wrect(c,560,380,900,460,'#ffffff',3,2.6);poly(c,[[620,380],[660,320],[820,320],[860,380]],'#eef2fb');ring(c,620,470,24,'#6b7080',5);ring(c,840,470,24,'#6b7080',6);
    const blink=Math.floor(t*3)%2;wrect(c,700,300,730,318,blink?RED:'#ffc3b8',7);wrect(c,730,300,760,318,blink?'#b9d0ff':BLUE,8);txt(c,TX.police,730,420,20,BLUE);
    wrect(c,200,400,480,470,'#b9d0ff',9,2.6);poly(c,[[200,400],[180,330],[300,330],[330,400]],'#eef2fb');ring(c,250,480,22,'#6b7080',3);ring(c,430,480,22,'#6b7080',4);
    for(let k=0;k<4;k++)wrect(c,210+k*28,370,234+k*28,394,'#d5d8de',k+20,1.6);txt(c,TX.boot_boxes_in_foil,260,300,19);
    stick(c,960,600,2.4,{hat:'police',la:[-26,-40]});stick(c,120,600,2.4,{ra:[20,-30]});
    bubble(c,40,380,220,56,TX.its_radioactive,110,440);
  }},
 {title:TX.a_cleanup_like_after,meta:TX.t_2628_june_1995,
  cap:TX.the_site_was_put,
  fm:()=>TX.why_it_had_to+hlText(info('Ra-226').hl)+TX.after_ten_half_lives+hlText(info('Ra-226').hl).replace(TX.years_4,'')+TX.years_16_000_years,
  draw(c,t){
    for(let k=0;k<4;k++){const x=420+k*80;wrect(c,x,430,x+60,540,'#ffe36e',k+3,2.4);trefoil(c,x+30,485,18);}
    stick(c,250,600,2.6,{suit:true,ra:[24,-30]});stick(c,820,600,2.6,{suit:true,la:[-26,-34]});
    wrect(c,880,380,1010,470,'#ffffff',5,2.4);ring(c,910,480,16,'#6b7080',6);ring(c,980,480,16,'#6b7080',7);
    arrow(c,900,350,1000,300,INK,2.2,-20);txt(c,'Utah',1000,280,22);
    wrect(c,80,250,200,340,SAND,9);ln(c,80,250,200,340,INK,1.6,4);ln(c,200,250,80,340,INK,1.6,5);txt(c,TX.remains_of_the_shed,140,230,18);
    txt(c,TX.over_60_000,560,380,24,RED);
  }},
 {title:TX.how_much_was_there,meta:TX.what_can_and_cannot,
  cap:TX.the_authorities_found_items,
  fm:()=>TX.a_rough_estimate_using,
  draw(c,t){
    const OX=140,OY=560,GW=760,GH=400,lx=r=>OX+(Math.log10(r)+2)/6*GW,ly=v=>OY-(Math.log10(v)+5)/9*GH;
    c.strokeStyle=INK;c.lineWidth=2.4;wl(c,OX,OY,OX+GW+20,OY,3,1);chev(c,OX+GW+20,OY,0,11,0.5);wl(c,OX,OY,OX,OY-GH-20,5,1);chev(c,OX,OY-GH-20,-Math.PI/2,11,0.5);
    [[0.01,'1 cm'],[0.1,'10 cm'],[1,'1 m'],[10,'10 m'],[100,'100 m'],[1000,'1 km']].forEach(q=>{const x=lx(q[0]);c.beginPath();c.moveTo(x,OY);c.lineTo(x,OY+7);c.stroke();txt(c,q[1],x,OY+24,16,SOFT);});
    [[1000,TX.t_1_000],[1,TX.background],[0.001,TX.t_0_001]].forEach(q=>{const y=ly(q[0]);c.beginPath();c.moveTo(OX,y);c.lineTo(OX-7,y);c.stroke();txt(c,q[1],OX-12,y,16,SOFT,'right');});
    txt(c,TX.distance_from_the_source,OX+GW+16,OY+48,18,INK,'right');txt(c,TX.times_above_background,OX+10,OY-GH-30,18,INK,'left');
    c.setLineDash([8,6]);c.strokeStyle=GREEN;c.lineWidth=2.4;c.beginPath();c.moveTo(OX,ly(1));c.lineTo(OX+GW,ly(1));c.stroke();c.setLineDash([]);
    c.fillStyle='rgba(201,236,196,0.35)';c.fillRect(OX+2,ly(1),GW,OY-ly(1));txt(c,TX.below_background_the_instrument,OX+GW-10,ly(1)+30,17,SOFT,'right');
    [[1000,BLUE,TX.t_1_object],[100000,RED,TX.t_100_objects]].forEach(q=>{c.strokeStyle=q[1];c.lineWidth=3;c.beginPath();let st=true;for(let i=0;i<=60;i++){const r=Math.pow(10,-2+i/10),v=q[0]*Math.pow(0.01/r,2);if(v<1e-5)break;const x=lx(r),y=ly(v);if(st){c.moveTo(x,y);st=false;}else c.lineTo(x,y);}c.stroke();});
    txt(c,TX.t_1_object,lx(0.03),ly(110)-18,18,BLUE,'left');txt(c,TX.t_100_objects,lx(0.12),ly(7000)-18,18,RED,'left');
    const x60=lx(60);c.setLineDash([6,6]);c.strokeStyle=INK;c.lineWidth=1.8;c.beginPath();c.moveTo(x60,OY);c.lineTo(x60,OY-GH+40);c.stroke();c.setLineDash([]);
    txt(c,TX.t_5_houses_60_m,x60,OY-GH+24,18,INK);
    const p=(t*0.25)%1,r=Math.pow(10,-2+p*5),v=1000*Math.pow(0.01/r,2);if(v>1e-5){c.beginPath();c.arc(lx(r),ly(v),7,0,TAU);c.fillStyle=YEL;c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();}
  }},
 {title:TX.irradiation_or_contamination,meta:TX.three_terms_that_are,
  cap:TX.irradiation_means_that_radiation,
  fm:()=>TX.how_long_a_substance,
  draw(c,t){
    const cols=[[175,TX.irradiation_from_outside,TX.external_exposure],[520,TX.surface_contamination,TX.external_exposure],[865,TX.internal_contamination,TX.internal_exposure]];
    cols.forEach((q,i)=>{txt(c,q[1],q[0],70,24,INK);txt(c,q[2],q[0],98,18,SOFT);if(i)c.strokeStyle='#d5d8de',c.lineWidth=2,c.setLineDash([6,6]),c.beginPath(),c.moveTo(q[0]-172,60),c.lineTo(q[0]-172,600),c.stroke(),c.setLineDash([]);});
    /* 1: zdroj venku */
    wrect(c,40,360,100,420,'#f4efe1',3,2.2);trefoil(c,70,390,16);
    const on=((t*0.25)%1)<0.65;
    if(on){for(let k=0;k<3;k++){const y=370+k*22,ph=(t*90+k*30)%150;c.strokeStyle=GRAY;c.lineWidth=2.4;c.beginPath();for(let s=0;s<=60;s+=3){const x=110+ph+s,yy=y+Math.sin((x)/7)*5;s?c.lineTo(x,yy):c.moveTo(x,yy);}c.stroke();}}
    stick(c,215+(on?0:60),470,2.2,{});
    txt(c,on?TX.radiation_passes_through_the:TX.walked_away_irradiation_stopped,175,520,18,on?GRAY:GREEN);
    txt(c,TX.the_person_is_not,175,550,18,INK);
    /* 2: prach na kůži a oblečení */
    stick(c,520,470,2.2,{});
    for(let k=0;k<14;k++){const a=k*2.4,x=520+Math.cos(a)*(20+(k%3)*8),y=350+((k*37)%110);c.fillStyle='#e5a50a';c.beginPath();c.arc(x,y,4.5,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=1;c.stroke();
      const ph=(t*1.3+k*0.17)%1;if(ph<0.5){c.globalAlpha=1-ph*2;c.fillStyle=k%2?BLUE:GRAY;c.beginPath();c.arc(x+Math.cos(a)*ph*60,y+Math.sin(a)*ph*60,2.6,0,TAU);c.fill();c.globalAlpha=1;}}
    txt(c,TX.radioactive_dust_on_skin,520,520,18,INK);
    txt(c,TX.washing_and_undressing_help,520,550,18,GREEN);
    /* 3: uvnitř těla */
    stick(c,865,470,2.2,{});
    c.strokeStyle=RED;c.lineWidth=1.6;c.setLineDash([4,4]);c.beginPath();c.ellipse(865,398,24,26,0,0,TAU);c.stroke();c.setLineDash([]);
    for(let k=0;k<7;k++){const x=852+(k%3)*13,y=386+Math.floor(k/3)*12;c.fillStyle='#e5a50a';c.beginPath();c.arc(x,y,4,0,TAU);c.fill();
      const ph=(t*1.6+k*0.31)%1;c.globalAlpha=1-ph;c.fillStyle=GREEN;const a=k*1.9;c.beginPath();c.arc(x+Math.cos(a)*ph*16,y+Math.sin(a)*ph*16,2.4,0,TAU);c.fill();c.globalAlpha=1;}
    txt(c,TX.inhaled_dust_in_the,865,250,17,RED);
    txt(c,TX.irradiates_living_cells_from,865,520,18,INK);
    txt(c,TX.distance_and_shielding_do,865,550,18,RED);
  }},
 {title:TX.what_happened_next,meta:'1995–2016',
  cap:TX.shortly_after_the_cleanup,
  fm:()=>TX.did_the_radiation_harm,
  draw(c,t){
    poly(c,[[120,450],[920,450],[880,520],[170,520]],'#d5d8de');wrect(c,620,390,700,450,'#ffffff',5);ln(c,660,390,660,350,INK,2.4,6);
    for(let k=0;k<8;k++){c.strokeStyle=BLUE;c.lineWidth=2;c.beginPath();c.arc(100+k*120+((t*30)%120),560,30,Math.PI*1.1,Math.PI*1.9);c.stroke();}
    txt(c,TX.uss_enterprise_a_ship,520,320,21);
    const ys=[[1991,TX.merit_badge],[1994,TX.police_2],[1995,TX.epa_cleanup],[2007,TX.arrest],[2016,TX.death]];
    ln(c,120,170,920,170,INK,2.4,3);ys.forEach((q,k)=>{const x=120+(q[0]-1991)/25*800;c.fillStyle=k===ys.length-1?INK:YEL;c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(x,170,8,0,TAU);c.fill();c.stroke();
      const up=k%2;txt(c,String(q[0]),x,up?118:140,18);txt(c,q[1],x,up?224:200,17,SOFT);});
  }},
 {title:TX.what_to_take_away,meta:TX.lessons,
  cap:TX.david_was_curious_and,
  fm:()=>TX.lessons_you_cannot_build,
  draw(c,t){
    trefoil(c,520,250,110);
    [[180,500,TX.smoke_detector_2],[400,500,TX.lantern_mantle],[640,500,TX.luminous_dial],[860,500,TX.minerals]].forEach((q,k)=>{
      ring(c,q[0],q[1],46,'#ffffff',k+3,2.4);txt(c,q[2],q[0],q[1]+72,18);
      c.strokeStyle=RED;c.lineWidth=4;c.beginPath();c.moveTo(q[0]-34,q[1]-34);c.lineTo(q[0]+34,q[1]+34);c.stroke();});
    txt(c,TX.do_not_dismantle,520,410,30,RED);
  }}
];
function setPanel(i){
  ex.panel=(i+PANELS.length)%PANELS.length;ex.t=0;const p=PANELS[ex.panel];
  $('sTitle').textContent=p.title;$('sMeta').textContent=(ex.panel+1)+'/'+PANELS.length+' · '+p.meta;
  $('sCap').innerHTML=p.cap;$('sFm').innerHTML=p.fm();$('stOut').textContent=(ex.panel+1)+' / '+PANELS.length;
}
$('stPrev').addEventListener('click',()=>setPanel(ex.panel-1));
$('stNext').addEventListener('click',()=>setPanel(ex.panel+1));
function drawS(){
  const c=begin(SS);PANELS[ex.panel].draw(c,ex.t);
  for(let k=0;k<PANELS.length;k++){const x=520+(k-(PANELS.length-1)/2)*26;c.beginPath();c.arc(x,640,k===ex.panel?7:5,0,TAU);c.fillStyle=k===ex.panel?YEL:'#d5d8de';c.fill();c.strokeStyle=INK;c.lineWidth=1.6;c.stroke();}
}
SS.st.addEventListener('click',e=>{
  const r=SS.cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1040,y=(e.clientY-r.top)/r.height*660;
  if(y>620){for(let k=0;k<PANELS.length;k++){const px=520+(k-(PANELS.length-1)/2)*26;if(Math.abs(x-px)<12){setPanel(k);return;}}}
  setPanel(ex.panel+1);
});
SU.st.addEventListener('click',()=>toggleRun());

function drawU(){const c=begin(SU);SCN[ex.app](c,ex.t);if(state.paused)txt(c,TX.paused_click_to_play,1026,22,19,SOFT,'right');}
setApp('pet');setPanel(0);updD();
return{
  show(m){ex.mode=m;ex.dDirty=true;},
  setApp,setPanel,
  frame(dt){
    if(ex.mode!=='vyuziti'&&ex.mode!=='skaut')return;
    const keep=FS;
    if(!state.paused)ex.t+=dt;
    if(ex.mode==='vyuziti'){drawU();if(ex.dDirty){drawD();ex.dDirty=false;}}
    else drawS();
    FS=keep;
  }
};
})();
