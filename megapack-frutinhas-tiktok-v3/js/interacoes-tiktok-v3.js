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

// Mantém a atribuição mesmo se o script remoto demorar ou estiver bloqueado.
const entrada = new URLSearchParams(window.location.search);
const campos = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term',
                'utm_id','utm_source_platform','utm_creative_format','utm_marketing_tactic',
                'ttclid','fbclid'];
function aplicarParametros(link) {
  const destino = new URL(link.href);
  if (destino.origin !== 'https://pay.lowify.com.br') return;
  let mudou = false;
  for (const campo of campos) {
    const valor = entrada.get(campo);
    if (valor && !destino.searchParams.get(campo)) {
      destino.searchParams.set(campo, valor);
      mudou = true;
    }
  }
  if (mudou) link.href = destino.href;
}
for (const link of document.querySelectorAll('a[href^="https://pay.lowify.com.br/"]')) {
  aplicarParametros(link);
  link.addEventListener('click', () => aplicarParametros(link));
}
})();
