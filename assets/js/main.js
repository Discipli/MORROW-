document.addEventListener('DOMContentLoaded',()=>{
 // Each internal page begins at the top so the MORROW positioning statement is seen first.
 if(!window.location.hash){window.scrollTo(0,0);}
 const header=document.querySelector('.header');
 const onScroll=()=>header&&header.classList.toggle('compact',window.scrollY>28);
 onScroll();window.addEventListener('scroll',onScroll,{passive:true});

 const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.mobile-menu');
 if(toggle&&menu){
  const setMenuState=open=>{
   menu.classList.toggle('open',open);
   menu.setAttribute('aria-hidden',String(!open));
   menu.inert=!open;
   document.body.classList.toggle('menu-open',open);
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'CLOSE −':'MENU +';
  };
  setMenuState(false);
  const syncMenuTop=()=>{if(window.matchMedia('(max-width:860px)').matches){const edge=header?header.getBoundingClientRect().bottom:100;menu.style.setProperty('--mobile-menu-top',Math.max(0,Math.round(edge))+'px');}};
  toggle.addEventListener('click',()=>{
   syncMenuTop();
   setMenuState(!menu.classList.contains('open'));
  });
  window.addEventListener('resize',syncMenuTop,{passive:true});
  window.addEventListener('scroll',()=>{if(menu.classList.contains('open'))syncMenuTop();},{passive:true});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.classList.contains('open')){setMenuState(false);toggle.focus();}});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
   setMenuState(false);
  }));
 }

 document.querySelectorAll('.concern-trigger').forEach(btn=>btn.addEventListener('click',()=>{
  const item=btn.closest('.concern-item'),was=item.classList.contains('open');
  document.querySelectorAll('.concern-item').forEach(x=>{
   x.classList.remove('open');x.querySelector('.concern-trigger').setAttribute('aria-expanded','false');
   const plus=x.querySelector('.plus');if(plus)plus.textContent='+';
  });
  if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true');btn.querySelector('.plus').textContent='−';}
 }));

 document.querySelectorAll('.faq-q').forEach(btn=>btn.addEventListener('click',()=>{
  const item=btn.closest('.faq-item'),was=item.classList.contains('open');
  item.classList.toggle('open',!was);btn.setAttribute('aria-expanded',String(!was));
  const symbol=btn.querySelector('span:last-child');if(symbol)symbol.textContent=was?'+':'−';
 }));

 const form=document.querySelector('#consultation-form');
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const status=form.querySelector('.form-status');
  if(status)status.textContent='Thank you. This concept form is a front-end demonstration and does not transmit personal information.';
  form.reset();
 });

 // Reveal content gently as it enters view. Content remains visible if IO is unavailable.
 const revealTargets=document.querySelectorAll('.section-head,.concern-item,.treatment-card,.step,.feature-split,.provider-block,.pricing-inner,.faq-item,.page-hero-grid,.page-hero-image,.editorial-row,.detail-cell,.technology-feature,.form-layout,.final-inner');
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach((el,i)=>{el.classList.add('reveal');if(i%4===1)el.classList.add('reveal-delay-1');if(i%4===2)el.classList.add('reveal-delay-2');if(i%4===3)el.classList.add('reveal-delay-3');observer.observe(el);});
 }else revealTargets.forEach(el=>el.classList.add('is-visible'));

 // Add a short MORROW transition cue to internal page navigation.
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reducedMotion){
  const overlay=document.createElement('div');
  overlay.className='morrow-transition';
  overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<div class="morrow-transition-inner"><div class="morrow-transition-wordmark">MORROW</div><div class="morrow-transition-destination">AESTHETIC MEDICINE</div><div class="morrow-transition-track"><div class="morrow-transition-progress"></div></div></div>';
  document.body.appendChild(overlay);
  document.querySelectorAll('a[href]').forEach(link=>link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   if(link.target&&link.target!=='_self')return;
   if(link.hasAttribute('download'))return;
   const raw=link.getAttribute('href');if(!raw||raw.startsWith('#')||raw.startsWith('mailto:')||raw.startsWith('tel:')||raw.startsWith('javascript:'))return;
   let destination;try{destination=new URL(raw,window.location.href);}catch{return;}
   if(destination.origin!==window.location.origin)return;
   if(destination.pathname===window.location.pathname&&destination.search===window.location.search)return;
   const path=destination.pathname.split('/').filter(Boolean);
   const file=path[path.length-1]||'';
   let route=(/\.html$/i.test(file)||file.toLowerCase()==='index.html')?(path[path.length-2]||''):file;
   if(!route||/^MORROW-02-REFINEMENT(?:-V\d+)?$/i.test(route)||/^index(?:\.html)?$/i.test(route))route='HOME';
   const label=route.replace(/\.html$/i,'').replace(/[-_]/g,' ').toUpperCase();
   overlay.querySelector('.morrow-transition-destination').textContent=label==='HOME'?'RETURN HOME':label;
   event.preventDefault();overlay.classList.add('is-active');
   window.setTimeout(()=>window.location.assign(destination.href),590);
  }));
 }

 // Prioritize the first meaningful image and defer the rest for better page responsiveness.
 const images=[...document.images];
 images.forEach((img,index)=>{
  if(index===0){img.loading='eager';img.fetchPriority='high';}
  else img.loading='lazy';
  img.decoding='async';
 });
});
