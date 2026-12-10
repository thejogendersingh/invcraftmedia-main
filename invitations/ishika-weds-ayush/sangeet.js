(() => {
 const section=document.getElementById('masquerade'),art=section.querySelector('.sangeet-art');
 const canReveal=()=>document.getElementById('curtain-sequence')?.dataset.revealed==='true';
 const hanging=new Map([[10,0],[18,.5],[19,1],[9,1.5]]),balls=new Map([[14,0],[15,.5],[16,1]]),masks=new Set([12,13]);
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting&&canReveal()){e.target.classList.add('arrived');io.unobserve(e.target)}},{threshold:0,rootMargin:'0px 0px -4% 0px'});
 const revealHanging=()=>{if(canReveal())section.querySelectorAll('.sangeet-hanging').forEach(e=>e.classList.add('arrived'))};
 window.addEventListener('curtains:revealed',()=>{revealHanging();section.querySelectorAll('.sangeet-layer').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){el.classList.add('arrived');io.unobserve(el)}})});
 window.whenSectionNear(section).then(()=>fetch('assets/optimized/masquerade-v2/manifest.json')).then(r=>{if(!r.ok)throw Error('Sangeet artwork unavailable');return r.json()}).then(async layers=>{
  const loads=[];
  for(const layer of layers){
   if(layer.id>=3&&layer.id<=6)continue;
   const [x,y,r,b]=layer.box,el=document.createElement('div');el.className='sangeet-layer';el.dataset.layer=layer.id;
   Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`,zIndex:String(layer.id)});
   const enter=document.createElement('div'),motion=document.createElement('div');enter.className='sangeet-enter';motion.className='sangeet-motion';enter.append(motion);el.append(enter);
   const img=new Image();img.src=`assets/optimized/masquerade-v2/${layer.file}`;img.alt='';img.draggable=false;img.decoding='async';img.style.opacity=layer.opacity;motion.append(img);loads.push(img.decode());
   let kind='fade',delay=0;
   if(layer.id===0||layer.id===1||layer.id===2)kind='fixed';
   else if(hanging.has(layer.id)){kind='drop';delay=hanging.get(layer.id);el.classList.add('sangeet-hanging');if(layer.id===10)el.classList.add('sangeet-canopy')}
   else if(balls.has(layer.id)){kind='rise';delay=balls.get(layer.id);el.classList.add('sangeet-ball')}
   else if(masks.has(layer.id)){kind='grow';el.classList.add('sangeet-mask')}
   else if(layer.id===7){kind='right';el.classList.add('sangeet-hand','sangeet-right')}
   else if(layer.id===20){kind='left';el.classList.add('sangeet-hand','sangeet-left')}
   else if(layer.id===11){kind='dice';el.classList.add('sangeet-dice')}
   else if(layer.id>=3&&layer.id<=6){delay=(layer.id-3)*.18}
   else if(layer.id===17){kind='wipe';el.style.setProperty('--wipe-feather',`${500/(b-y)*100}%`)}
   else if(layer.id===8){el.classList.add('sangeet-cat');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 823 1145');svg.setAttribute('class','sangeet-eyes');
    svg.innerHTML='<defs><linearGradient id="sangeet-lid" x2="0" y2="1"><stop stop-color="#b38b58"/><stop offset="1" stop-color="#dcc095"/></linearGradient></defs><g class="sangeet-blink"><path d="M198 397 Q232 374 274 397 Q294 432 275 450 Q227 469 207 438 Z" fill="url(#sangeet-lid)"/><path d="M200 422 Q239 439 279 421" fill="none" stroke="#39291c" stroke-width="5"/></g><g class="sangeet-blink"><path d="M461 399 Q496 375 544 395 Q536 447 500 449 Q467 452 458 422 Z" fill="url(#sangeet-lid)"/><path d="M461 420 Q500 437 540 417" fill="none" stroke="#39291c" stroke-width="5"/></g>';
    motion.append(svg);
   }
   el.dataset.enter=kind;el.style.setProperty('--delay',`${delay}s`);el.style.setProperty('--period',`${6+layer.id%4}s`);art.append(el);
   if(kind==='fixed')el.classList.add('arrived');else io.observe(el);
  }
  await Promise.all(loads);section.dataset.ready='true';if(section.classList.contains('in-view'))revealHanging();
 }).catch(e=>{console.error(e);section.querySelector('.sr-only').classList.remove('sr-only')});
 new IntersectionObserver(entries=>{for(const e of entries){section.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting)revealHanging()}},{threshold:.02}).observe(section);
})();
