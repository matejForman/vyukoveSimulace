/* přepínač jazyka */
'use strict';
document.querySelectorAll('.lang a').forEach(a=>{if(a.dataset.l===document.documentElement.lang)a.setAttribute('aria-current','true');
  a.addEventListener('click',e=>{if(a.hasAttribute('aria-current')){e.preventDefault();return;}e.preventDefault();location.href=a.getAttribute('href')+location.hash;});});
