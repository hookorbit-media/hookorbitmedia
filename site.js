

/* ===== EDIT THESE ===== */

const AGENCY="HookOrbit Media";          // agency name, shown in the header, footer and tab title

const EMAIL="arp.digitalmarketer01@gmail.com";

const WA="919110802339"; // WhatsApp number with country code, digits only.

const LINKEDIN="";  // full LinkedIn URL. Link stays hidden until set.

/* ===================== */

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

$$('[data-agency]').forEach(e=>e.textContent=AGENCY);

/* counters + reveal */

function count(el){const n=+el.dataset.n,d=+el.dataset.d||0,p=el.dataset.p||'',s=el.dataset.s||'';if(rm)return;const t0=performance.now();

  (function f(t){const k=Math.min((t-t0)/1400,1),v=n*(1-Math.pow(1-k,3));el.textContent=p+v.toFixed(d)+s;if(k<1)requestAnimationFrame(f)})(t0)}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}),{threshold:.12});

$$('.rv,[data-n]').forEach(el=>io.observe(el));

/* menu */

const mb=$('#mb'),menu=$('#menu');

const setMenu=o=>{menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕ Close':'☰ Menu'};

mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));

const menuHeader = mb.closest('header');

document.addEventListener('pointerdown', event => {

  if (menu.classList.contains('open') && !menuHeader.contains(event.target)) setMenu(false);

});

menuHeader.addEventListener('focusout', event => {

  if (menu.classList.contains('open') && event.relatedTarget && !menuHeader.contains(event.relatedTarget)) setMenu(false);

});

matchMedia('(min-width:960px)').addEventListener('change', () => setMenu(false));

addEventListener('keydown', event => {

  if (event.key !== 'Escape') return;

  if (menu.classList.contains('open')) { setMenu(false); mb.focus(); }

  if ($('#lb')?.open) $('#lb').close();

});

/* reliable in-page navigation */

function go(id,push){const t=document.getElementById(id);if(!t)return;

  $$('.rv').forEach(e=>{if(t.contains(e)||e.contains(t)||(e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING))e.classList.add('in')});

  requestAnimationFrame(()=>{scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-55),behavior:rm?'auto':'smooth'});if(push)history.replaceState(null,'','#'+id)})}

document.addEventListener('click',e=>{if(document.body.classList.contains('interior'))return;const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(!id||!document.getElementById(id))return;e.preventDefault();setMenu(false);go(id,true)});

addEventListener('load',()=>{if(location.hash)go(location.hash.slice(1),false)});








const contact = $('#contact');
let seen = Boolean(contact);
if (contact) new IntersectionObserver(entries => { seen = entries[0].isIntersecting; tog(); }).observe(contact);

function tog(){$('#sb').classList.toggle('show',scrollY>500&&!seen)}addEventListener('scroll',tog,{passive:true});

if(WA){const u='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi HookOrbit Media! I would like to request a free audit or discuss a strategy call for my brand.');$('#wa').href=u;$('#wa').hidden=false}

if(LINKEDIN){['#li','#li2'].forEach(s=>{if ($(s)) { $(s).href=LINKEDIN; $(s).hidden=false; }})}

// Old home-page bookmarks continue to open their corresponding page.
const pageLinks = {services: 'services.html', about: 'about.html', approach: 'approach.html', faq: 'faq.html', contact: 'contact.html'};
const oldSection = location.hash.slice(1);
if (document.getElementById('home') && Object.hasOwn(pageLinks, oldSection)) location.replace(pageLinks[oldSection]);

const motionButton = document.querySelector('.motion-control');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let motionEnabled = true;
try { motionEnabled = localStorage.getItem('orbitMotion') !== 'off'; } catch {}
function syncMotion() {
  document.documentElement.classList.toggle('orbit-paused', !motionEnabled || document.hidden);
  motionButton.hidden = motionPreference.matches;
  motionButton.setAttribute('aria-pressed', String(motionEnabled));
  motionButton.title = motionEnabled ? 'Pause background motion' : 'Play background motion';
}
motionButton.addEventListener('click', () => {
  motionEnabled = !motionEnabled;
  try { localStorage.setItem('orbitMotion', motionEnabled ? 'on' : 'off'); } catch {}
  syncMotion();
});
motionPreference.addEventListener('change', syncMotion);
document.addEventListener('visibilitychange', syncMotion);
syncMotion();
