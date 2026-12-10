(() => {
 const sequence=document.getElementById('curtain-sequence'),overlay=document.getElementById('curtain-overlay');
 const reduced=document.documentElement.classList.contains('reduce-motion'),duration=2000;
 let left,right,glove,ready=false,started=false,startTime=0,rightWidth=3458,gloveWidth=1571;
 const clamp=v=>Math.max(0,Math.min(1,v));
 function reveal(){if(sequence.dataset.revealed==='true')return;sequence.dataset.revealed='true';sequence.dataset.state='open';window.dispatchEvent(new Event('curtains:revealed'))}
 function paint(raw){const p=raw*raw*(3-2*raw);sequence.dataset.progress=raw.toFixed(3);
  if(left)left.style.transform=`translateX(${-45*p}%)`;
  if(right)right.style.transform=`translateX(${65*p}%)`;
  if(glove){glove.style.opacity='1';glove.style.transform=`translateX(${65*rightWidth/gloveWidth*p}%)`}
  overlay.style.visibility=raw>=1?'hidden':'visible';
 }
 function tick(now){const p=clamp((now-startTime)/duration);paint(p);if(p<1)requestAnimationFrame(tick);else{sequence.dataset.elapsedMs=String(Math.round(now-startTime));reveal()}}
 function open(){if(started||!ready||sequence.hidden)return;started=true;sequence.dataset.state='opening';if(reduced){paint(1);reveal();return}startTime=performance.now();requestAnimationFrame(tick)}
 function check(){if(!sequence.hidden&&sequence.getBoundingClientRect().top<=innerHeight*.18)open()}
 function resize(){if(!sequence.clientWidth)return;sequence.style.setProperty('--scene-height',`${sequence.clientWidth*16/9}px`);sequence.style.setProperty('--travel',`${reduced?0:Math.max(360,innerHeight*.7)}px`);check()}
 new ResizeObserver(resize).observe(sequence);window.addEventListener('scroll',check,{passive:true});window.addEventListener('resize',resize,{passive:true});
 new IntersectionObserver(entries=>{for(const e of entries){sequence.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting){resize();check()}}}).observe(sequence);
 sequence.querySelector('.curtain-skip').addEventListener('click',open);
 window.whenSectionNear(sequence).then(()=>fetch('assets/optimized/curtains/manifest.json')).then(r=>{if(!r.ok)throw Error('Curtain assets unavailable');return r.json()}).then(async layers=>{
  const loads=[];
  for(const l of layers){if(l.id===0)continue;const [x,y,r,b]=l.box,el=document.createElement('div');el.className='curtain-piece';el.dataset.layer=l.id;
   Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`,zIndex:String(l.id)});
   const img=new Image();img.alt='';img.src=`assets/optimized/curtains/${l.file}`;img.style.opacity=l.opacity;el.append(img);overlay.append(el);loads.push(img.decode());
   if(l.id===1)left=el;if(l.id===3){right=el;rightWidth=r-x}if(l.id===2){glove=el;gloveWidth=r-x;el.classList.add('curtain-glove')}
  }
  await Promise.all(loads);ready=true;sequence.dataset.ready='true';sequence.dataset.state='closed';paint(0);resize();if(reduced)open();
 }).catch(e=>{console.error(e);overlay.hidden=true;sequence.style.setProperty('--travel','0px');reveal()});
})();
