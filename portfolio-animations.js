
(() => {
  const panel=document.querySelector('.komarov-motion');
  if(!panel || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(!('IntersectionObserver' in window)) return;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting) panel.classList.add('is-playing');
      else panel.classList.remove('is-playing');
    }
  },{threshold:.45});
  observer.observe(panel);
})();

(() => {
  const panel=document.querySelector('.belyarova-motion');
  const video=panel?.querySelector('video');
  if(!video) return;
  video.defaultMuted=true; video.muted=true; video.loop=true;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  const sync=()=>{
    if(visible && !motion.matches) video.play().catch(()=>{});
    else video.pause();
    if(motion.matches) panel.classList.remove('has-video');
  };
  video.addEventListener('playing',()=>{if(!motion.matches)panel.classList.add('has-video')});
  video.addEventListener('error',()=>panel.classList.remove('has-video'));
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;sync();
    },{threshold:.25}).observe(panel);
  } else {visible=true;sync();}
  if(motion.addEventListener)motion.addEventListener('change',sync);
})();

(() => {
  const panel=document.querySelector('.kalinka-motion');
  const label=panel?.querySelector('.kalinka-counter');
  if(!label) return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const fmt=new Intl.NumberFormat('ru-RU');
  const cycle=6500, rise=1650;
  let visible=false,raf=0,start=null;
  function reset(){
    cancelAnimationFrame(raf);raf=0;start=null;
    label.textContent='+1 500';label.style.opacity='1';
  }
  function tick(now){
    if(!visible||motion.matches){reset();return;}
    if(start===null)start=now;
    const t=(now-start)%cycle;
    const p=Math.min(t/rise,1), value=Math.round(1500*(1-Math.pow(1-p,3)));
    label.textContent=value===0?'0':'+'+fmt.format(value);
    label.style.opacity=t>6100?String(Math.max(0,1-(t-6100)/400)):'1';
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    panel.classList.toggle('is-playing',visible&&!motion.matches);
    if(!visible||motion.matches){reset();return;}
    if(!raf)raf=requestAnimationFrame(tick);
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.35}).observe(panel);
  }else{visible=true;sync();}
  if(motion.addEventListener)motion.addEventListener('change',sync);
})();
