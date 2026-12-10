(() => {
 const section=document.getElementById('varmala'),art=section.querySelector('.varmala-art'),video=section.querySelector('video');
 const reduced=document.documentElement.classList.contains('reduce-motion');
 const trees=[11,12,13,3,5,6,14,7,8,9,10,29,30],decor=[21,22,24,25,27,28,31,32];
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrived');io.unobserve(e.target)}},{threshold:0,rootMargin:'0px 0px -4% 0px'});
 let inView=false;
 function syncVideo(){if(inView&&!document.hidden&&!reduced&&video.dataset.loaded)video.play().catch(()=>{});else video.pause()}
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;section.classList.toggle('in-view',inView);syncVideo()},{threshold:.03}).observe(section);
 document.addEventListener('visibilitychange',syncVideo);
 window.whenSectionNear(section).then(()=>fetch('assets/optimized/varmala/manifest.json')).then(r=>{if(!r.ok)throw Error('Varmala artwork unavailable');return r.json()}).then(async layers=>{
  const loads=[];
  for(const l of layers){
   if(l.id>=34&&l.id<=37)continue;
   const [x,y,r,b]=l.box,el=document.createElement('div');el.className='varmala-layer';el.dataset.layer=l.id;
   Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`,zIndex:String(l.id*2)});
   const enter=document.createElement('div'),motion=document.createElement('div');enter.className='varmala-enter';motion.className='varmala-motion';enter.append(motion);el.append(enter);
   const image=new Image();image.alt='';image.decoding='async';image.draggable=false;image.src=`assets/optimized/varmala/${l.file}`;image.style.opacity=l.opacity;motion.append(image);loads.push(image.decode());
   let kind='fixed',delay=0;
   if(trees.includes(l.id)){kind='grow';el.classList.add('varmala-tree');delay=trees.indexOf(l.id)*.5}
   if(decor.includes(l.id)){kind='grow';el.classList.add('varmala-decor');delay=decor.indexOf(l.id)*.12;if(l.id>=31){kind='drop';delay=(l.id-31)*.5;el.classList.add('varmala-hanging')}}
   if(l.id===33){kind='wipe';el.style.setProperty('--feather',`${500/(b-y)*100}%`)}
   if(l.id>=34){kind='fade';delay=(l.id-34)*.18}
   // Fountain rims and surrounding grass stay still; only their tree tops move.
   if(l.id===29||l.id===30){const base=el.cloneNode(true);base.dataset.enter='fixed';base.className='varmala-layer fountain-base';art.append(base);el.classList.add('fountain-tree')}
   el.dataset.enter=kind;el.style.setProperty('--delay',`${delay}s`);el.style.setProperty('--period',`${7+l.id%4}s`);art.append(el);
   if(kind==='fixed')el.classList.add('arrived');else io.observe(el);
  }
  await Promise.all(loads);section.dataset.ready='true';
  if(!reduced){video.preload='auto';video.src='assets/optimized/fireworks-alpha.webm';video.dataset.loaded='true';video.load();syncVideo()}
 }).catch(e=>{console.error(e);section.querySelector('.sr-only').classList.remove('sr-only')});
})();
