(() => {
  const deck = document.querySelector('#studio-deck');
  const stage = deck.querySelector('.deck-stage');
  const cards = [...stage.querySelectorAll('.deck-card')];
  const choices = [...deck.querySelectorAll('[data-select]')];
  let active = 0;
  function select(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const offset = (i - active + cards.length) % cards.length;
      card.dataset.position = ['front','right','left'][offset];
      card.tabIndex = offset === 0 ? 0 : -1;
      card.setAttribute('aria-label', (offset === 0 ? 'Open ' : 'Select ') + card.dataset.workTitle);
      if(offset === 0) card.setAttribute('aria-haspopup','dialog');
      else card.removeAttribute('aria-haspopup');
      choices[i].setAttribute('aria-pressed', String(i === active));
    });
  }
  choices.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      select(i + (event.key === 'ArrowRight' ? 1 : -1));
      choices[active].focus();
    });
  });
  let start, swiped = false;
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    swiped = false;
    start = {id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  stage.addEventListener('pointercancel', () => { start = undefined; });
  stage.addEventListener('pointerup', event => {
    if(!start || start.id!==event.pointerId) return;
    const dx=event.clientX-start.x, dy=event.clientY-start.y;
    start=undefined;
    if(Math.abs(dx)<32 || Math.abs(dx)<Math.abs(dy)*1.4) return;
    swiped=true;
    select(active + (dx<0 ? 1 : -1));
  });
  stage.addEventListener('click', event => {
    const card=event.target.closest('.deck-card');
    if(swiped && event.detail!==0) {
      event.stopPropagation(); swiped=false;
    } else if(card && Number(card.dataset.index)!==active) {
      event.stopPropagation(); select(Number(card.dataset.index));
    }
    // A click on the front card bubbles to the existing portfolio viewer.
  });
  select(0);
})();
