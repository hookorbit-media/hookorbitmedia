// These destinations refer to existing service cards on the Services page.
const studyServices = {
  'skin-weekly':['cro','Conversion rate optimisation'],
  kids:['paid-media','Paid media'],
  lead:['lead-generation','Lead generation'],
  home:['creative-execution','Creative execution'],
  jewel:['paid-media','Paid media'],
  'premium-home':['paid-media','Paid media'],
  acquisition:['paid-media','Paid media'],
  millet:['retention','Retention and loyalty'],
  nutri:['paid-media','Paid media'],
  hygiene:['creative-execution','Creative execution']
};
function addStudyLinks(panel,id){
  const destination=studyServices[id];
  const band=panel.querySelector('.band:last-of-type');
  const links=document.createElement('div');
  links.className='study-actions';
  band.append(links);
  links.append(band.querySelector('a[data-i]'));
  if(destination){
    const service=document.createElement('a');
    service.href='services.html#'+destination[0];
    service.textContent=destination[1]+' service →';
    links.append(service);
  }
  const approach=document.createElement('a');
  approach.href='approach.html'; approach.textContent='Our approach →';links.append(approach);
}
if(document.getElementById('case-studies')){
  // The weekly skincare study is related by category. Its KPIs cover a different reporting scope.
  const matches={skin:'skin-weekly',kids:'kids',home:'home',jewel:'jewel',lead:'lead'};
  for(const article of document.querySelectorAll('article[data-brand]')){
    const key=matches[article.dataset.brand];
    if(!key) continue;
    const link=document.createElement('a');
    link.className='flow-link study-link';
    link.href='#study-'+key;
    link.textContent=key==='skin-weekly'?'Related case study: weekly skincare ad testing →':'Read the case study →';
    const heading=article.querySelector('h3');
    heading.after(link);
  }
  function openLinkedStudy(){
    const id=location.hash.slice('#study-'.length);
    if(!location.hash.startsWith('#study-') || !Object.hasOwn(studyServices,id)) return;
    csOpen(id);
    const heading=document.querySelector('#cs .cs-t');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    requestAnimationFrame(()=>document.getElementById('cs').scrollIntoView({block:'start',behavior:'instant'}));
  }
  // Allow reopening a bookmarked study even if the user selected a different folder.
  document.addEventListener('click',event=>{
    const link=event.target.closest('.study-link');
    if(link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
       link.hash===location.hash){event.preventDefault();openLinkedStudy();}
  });
  addEventListener('hashchange',openLinkedStudy);
  if(document.readyState==='complete')openLinkedStudy();else addEventListener('load',openLinkedStudy);
}
if(document.getElementById('faq')){
  function openQuestion(){
    if(location.hash!=='#audit-call') return;
    const question=document.getElementById('audit-call');
    question.open=true;
    question.querySelector('summary').focus({preventScroll:true});
  }
  openQuestion();addEventListener('hashchange',openQuestion);
}
if(document.getElementById('contact')){
  const intent=new URLSearchParams(location.search).get('intent');
  const enquiries={
    audit:{
      title:'Request a free account audit',
      lead:'Share your store link and the campaign or conversion issue you’d like us to review.',
      button:'Request my audit on WhatsApp',
      subject:'Free account audit request',
      message:'Hi HookOrbit Media! I’d like a free account audit. My store link is: '
    },
    strategy:{
      title:'Request a strategy call',
      lead:'Share your brand, your growth goal and what you’d like to discuss with our team.',
      button:'Request my strategy call on WhatsApp',
      subject:'Strategy call request',
      message:'Hi HookOrbit Media! I’d like to arrange a strategy call. My brand and growth goal are: '
    }
  };
  if(Object.hasOwn(enquiries,intent)){
    const enquiry=enquiries[intent];
    document.querySelector('.page-heading h1').textContent=enquiry.title;
    document.querySelector('.page-heading p').textContent=enquiry.lead;
    const whatsapp=document.querySelector('.channel .btn');
    whatsapp.replaceChildren(whatsapp.querySelector('svg'),document.createTextNode(enquiry.button));
    whatsapp.setAttribute('aria-label',enquiry.button);
    whatsapp.href='https://wa.me/'+WA+'?text='+encodeURIComponent(enquiry.message);
    const floating=document.getElementById('wa');
    floating.href=whatsapp.href;floating.setAttribute('aria-label',enquiry.button);
    document.querySelector('.channel a[href^="mailto:"]').href='mailto:'+EMAIL+'?subject='+encodeURIComponent(enquiry.subject)+'&body='+encodeURIComponent(enquiry.message.replace('!',',')+'\n');
  }
}
