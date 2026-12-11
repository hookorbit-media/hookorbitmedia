(() => {
  const hero = document.querySelector('.hero');
  const view = hero.querySelector('.globe-view');
  const canvas = view.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  document.documentElement.classList.add('has-globe');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const tau = 2 * Math.PI;
  let width, height, radius, frame, lastTime;
  let visible = false, phase = 1.2, aim = 0, lean = 0;
  const moving = () => !reduced.matches && !document.hidden &&
    !document.documentElement.classList.contains('orbit-paused');

  // Sample in 3D once. Hide the rear hemisphere as the globe rotates.
  const dots = [];
  for (let row = 1; row < 38; row++) {
    const lat = Math.PI * row / 38;
    const band = Math.sin(lat);
    const count = Math.round(90 * band);
    for (let n = 0; n < count; n++) {
      const lon = tau * (n + (row % 2) / 2) / count;
      const wave = Math.sin(3 * lon + 1.8 * Math.cos(4 * lat)) + .65 * Math.cos(7 * lat - lon);
      if (wave > -.5) dots.push([band*Math.cos(lon), Math.cos(lat), band*Math.sin(lon)]);
    }
  }

  function ringPoint(angle, distance, tilt) {
    const x = distance * Math.cos(angle);
    const y = distance * Math.sin(angle) * tilt;
    return [x*.94+y*.342, -x*.342+y*.94];
  }
  function ring(front, distance, tilt, alpha) {
    ctx.beginPath();
    const start = front ? 0 : Math.PI;
    for (let i = 0; i <= 80; i++) {
      const p = ringPoint(start + i*Math.PI/80, distance, tilt);
      if (!i) ctx.moveTo(...p); else ctx.lineTo(...p);
    }
    ctx.strokeStyle = 'rgba(133,202,255,' + alpha + ')';
    ctx.lineWidth = front ? 1.1 : .75;
    ctx.stroke();
  }
  function satellite(angle, distance, tilt, size) {
    const [x,y] = ringPoint(angle,distance,tilt);
    const glow = ctx.createRadialGradient(x,y,0,x,y,size*4);
    glow.addColorStop(0,'#d9f5ff'); glow.addColorStop(.19,'#9fd8ff');
    glow.addColorStop(.32,'#589df477'); glow.addColorStop(1,'#448bff00');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x,y,size*4,0,tau); ctx.fill();
  }
  function paint() {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    ctx.save(); ctx.translate(width*.51,height*.5);
    const r = radius;
    const tilt = .265 + lean*.035;
    const lanes = [[r*1.82,tilt,phase*1.8,2.4],[r*1.96,tilt+.03,2.7-phase*1.25,1.7]];
    const atmosphere = ctx.createRadialGradient(0,0,r*.64,0,0,r*1.3);
    atmosphere.addColorStop(0,'#3076d080'); atmosphere.addColorStop(.55,'#2563eb45'); atmosphere.addColorStop(1,'#2563eb00');
    ctx.fillStyle=atmosphere; ctx.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);
    for(const [d,t,a,size] of lanes) {
      ring(false,d,t,.35);
      if(Math.sin(a)<0) satellite(a,d,t,size);
    }
    const surface = ctx.createRadialGradient(-r*.43,-r*.55,0,0,0,r*1.13);
    surface.addColorStop(0,'#9edcff'); surface.addColorStop(.15,'#549fd8');
    surface.addColorStop(.38,'#2b649c'); surface.addColorStop(.66,'#11345e');
    surface.addColorStop(.9,'#061429'); surface.addColorStop(1,'#07172d');
    ctx.fillStyle=surface; ctx.beginPath(); ctx.arc(0,0,r,0,tau); ctx.fill();
    const cos=Math.cos(phase+lean*.13), sin=Math.sin(phase+lean*.13);
    ctx.save(); ctx.rotate(-.31);
    ctx.fillStyle='#c0e7ff';
    for(const [x,y,z] of dots) {
      const depth=z*cos+x*sin;
      if(depth<=0) continue;
      ctx.globalAlpha=.13+depth*.62;
      const size=(.0054+.009*depth)*r;
      ctx.fillRect((x*cos-z*sin)*r,-y*r,size,size);
    }
    ctx.restore();
    const rim=ctx.createLinearGradient(-r,-r,r,r);
    rim.addColorStop(0,'#cdeeff'); rim.addColorStop(.45,'#6ec1ff99'); rim.addColorStop(1,'#25497450');
    ctx.strokeStyle=rim; ctx.lineWidth=1.15; ctx.beginPath(); ctx.arc(0,0,r,0,tau); ctx.stroke();
    for(const [d,t,a,size] of lanes) {
      ring(true,d,t,.75);
      if(Math.sin(a)>=0) satellite(a,d,t,size);
    }
    ctx.restore();
  }
  function tick(time) {
    if(lastTime===undefined) lastTime=time;
    const elapsed=time-lastTime;
    if(elapsed>=1000/30){
      phase+=Math.min(elapsed,80)*.00024;
      lean+=(aim-lean)*.12;
      lastTime=time; paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame); lastTime=undefined;
    if(visible && moving()) frame=requestAnimationFrame(tick);
  }
  function resize() {
    width=view.clientWidth; height=view.clientHeight;
    const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*ratio); canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    radius=Math.min(height*.425,width*.246); paint();
  }
  new ResizeObserver(resize).observe(view);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();}).observe(view);
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  reduced.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',schedule);
  hero.addEventListener('pointermove',e=>{
    if(pointer.matches && moving()) aim=e.clientX/innerWidth*2-1;
  });
  hero.addEventListener('pointerleave',()=>{aim=0;});
  for(const card of hero.querySelectorAll('.studio-sample')){
    card.addEventListener('pointermove',e=>{
      if(!pointer.matches || !moving() || e.pointerType==='touch') return;
      const rect=card.getBoundingClientRect();
      card.style.setProperty('--tilt-x',((.5-(e.clientY-rect.top)/rect.height)*7)+'deg');
      card.style.setProperty('--tilt-y',(((e.clientX-rect.left)/rect.width-.5)*10)+'deg');
    });
    const reset=()=>{card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y');};
    card.addEventListener('pointerleave',reset);
    card.addEventListener('blur',reset);
  }
  resize();
})();
