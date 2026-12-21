/* Údolí stability – zvýraznění ovládání */
'use strict';
/* ================= ovládání patří ke slidu, který je vidět ================= */
(function(){
  const bar=$('bar'),bh=document.createElement('span');bh.className='bh';bh.id='bh';bar.appendChild(bh);
  const MAP=[['#ex','slide'],['#stp','slide'],['#cMode','slide'],['#zi','slide'],['#g3','slide'],['#pause','slide sA sB sU sS sW sN sR sK sX'],['#pP','sX'],['#nP','sX'],['#preSel','sX'],['#rSeg','sR'],['#pbSl','sR'],['#isoSel','sN'],
    ['#tSeg','sA'],['#hlSel','sB'],['#tau','sB'],['#again','sB'],['#appSel','sU'],['#wrSel','sD'],['#dSl','sD'],['#stPrev','sS']];
  const els=[];
  MAP.forEach(m=>{const e=document.querySelector(m[0]);if(!e)return;const box=e.closest('.ctl,.grp')||e;box.dataset.for=m[1];els.push(box);
    const go=()=>{if(box.dataset.for.split(' ').indexOf(bar.dataset.on)>=0)return;const id=box.dataset.for.split(' ').find(i=>{const s=$(i);return s&&s.offsetParent!==null;});
      if(id){try{window.scrollTo({top:$(id).getBoundingClientRect().top+window.scrollY-90,behavior:'smooth'});}catch(_){}}};
    box.addEventListener('pointerdown',go);box.addEventListener('focusin',go);});
  const IDS=['sI','sW','sN','sR','sX','sK','slide','sA','sB','sC','sU','sD','sS'],vis={};
  function pick(){let best=null,bv=0;IDS.forEach(i=>{const s=$(i);if(!s||s.offsetParent===null)return;const r=s.getBoundingClientRect(),h=window.innerHeight,v=Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,90));if(v>bv){bv=v;best=i;}});
    if(best){bar.dataset.on=best;const t=$(best).querySelector('.s-title');bh.textContent=t?TX.controls_for+t.textContent.replace(/\s+/g,' ').trim():'';
      const has=els.some(e=>e.dataset.for.split(' ').indexOf(best)>=0&&e.offsetParent!==null);bh.classList.toggle('none',!has);if(!has)bh.textContent=best==='sI'?TX.introduction_choose_a_part:(t?t.textContent.trim()+': ':'')+TX.no_controls_just_click;}}
  window.addEventListener('scroll',pick,{passive:true});window.addEventListener('resize',pick);
  ['bI','b2','b3','bP','bX','bU','bS'].forEach(id=>$(id).addEventListener('click',()=>setTimeout(pick,30)));$('rSeg').addEventListener('click',()=>setTimeout(pick,30));
  window.addEventListener('hashchange',()=>setTimeout(pick,30));
  $('appSel').addEventListener('change',()=>setTimeout(pick,30));$('stNext').addEventListener('click',()=>setTimeout(pick,30));$('stPrev').addEventListener('click',()=>setTimeout(pick,30));
  setTimeout(pick,60);
})();
