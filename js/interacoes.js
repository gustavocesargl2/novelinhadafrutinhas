(() => {
const modal=document.getElementById('oferta-modal');
const basic=[...document.querySelectorAll('button')].find(b=>b.textContent.trim().toLowerCase()==='quero o básico');
const close=document.getElementById('fechar-oferta'); let overflow='';
function open(){overflow=document.body.style.overflow;modal.hidden=false;modal.style.display='flex';document.body.style.overflow='hidden';close.focus();}
function hide(){modal.hidden=true;modal.style.display='none';document.body.style.overflow=overflow;basic.focus();}
basic.addEventListener('click',open);close.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)hide()});
const timer=document.querySelector('[role=timer]'), digits=timer.querySelectorAll('span');const end=Date.now()+600000;
function tick(){const remaining=Math.max(0,Math.ceil((end-Date.now())/1000));const m=String(Math.floor(remaining/60)).padStart(2,'0'),s=String(remaining%60).padStart(2,'0');digits[0].textContent=m;digits[2].textContent=s;timer.setAttribute('aria-label',`${m} minutos e ${s} segundos restantes`);}
tick();setInterval(tick,250);
for(const a of document.querySelectorAll('a[href^="https://pay.lowify.com.br/"]')){const u=new URL(a.href);for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid']){const v=new URLSearchParams(location.search).get(k);if(v&&!u.searchParams.has(k))u.searchParams.set(k,v)}a.href=u.href;}
})();