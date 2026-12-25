/* přepínání kapitol, hlavní smyčka a start */
'use strict';
function frame(now){raf=0;let more=false;if(mode==='uvod'){more=drawAbc();more=drawTut()||more}else if(mode==='proc')more=drawProc(now);else if(mode==='stupnice')more=tickScale(now);else if(mode==='historie')drawHist();else if(mode==='pravitko')more=tickRule(now);else if(mode==='dnes'){more=drawFl();more=drawLg()||more}if(more)loop()}
function setMode(m){mode=m;anim=null;abStop();document.querySelectorAll('[data-s]').forEach(e=>e.hidden=e.dataset.s!==m);document.querySelectorAll('#tabs button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.m===m));t0=st0=performance.now();if(m==='tabulky')tables(tStep);loop()}
document.querySelectorAll('#tabs button').forEach(e=>e.onclick=()=>{setMode(e.dataset.m);try{location.hash=e.dataset.m}catch(_){}});
document.querySelector('[data-replay]').onclick=$('p1').oninput=$('p2').oninput=()=>{t0=performance.now();loop()};
document.querySelectorAll('[data-st]').forEach(e=>e.onclick=()=>{stage=+e.dataset.st;st0=performance.now();loop()});
$('sa').oninput=$('sb').oninput=loop;
addEventListener('resize',loop);addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==mode&&document.querySelector(`[data-s="${h}"]`))setMode(h)});
tutShow();const h0=location.hash.slice(1);setMode(document.querySelector(`[data-s="${h0}"]`)?h0:'uvod');
document.fonts&&document.fonts.ready.then(loop);
