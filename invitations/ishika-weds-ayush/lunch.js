/* Native Welcome Lunch PSD layers, kept in their original stacking order. */
(() => {
 function initLunchSection(section) {
 if (!section) return;
 const art=section.querySelector('.lunch-art');
 const reducedMotion=document.documentElement.classList.contains('reduce-motion');
 const trees=new Set([4,5,6,7,8,9,10,11,12,13]);
 // Keep the ground, foreground garden, and all three seating groups stationary.
 const fixed=new Set([0,2,3,14,15,16,22,24,45,46,47]);
 const baskets=new Set([18,19,20,21]);
 const drapes=new Set([28,38]);
 const lamps=new Map([[36,.5],[30,1],[34,1.5],[26,2],[32,2.5]]);
 const garlands=new Set([40,41,42,43]);
 let ready=false,inView=false,frameId=0,clockStart=0,animationFrame=0;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('arrived');observer.unobserve(entry.target)}}
 },{threshold:0,rootMargin:'0px 0px -8% 0px'});

 function addLayer(layer){
  if(layer.id>=48&&layer.id<=51)return;
  const [x,y,right,bottom]=layer.box;
  const element=document.createElement('div');element.className='lunch-layer';element.dataset.lunchLayer=layer.id;
  Object.assign(element.style,{zIndex:String(layer.id),left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(right-x)/2160*100}%`,height:`${(bottom-y)/3840*100}%`});
  const reveal=document.createElement('div');reveal.className='lunch-reveal';
  const motion=document.createElement('div');motion.className='lunch-motion';
  const image=new Image();image.src=`assets/optimized/lunch/${layer.file}`;image.alt='';image.draggable=false;image.decoding='async';image.style.opacity=layer.opacity;
  motion.append(image);reveal.append(motion);element.append(reveal);art.append(element);
  let kind='fade',delay=0;
  if(fixed.has(layer.id)){kind='fixed';if(layer.id===3)element.classList.add('lunch-clouds')}
  else if(trees.has(layer.id)){kind='grow';element.classList.add('lunch-tree');delay=(layer.id%3)*.1}
  else if(baskets.has(layer.id)){kind='grow';element.classList.add('lunch-basket');delay=(layer.id-18)*.12}
  else if(drapes.has(layer.id)){kind='drop';element.classList.add('lunch-drape');delay=layer.id===38?.12:0}
  else if(lamps.has(layer.id)){kind='drop';delay=lamps.get(layer.id);element.classList.add('lunch-lamp')}
  else if(garlands.has(layer.id)){kind='grow';delay=.5;element.classList.add('lunch-garland')}
  else if(layer.id===44){kind='slide-right';element.classList.add('lunch-board')}
  else if(layer.id>=48){kind='fade';delay=(layer.id-48)*.15;element.classList.add('lunch-text')}
  element.dataset.enter=kind;element.style.setProperty('--lunch-delay',`${delay}s`);
  element.style.setProperty('--lunch-duration',`${5+(layer.id%5)}s`);
  if(kind==='fixed')element.classList.add('arrived');else observer.observe(element);
 }

 let loading=false;
 async function load(){
  if(ready||loading)return;loading=true;
  const response=await fetch('assets/optimized/lunch/manifest.json');if(!response.ok){loading=false;throw new Error('Lunch artwork could not load');}
  const layers=await response.json();art.replaceChildren();layers.forEach(addLayer);await Promise.all([...art.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));ready=true;loading=false;section.dataset.ready='true';
  prepareButterflies().catch(error=>console.error('Butterfly frames:',error));
 }

 // Pre-colored 32KB animation replaces fifty decoded canvases and a JS draw loop.
 const butterflyCanvas=section.querySelector('.lunch-butterflies');
 const butterflyImage=new Image();butterflyImage.alt='';butterflyImage.decoding='async';butterflyCanvas.append(butterflyImage);
 async function prepareButterflies(){butterflyCanvas.classList.add('loaded');startButterflies()}
 function startButterflies(){
  const active=inView&&!document.hidden;
  if(active&&!butterflyImage.hasAttribute('src'))butterflyImage.src=reducedMotion?'assets/butterflies/frame-00.png':'assets/optimized/intro/yellow-butterflies.webp';
  else if(!active)butterflyImage.removeAttribute('src');
 }
 const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries){inView=entry.isIntersecting;section.classList.toggle('in-view',inView);if(ready)startButterflies()}},{threshold:.05});sectionObserver.observe(section);
 document.addEventListener('visibilitychange',startButterflies);
 if (section.id!=='welcome-lunch') {
  new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(entry.isIntersecting){load().catch(error=>console.error(error));}
    else if(ready){art.replaceChildren();ready=false;loading=false;butterflyImage.removeAttribute('src');}
   }
  },{rootMargin:'1200px 0px'}).observe(section);
 } else {
  load().catch(error=>{console.error(error);section.dataset.error='true';section.querySelector('.lunch-readable')?.classList.remove('sr-only')});
 }
 }
 ['welcome-lunch','ev-mayra-bride'].forEach(id=>initLunchSection(document.getElementById(id)));
})();


