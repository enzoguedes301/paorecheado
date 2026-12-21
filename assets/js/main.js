/* Data da barra de urgÃªncia */
(function(){const t=new Date(),d=String(t.getDate()).padStart(2,'0'),m=String(t.getMonth()+1).padStart(2,'0');document.getElementById('urgencia-txt').textContent='🔥 Oferta especial disponível somente hoje '+d+'/'+m+'/'+t.getFullYear();})();
window.addEventListener('scroll',()=>{const el=document.getElementById('progressBar');if(!el)return;const t=document.body.scrollHeight-window.innerHeight;el.style.width=Math.min((window.scrollY/t)*100,100)+'%';},{passive:true});
(function(){const track=document.getElementById('carouselTrack');if(!track||track.dataset.cloned)return;const items=Array.from(track.children);items.forEach(i=>track.appendChild(i.cloneNode(true)));track.dataset.cloned='true';function upd(){const f=track.children[items.length];if(f)track.style.setProperty('--scroll-distance',f.offsetLeft+'px');}upd();track.style.animationPlayState='running';setTimeout(upd,300);setTimeout(upd,1000);window.addEventListener('resize',upd,{passive:true});})();
(function(){const track=document.getElementById('depoCarouselTrack');if(!track||track.dataset.cloned)return;const items=Array.from(track.children);items.forEach(i=>track.appendChild(i.cloneNode(true)));track.dataset.cloned='true';function upd(){const f=track.children[items.length];if(f)track.style.setProperty('--depo-scroll-distance',f.offsetLeft+'px');}upd();track.style.animationPlayState='running';setTimeout(upd,300);setTimeout(upd,1000);window.addEventListener('resize',upd,{passive:true});})();
document.querySelectorAll('.faq-question').forEach(btn=>{btn.addEventListener('click',function(){const item=this.closest('.faq-item');const open=item.classList.contains('open');document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));if(!open)item.classList.add('open');});});
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const id=a.getAttribute('href').slice(1);const t=document.getElementById(id);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});});
(function(){
  const v=document.getElementById('calcVendas'),p=document.getElementById('calcPreco');
  if(!v||!p)return;
  const CUSTO=8.5;
  const vv=document.getElementById('calcVendasVal'),pv=document.getElementById('calcPrecoVal');
  const luc=document.getElementById('calcLucro'),fr=document.getElementById('calcFrase');
  const pac=document.getElementById('calcPacotes'),fat=document.getElementById('calcFat'),cus=document.getElementById('calcCusto'),det=document.getElementById('calcFatDet');
  const brl=n=>'R$ '+Math.round(n).toLocaleString('pt-BR');
  const frases={1:'É uma venda por dia. Uma só.',2:'São 2 vendas por dia. Dá pra fazer só no grupo da família.',3:'São 3 vendas por dia. Você tem mais de 3 vizinhas.',4:'São 4 vendas por dia. Cabe até em quem trabalha fora.',5:'São 5 vendas por dia. Uma manhã de WhatsApp resolve.',6:'São 6 vendas por dia. Menos de um pacote por hora acordada.',7:'São 7 vendas por dia. Dá com a mesma fornada da semana.'};
  function upd(){
    const q=parseInt(v.value,10), pre=parseInt(p.value,10), mes=q*30;
    const fatMes=mes*pre, custoMes=mes*CUSTO;
    vv.textContent=q; pv.textContent='R$ '+pre;
    pac.textContent=mes;
    fat.textContent=brl(fatMes);
    det.textContent=mes+' pacotes × R$ '+pre;
    cus.textContent='− '+brl(custoMes);
    luc.textContent=brl(fatMes-custoMes);
    fr.textContent=frases[q]||('São '+q+' vendas por dia. '+mes+' pacotes no mês.');
  }
  v.addEventListener('input',upd); p.addEventListener('input',upd); upd();
})();
(function(){
  const lists=document.querySelectorAll('.checklist, .demo-check');
  if(!('IntersectionObserver' in window)){lists.forEach(l=>l.classList.add('animated'));return;}
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('animated');io.unobserve(e.target);}});},{threshold:.25});
  lists.forEach(l=>io.observe(l));
})();
