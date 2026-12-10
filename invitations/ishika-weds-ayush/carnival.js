(() => {
 const section=document.getElementById('carnival'),art=section.querySelector('.carnival-art');
 const trees=new Set([2,3,4,5,7,8,24,25]),flowers=new Set([9,10,11,12,15,16,31,32]);
 const hangers=[19,20,23,22,21],hearts=new Set([17,18]);
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}},{threshold:0,rootMargin:'0px 0px -5% 0px'});
 fetch('assets/optimized/carnival-v2/manifest.json').then(r=>{if(!r.ok)throw Error('Carnival assets unavailable');return r.json()}).then(async layers=>{
 for(const layer of layers){
  if(layer.id>=27&&layer.id<=30)continue;
  const el=document.createElement('div');el.className='carnival-layer';el.dataset.layer=layer.id;
  let [x,y,r,b]=layer.box;
  Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`,zIndex:String(layer.id)});
  const enter=document.createElement('div'),motion=document.createElement('div');enter.className='carnival-enter';motion.className='carnival-motion';enter.append(motion);el.append(enter);
  let kind='fixed',delay=0;
  if([6,13,14,26].includes(layer.id))el.classList.add('carnival-scenery');
  if(trees.has(layer.id)){kind='grow';el.classList.add('carnival-tree')}
  if(flowers.has(layer.id)){kind='grow';el.classList.add('carnival-flower');delay=(layer.id%2)*.15}
  if(hangers.includes(layer.id)){kind='drop';delay=hangers.indexOf(layer.id)*.5;el.classList.add('carnival-hanger')}
  if(hearts.has(layer.id)){kind='fade';el.classList.add('carnival-heart')}
  if(layer.id>=27&&layer.id<=30){kind='fade';delay=(layer.id-27)*.15}
  if(layer.id===33)kind='fade';
  const img=new Image();img.src=`assets/optimized/carnival-v2/${layer.file}`;img.alt='';img.decoding='async';img.style.opacity=layer.opacity;motion.append(img);
  el.dataset.enter=kind;el.style.setProperty('--delay',`${delay}s`);el.style.setProperty('--sway-time',`${6+layer.id%4}s`);art.append(el);
  if(kind==='fixed')el.classList.add('arrived');else observer.observe(el);
 }
 await Promise.all([...art.querySelectorAll('img')].map(im=>im.decode()));section.dataset.ready='true';if(section.classList.contains('in-view'))section.querySelectorAll('.carnival-hanger').forEach(e=>e.classList.add('arrived'));
 }).catch(e=>{console.error(e);section.querySelector('.sr-only').classList.remove('sr-only')});
 new IntersectionObserver(entries=>{for(const e of entries){section.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting)section.querySelectorAll('.carnival-hanger').forEach(h=>h.classList.add('arrived'));}},{threshold:.03}).observe(section);

})();



