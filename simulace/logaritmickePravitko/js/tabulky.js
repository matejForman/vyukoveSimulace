/* 5 Tabulky: čtyřmístné tabulky mantis a násobení pomocí nich */
'use strict';
const mant=n=>Math.round(lg(n/100)*10000); /* n = 100..999 */
(function(){let h='<thead><tr><th>N</th>';for(let c=0;c<10;c++)h+=`<th>+${c}</th>`;h+='</tr></thead><tbody>';
 for(let r=10;r<100;r++){h+=`<tr data-r="${r}"><th>${r}<i>·10</i></th>`;for(let c=0;c<10;c++)h+=`<td data-n="${r*10+c}">${String(mant(r*10+c)).padStart(4,'0')}</td>`;h+='</tr>'}$('tab').innerHTML=h+'</tbody>'})();
$('tWrap').style.maxHeight='340px';$('tWrap').style.overflow='auto';
function split(v){let ch=Math.floor(lg(v)),n=Math.round(v/10**(ch-2));if(n>=1000){n=100;ch++}return{ch,n,m:mant(n)/10000}}
function mark(n){document.querySelectorAll('#tab .hl,#tab .hit').forEach(e=>e.classList.remove('hl','hit'));if(!n)return;
 const c=document.querySelector(`td[data-n="${n}"]`);if(!c)return;c.parentNode.querySelectorAll('td,th').forEach(e=>e.classList.add('hl'));c.classList.remove('hl');c.classList.add('hit');
 const w=$('tWrap');w.scrollTop=c.offsetTop-w.clientHeight/2;w.scrollLeft=c.offsetLeft-w.clientWidth/2}
let tStep=0;
function tables(step){tStep=step;const a=+$('tx').value,b=+$('ty').value;if(!(a>=1&&b>=1)){$('tCap').textContent=TX.tbl.err;return}
 const A=split(a),B=split(b),la=A.ch+A.m,lb=B.ch+B.m,s=+(la+lb).toFixed(4),ch=Math.floor(s),m=s-ch;
 let best=100;for(let n=100;n<1000;n++)if(Math.abs(mant(n)/10000-m)<Math.abs(mant(best)/10000-m))best=n;
 let res=best*10**(ch-2);if(1-m<Math.abs(mant(best)/10000-m))res=10**(ch+1),best=100;
 mark(step===2?B.n:step>=3?best:A.n);
 const caps=TX.tbl.caps(A,B,s,m,best,ch,a,b);
 $('tCap').textContent=caps[step];
 let f=`log x = <span class="a">${fx(la,4)}</span>`;if(step===0||step>=2)f+=`<br>log y = <span class="b">${fx(lb,4)}</span>`;if(step===0)f=`log x = <span class="a">${fx(la,4)}</span>`;
 if(step>=3)f+=`<br>${TX.tbl.sum}${fx(s,4)}`;if(step===4)f+=`<br>x · y ≈ <b class="r res">${nf(res)}</b>`;$('fTab').innerHTML=f}
$('tx').oninput=$('ty').oninput=()=>tables(0);
$('tAnim').onclick=()=>{tables(tStep>=4?1:tStep+1);$('tAnim').textContent=tStep>=4?TX.tbl.again:TX.tbl.next};
$('tab').onclick=e=>{const n=e.target.dataset.n;if(!n)return;$('tx').value=n;tStep=0;$('tAnim').textContent=TX.tbl.start;tables(0)};

