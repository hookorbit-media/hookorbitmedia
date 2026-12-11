(() => {
  document.querySelectorAll('[data-report]').forEach(button => {
    button.addEventListener('click', () => {
      lbOpen([{src:button.querySelector('img').getAttribute('src'),cap:button.dataset.caption}],0);
    });
  });
  const walk=document.querySelector('.journey');
  if(!walk) return;
  const tabs=[...walk.querySelectorAll('[role="tab"]')];
  const panels=[...walk.querySelectorAll('[role="tabpanel"]')];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let active=0, animation;
  function choose(next,focus){
    if(focus) tabs[next].focus({preventScroll:true});
    if(next===active) return;
    const direction=next>active ? 1 : -1;
    active=next;
    animation?.cancel();
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',String(i===next));
      tab.tabIndex=i===next?0:-1;
      panels[i].hidden=i!==next;
    });
    if(!reduced.matches && !document.documentElement.classList.contains('orbit-paused')){
      const phone=panels[next].querySelector('.phone');
      animation=phone.animate([
        {transform:'translateX('+direction*20+'px) rotateY('+direction*41+'deg) rotateX(7deg)',opacity:.65},
        {transform:getComputedStyle(phone).transform,opacity:1}
      ],{duration:420,easing:'cubic-bezier(.17,.69,.26,1)'});
    }
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>choose(i,false));
    tab.addEventListener('keydown',e=>{
      const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if(next===undefined) return;
      e.preventDefault(); choose(next,true);
    });
  });
  walk.querySelectorAll('[data-advance]').forEach(button=>button.addEventListener('click',()=>choose(Number(button.dataset.advance),true)));
  reduced.addEventListener('change',()=>{if(reduced.matches) animation?.cancel();});
})();
