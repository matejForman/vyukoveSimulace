'use strict';
const TAU=Math.PI*2,RAD=Math.PI/180;
/* ---------- fyzika ---------- */
const E0=7.7, ATOM=135000;
const headOn=(Z,E)=>2*Z*1.44/E;            /* fm */
const D0=headOn(79,E0);
const rmin=(d,th)=>d/2*(1+1/Math.sin(th*RAD/2));
/* dráha v jednotkách d; náboj jádra rozprostřený v kouli o poloměru R */
function orbit(b,R,keep){
  const X=14; let x=-X,y=b,vx=1,vy=0;
  /* rychlost v počátečním bodě dle zachování energie */
  const V=r=>r>=R?1/r:(3-(r*r)/(R*R))/(2*R);
  const v0=Math.sqrt(Math.max(0,1-V(Math.hypot(x,y)))); vx=v0;
  const pts=keep?[[x,y]]:null;
  const acc=(px,py)=>{const r=Math.hypot(px,py),k=r>=R?0.5/(r*r*r):0.5/(R*R*R);return[k*px,k*py];};
  let a=acc(x,y);
  for(let i=0;i<20000;i++){
    const r=Math.hypot(x,y),h=Math.max(0.004,Math.min(0.25,0.03*r));
    vx+=a[0]*h/2;vy+=a[1]*h/2;x+=vx*h;y+=vy*h;a=acc(x,y);vx+=a[0]*h/2;vy+=a[1]*h/2;
    if(keep)pts.push([x,y]);
    if(Math.hypot(x,y)>X+0.5&&x*vx+y*vy>0)break;
  }
  /* zbývající ohyb bodového náboje mimo okno je zanedbatelný pro kresbu */
  return{pts,th:Math.abs(Math.atan2(vy,vx))/RAD};
}
const ANG=[15,30,45,60,75,90,105,120,135,150];
const RATE150=24;
const ruth=th=>RATE150*Math.pow(Math.sin(75*RAD)/Math.sin(th*RAD/2),4);
/* předpověď pro kouli o poloměru R (v d): histogram úhlů, normovaný na bodový náboj */
const cache=new Map();
function predict(R){
  const key=R.toPrecision(3); if(cache.has(key))return cache.get(key);
  const res={};
  if(R<0.5) ANG.forEach(t=>res[t]=ruth(t));
  else if(R>60) ANG.forEach(t=>res[t]=0);
  else{
    const N=420,bmax=Math.max(6,Math.min(1.3*R,30)),db=bmax/N,list=[];
    for(let i=0;i<N;i++){const b=(i+0.5)*db;list.push([orbit(b,R,false).th,b*db]);}
    ANG.forEach(t=>{
      const lo=t-6,hi=t+6;let s=0;list.forEach(q=>{if(q[0]>=lo&&q[0]<hi)s+=q[1];});
      /* plocha mezikruží, která u bodového náboje míří do stejného okna */
      const bp=a=>0.5/Math.tan(a*RAD/2),ref=(bp(lo)**2-bp(hi)**2)/2;
      res[t]=ruth(t)*s/ref;
    });
  }
  cache.set(key,res);return res;
}
function poisson(m){
  if(m>50){const u=Math.random(),v=Math.random();return Math.max(0,Math.round(m+Math.sqrt(m)*Math.sqrt(-2*Math.log(u||1e-9))*Math.cos(TAU*v)));}
  let L=Math.exp(-m),k=0,p=1;do{k++;p*=Math.random();}while(p>L);return k-1;
}
const gam=E=>Math.exp(-31.29*3*Math.sqrt(0.881/(E*0.875)));
