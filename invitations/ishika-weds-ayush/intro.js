(() => {
 const design=document.getElementById('design'),scene=document.getElementById('intro-scene'),art=scene.querySelector('.intro-art'),seal=document.getElementById('seal'),typed=document.getElementById('married-typing');
 const reduced=document.documentElement.classList.contains('reduce-motion'),phrase='We are getting married';
 let timers=[],arrived=false;
 function later(fn,ms){timers.push(setTimeout(fn,ms))}
 function safeDecode(im){
  return new Promise(resolve=>{
   let done=false;
   const finish=()=>{if(!done){done=true;resolve()}};
   const t=setTimeout(finish,2500);
   const run=()=>{
    if(typeof im.decode==='function'){
     im.decode().then(()=>{clearTimeout(t);finish()}).catch(()=>{clearTimeout(t);finish()});
    }else{clearTimeout(t);finish()}
   };
   if(im.complete){run()}
   else{
    im.addEventListener('load',run,{once:true});
    im.addEventListener('error',()=>{clearTimeout(t);finish()},{once:true});
   }
  });
 }
 function typeTitle(){if(design.classList.contains('opened'))return;if(reduced){typed.textContent=phrase;return}design.classList.add('typing');let i=0;function next(){if(design.classList.contains('opened'))return;typed.textContent=phrase.slice(0,++i);if(i<phrase.length)later(next,90);else design.classList.remove('typing')}next()}
 function arrive(){if(arrived||design.classList.contains('opened'))return;arrived=true;design.classList.add('envelope-arriving');later(()=>{seal.disabled=false;design.dataset.intro='ready';typeTitle()},reduced?0:1600)}
 // Safety fallback so iOS Safari never stays stuck on the intro grass screen
 later(()=>{if(!arrived&&!design.classList.contains('opened')){design.classList.add('intro-running');arrive()}},4800);
 fetch('assets/optimized/intro/manifest.json').then(r=>{if(!r.ok)throw Error('Intro assets unavailable');return r.json()}).then(async layers=>{
  const loads=[...document.querySelectorAll('.envelope-flight img')].map(safeDecode);
  for(const l of layers){if(l.id===0||l.id===1)continue;const [x,y,right,bottom]=l.box,el=document.createElement('div');el.className='intro-layer'+(l.id===3?' intro-girl':l.id===2?' intro-boy':'');el.dataset.layer=l.id;Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(right-x)/2160*100}%`,height:`${(bottom-y)/3840*100}%`,zIndex:String(l.id)});const im=new Image();im.alt='';im.decoding='async';im.src=`assets/optimized/intro/${l.file}`;im.style.opacity=l.opacity;el.append(im);art.append(el);loads.push(safeDecode(im))}
  await Promise.all(loads);design.classList.add('intro-running');design.dataset.intro='playing';
  if(!reduced){const butterflies=new Image();butterflies.alt='';butterflies.className='intro-butterflies';butterflies.src='assets/optimized/intro/yellow-butterflies.webp';art.append(butterflies)}
  later(arrive,reduced?500:3200);
 }).catch(e=>{console.error(e);scene.hidden=true;arrive()});
 const cleanup=new MutationObserver(()=>{if(design.classList.contains('opened')){cleanup.disconnect();timers.forEach(clearTimeout);design.classList.remove('typing');setTimeout(()=>{scene.replaceChildren();scene.hidden=true},1500)}});cleanup.observe(design,{attributes:true,attributeFilter:['class']});
})();
