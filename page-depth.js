(() => {
  const portrait=document.querySelector('.intro-portrait');
  if(portrait){
    const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const reset=()=>portrait.style.removeProperty('--portrait-x');
    portrait.addEventListener('pointermove',e=>{
      if(!enabled.matches || document.documentElement.classList.contains('orbit-paused')) return;
      const rect=portrait.getBoundingClientRect();
      portrait.style.setProperty('--portrait-x',((e.clientX-rect.left)/rect.width-.5)*6+'px');
    });
    portrait.addEventListener('pointerleave',reset);
    enabled.addEventListener('change',reset);
  }
  const cards=document.querySelectorAll('.diagnosis');
  if(!cards.length) return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add('depth-seen');observer.unobserve(entry.target);
    }
  },{threshold:.25});
  cards.forEach(card=>observer.observe(card));
})();
