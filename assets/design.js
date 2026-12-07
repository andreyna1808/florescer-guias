document.querySelectorAll('.samples img').forEach(img=>{const b=document.createElement('button');b.className='sample-button';b.type='button';b.setAttribute('aria-label',document.body.dataset.enlarge+' — '+img.alt);img.replaceWith(b);b.append(img);const cap=document.createElement('span');cap.textContent=document.body.dataset.enlarge;b.append(cap);b.addEventListener('click',()=>{const d=document.getElementById('sample-dialog');const big=d.querySelector('img');big.src=img.src;big.alt=img.alt;d.showModal()})});const d=document.getElementById('sample-dialog');if(d){d.querySelector('button').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}const s=document.getElementById('catalog-search');if(s){const cards=[...document.querySelectorAll('.catgrid>a')];const n=v=>v.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();const update=()=>{const q=n(s.value.trim());let count=0;cards.forEach(c=>{c.hidden=!n(c.textContent).includes(q);if(!c.hidden)count++});document.getElementById('catalog-count').textContent=count+' / '+cards.length;document.getElementById('catalog-empty').hidden=count>0};s.addEventListener('input',update);document.getElementById('clear-search')?.addEventListener('click',()=>{s.value='';update();s.focus()});update()}const sticky=document.querySelector('.sticky');const offer=document.getElementById('oferta');if(sticky&&offer&&'IntersectionObserver'in window){new IntersectionObserver(entries=>{sticky.hidden=entries[0].isIntersecting},{threshold:0}).observe(offer)}
if(d){d.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();d.close()}})}
/* Sample gallery: 2026-12-07. Public samples only; no paid PDF exposed. */
(()=>{
 const dialog=document.getElementById('sample-dialog');
 const samples=[...document.querySelectorAll('.samples img')];
 if(!dialog||samples.length<2||dialog.querySelector('.sample-gallery-controls'))return;
 const locale=(document.documentElement.lang||'pt').slice(0,2);
 const labels=({pt:['Anterior','Próxima','Amostra'],en:['Previous','Next','Sample'],es:['Anterior','Siguiente','Muestra'],fr:['Précédent','Suivant','Extrait'],it:['Precedente','Successiva','Anteprima']})[locale]||['Previous','Next','Sample'];
 const toolbar=document.createElement('div');toolbar.className='sample-gallery-controls';
 toolbar.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;position:sticky;bottom:0;background:var(--card);padding:12px 0 0;z-index:1';
 const prev=document.createElement('button'),next=document.createElement('button'),count=document.createElement('span');
 prev.type=next.type='button';prev.textContent='← '+labels[0];next.textContent=labels[1]+' →';
 for(const b of [prev,next])b.style.cssText='position:static;min-width:0;min-height:44px;padding:8px 12px;font-size:14px;flex-shrink:0';
 count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');count.id='sample-gallery-count';count.style.cssText='font-size:14px;white-space:nowrap';
 toolbar.append(prev,count,next);dialog.append(toolbar);
 const big=dialog.querySelector('img');big.style.maxHeight='65dvh';
 let index=0;
 const show=i=>{index=Math.max(0,Math.min(samples.length-1,i));big.src=samples[index].src;big.alt=samples[index].alt;count.textContent=`${index+1} / ${samples.length}`;count.setAttribute('aria-label',`${labels[2]} ${index+1} / ${samples.length}`);prev.disabled=index===0;next.disabled=index===samples.length-1;prev.style.opacity=prev.disabled?'.45':'1';next.style.opacity=next.disabled?'.45':'1';};
 samples.forEach((img,i)=>img.closest('.sample-button')?.addEventListener('click',()=>show(i)));
 prev.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));
 dialog.addEventListener('keydown',event=>{if(!dialog.open)return;if(event.key==='ArrowLeft'){event.preventDefault();show(index-1);}else if(event.key==='ArrowRight'){event.preventDefault();show(index+1);}else if(event.key==='Home'){event.preventDefault();show(0);}else if(event.key==='End'){event.preventDefault();show(samples.length-1);}});
 show(0);
})();
