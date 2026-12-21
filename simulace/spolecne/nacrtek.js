/* Společné kreslicí pomůcky stylu „Náčrtek“.
   Scéna má pevné souřadnice 1040 × 660; plátno se přizpůsobí šířce stránky. */
const NK=(function(){
  const INK='#1d1d1f',PAPER='#fbfbfa',BLUE='#2c5fd6',RED='#e5483b',GREEN='#2f9e44',GRAY='#7d8493',YEL='#ffe36e',SOFT='#646b78',ORANGE='#e8890c';
  const FONT='"Patrick Hand","Comic Sans MS","Comic Neue",cursive';
  const TAU=Math.PI*2;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  let FS=1;

  /* plátno ve scéně: vrátí objekt s kontextem, měřítkem a funkcí begin() */
  function stage(stageEl,canvasEl){
    const o={ctx:canvasEl.getContext('2d'),k:1,fs:1,cv:canvasEl,el:stageEl};
    function fit(){const r=stageEl.getBoundingClientRect(),cw=Math.max(1,Math.round(r.width)),
      w=Math.round(cw*dpr),h=Math.round(cw*660/1040*dpr);
      if(canvasEl.width!==w||canvasEl.height!==h){canvasEl.width=w;canvasEl.height=h;}
      o.k=w/1040;o.fs=Math.min(1.5,Math.max(1,600/cw));o.dirty=true;}
    if('ResizeObserver' in window)new ResizeObserver(fit).observe(stageEl);else window.addEventListener('resize',fit);
    fit();
    o.begin=function(){const c=o.ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvasEl.width,canvasEl.height);
      c.setTransform(o.k,0,0,o.k,0,0);c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);FS=o.fs;return c;};
    /* souřadnice ukazatele ve scéně 1040 × 660 */
    o.point=function(e){const r=canvasEl.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*1040,y:(e.clientY-r.top)/r.height*660};};
    return o;
  }
  /* vlnitá čára */
  function wl(c,x1,y1,x2,y2,seed,amp){
    const L=Math.hypot(x2-x1,y2-y1);if(L<1)return;const n=Math.max(2,Math.ceil(L/7)),nx=-(y2-y1)/L,ny=(x2-x1)/L,p1=seed*1.7,p2=seed*2.9;
    c.beginPath();for(let i=0;i<=n;i++){const s=L*i/n,o=(amp==null?1.2:amp)*(Math.sin(s/37+p1)+0.6*Math.sin(s/13+p2));
      const x=x1+(x2-x1)*i/n+nx*o,y=y1+(y2-y1)*i/n+ny*o;i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  }
  /* nepravidelná kružnice (jen cesta) */
  function circ(c,x,y,r,wob,seed){
    const p=seed*1.3;c.beginPath();
    for(let i=0;i<=28;i++){const a=i/28*TAU,rr=r+wob*Math.sin(a*2+p)+wob*0.5*Math.sin(a*3+p*1.7);const X=x+Math.cos(a)*rr,Y=y+Math.sin(a)*rr;i?c.lineTo(X,Y):c.moveTo(X,Y);}
    c.closePath();
  }
  function ring(c,x,y,r,fill,seed,lw,col){circ(c,x,y,r,Math.min(1.4,r*0.04),seed||1);if(fill){c.fillStyle=fill;c.fill();}c.strokeStyle=col||INK;c.lineWidth=lw||2.2;c.stroke();}
  /* otevřená šipka (chevron) */
  function chev(c,x,y,a,len,sp){
    c.beginPath();c.moveTo(x-Math.cos(a-sp)*len,y-Math.sin(a-sp)*len);c.lineTo(x,y);c.lineTo(x-Math.cos(a+sp)*len,y-Math.sin(a+sp)*len);c.stroke();
  }
  function arrow(c,x0,y0,x1,y1,col,w,bend){
    const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,b=bend||0,cx=mx-dy/L*b,cy=my+dx/L*b;
    c.strokeStyle=col||INK;c.lineWidth=w||2.2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(cx,cy,x1,y1);c.stroke();chev(c,x1,y1,Math.atan2(y1-cy,x1-cx),11,0.5);
  }
  /* text s bílým lemem */
  function txt(c,t,x,y,size,col,align){
    c.font=Math.round((size||20)*FS)+'px '+FONT;c.textAlign=align||'center';c.textBaseline='middle';c.lineJoin='round';
    c.strokeStyle=PAPER;c.lineWidth=6;c.strokeText(t,x,y);c.fillStyle=col||INK;c.fillText(t,x,y);
  }
  function wrect(c,x0,y0,x1,y1,fill,seed,lw){if(fill){c.fillStyle=fill;c.fillRect(x0,y0,x1-x0,y1-y0);}
    c.strokeStyle=INK;c.lineWidth=lw||2.2;wl(c,x0,y0,x1,y0,seed,0.8);wl(c,x1,y0,x1,y1,seed+1,0.8);wl(c,x1,y1,x0,y1,seed+2,0.8);wl(c,x0,y1,x0,y0,seed+3,0.8);}
  /* české číslo s desetinnou čárkou */
  const cz=(x,d)=>x.toFixed(d).replace('.',',').replace('-','−');
  return{INK,PAPER,BLUE,RED,GREEN,GRAY,YEL,SOFT,ORANGE,FONT,TAU,stage,wl,circ,ring,chev,arrow,txt,wrect,cz};
})();
