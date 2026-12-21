/* Údolí stability – spuštění */
'use strict';
const STEP=1.7,HOLD=3;
const KEYS=['yaw','elev','hs','pf','fit','zoom','tx','ty','tz'];
let last=performance.now();
function frame(now){
  const dt=Math.max(0,Math.min(0.05,(now-last)/1000));last=now;
  if(state.mode==='uvod'){IN.frame(dt);requestAnimationFrame(frame);return;}
  if(state.mode==='stavebnice'){NW.frame(dt);requestAnimationFrame(frame);return;}
  if(state.mode==='prehled'){OV.frame(dt);if(typeof NW!=='undefined')NW.frame(dt);requestAnimationFrame(frame);return;}
  if(state.mode==='vyuziti'||state.mode==='skaut'){EX.frame(dt);requestAnimationFrame(frame);return;}
  if(state.mode==='3d'&&state.auto&&!drag){goal.yaw+=0.18*dt;view3.yaw=goal.yaw;}
  const e=Math.min(1,dt*5);let camMoved=false;
  for(const k of KEYS){const d=goal[k]-cam[k];if(Math.abs(d)>1e-4){cam[k]+=Math.abs(d)<2e-3?d:d*e;camMoved=true;}}
  if(camMoved)state.bgDirty=true;
  stage.classList.toggle('zoomed',cam.zoom>1.05);
  const ch=state.chain;
  if(ch&&ch.n&&!state.paused){
    if(state.s<ch.n){state.s=Math.min(ch.n,state.s+dt/STEP);state.dirty=true;}
    else{state.hold+=dt;if(state.hold>HOLD){state.hold=0;state.s=0;state.dirty=true;}}
    updateInfo();
  }
  if(state.bgDirty){renderBg();state.bgDirty=false;state.dirty=true;}
  if(state.dirty){
    const ctx=v.ctx;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.globalAlpha=1;ctx.drawImage(bg,0,0);
    ctx.setTransform(v.k,0,0,v.k,0,0);
    drawOverlay(ctx);
    state.dirty=false;
  }
  requestAnimationFrame(frame);
}
const h0=location.hash.replace('#','');
setMode(h0==='2d'?'2d':'3d',true);
for(const k of KEYS)cam[k]=goal[k];
select(BYNAME['U-238']);
if(h0==='prehled'||h0==='vyuziti'||h0==='skaut'||h0==='uvod'||h0==='stavebnice'||!h0)setMode(h0||'uvod',true);
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)setPaused(true);
requestAnimationFrame(frame);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{state.bgDirty=true;});
