'use strict';
const $=id=>document.getElementById(id);
const fmt=(x,d=0)=>x.toLocaleString(TX.LOCALE,{minimumFractionDigits:d,maximumFractionDigits:d});
/* ---------- stav ---------- */
const EXTRA=()=>({E7:400,bq:null,fix:[null,null,null],n:1,on:false,li:false,U9:0,low:false,mc:null});
const KEY='rutherford-v1';
const S={step:0,max:0,fired:false,done:{},data:{},hand:null,guess:null,lnR:Math.log10(ATOM),sizePts:{79:{},13:{}},Z:79,E:8,scale:null,ans:null};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.data)Object.assign(S,o);}catch(e){}
for(const [k,v] of Object.entries(EXTRA()))if(S[k]===undefined)S[k]=v;
if(S.done[6])S.max=Math.max(S.max,7);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};

/* ---------- animace ---------- */
let T=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,shots=[],flashes=[],meas=null,det=150,aim=0.6,fall=null,paths=null,pathsKey='';

