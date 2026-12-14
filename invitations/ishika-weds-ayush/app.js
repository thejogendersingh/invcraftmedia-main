// Prepare each later scene shortly before it reaches the viewport.
window.whenSectionNear=element=>new Promise(resolve=>{const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();resolve()}},{rootMargin:'1000px 0px'});observer.observe(element)});
const $ = s => document.querySelector(s);
const W=2160,H=3840;
const reduced=new URLSearchParams(location.search).get('motion')==='reduce';
document.documentElement.classList.toggle('reduce-motion',reduced);
let opened=false,assetsReady=false;
const images={};
const loadImage = (key,name) => new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{images[key]=im;resolve(im)};im.onerror=reject;im.src=`assets/${encodeURIComponent(name)}`});
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function piece(source,box,parent,classes='',delay=0,origin='50% 100%'){
 const [x,y,w,h]=box,el=document.createElement('div');el.className=`piece ${classes}`;
 Object.assign(el.style,{left:`${x/W*100}%`,top:`${y/H*100}%`,width:`${w/W*100}%`,height:`${h/H*100}%`});
 el.style.setProperty('--delay',`${delay}s`);el.style.setProperty('--origin',origin);
 const inner=document.createElement('div');inner.className='sway';const c=canvas(w,h);c.getContext('2d').drawImage(source,x,y,w,h,0,0,w,h);inner.append(c);el.append(inner);parent.append(el);return el;
}
function letter(box,delay,name=false){const el=piece(images.text,box,$('#lettering'),'letter',delay);el.firstChild.classList.remove('sway');if(name){const s=document.createElement('div');s.className='name-sheen';s.style.maskImage=`url(${el.querySelector('canvas').toDataURL()})`;s.style.setProperty('--shine-delay',`${delay+1}s`);el.append(s)}return el}
function nativeLayer(layer,classes='',delay=0,origin='50% 100%'){
 const [x,y,right,bottom]=layer.box,el=document.createElement('div');
 el.className=`piece native-layer ${classes}`;el.dataset.layer=layer.id;
 Object.assign(el.style,{left:`${x/W*100}%`,top:`${y/H*100}%`,width:`${(right-x)/W*100}%`,height:`${(bottom-y)/H*100}%`});
 el.style.setProperty('--delay',`${delay}s`);el.style.setProperty('--origin',origin);
 const inner=document.createElement('div');inner.className=classes.includes('land')?'still':'sway';
 const img=new Image();img.src=`assets/optimized/layers/${layer.file}`;img.alt='';img.draggable=false;img.style.opacity=layer.opacity;
 inner.append(img);el.append(inner);$('#landscape').append(el);return el;
}
async function assemble(){
 const layers=await fetch('assets/optimized/layers/manifest.json').then(r=>r.json());
 const trees=new Set([2,5,6,7,8,11,14,15]),land=new Set([3,9,12]);
 let treeIndex=0;
 for(const layer of layers){
  const id=layer.id;
  if(id===0||id===1){const el=nativeLayer(layer,'land sky-layer');continue}
  if(land.has(id)){nativeLayer(layer,'land');continue}
  if(trees.has(id)){nativeLayer(layer,'enter tree',.5+treeIndex++*.12);continue}
  if(id>=17&&id<=24){nativeLayer(layer,`enter flower ${id>=21?'red-flower':''}`,.8+(id-17)*.08,id>=21?'50% 100%':id===17||id===19?'0% 85%':'100% 85%');continue}
  if(id===25){const el=nativeLayer(layer,'letter static-parrot',1.1);el.id='static-parrot';el.firstChild.className='still';continue}
  if(id>=26&&id<=28){nativeLayer(layer,'bell',({28:0,26:.5,27:1})[id],'50% 0%')}
 }
 const ganesh=piece(images.ganesh,[825,70,610,338],$('#lettering'),'letter ganesh',.4);ganesh.firstChild.classList.remove('sway');
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:0});document.querySelectorAll('.enter').forEach(e=>io.observe(e));
 assetsReady=true;
}
Promise.all([loadImage('text','text.png'),loadImage('ganesh','ganeshji.png')]).then(assemble).catch(error=>{console.error('Invitation layers could not load',error);$('#scene').style.background="url('assets/optimized/preview.webp') center/100% 100%";assetsReady=true});
function sparkles(){for(let i=0;i<25;i++){const p=document.createElement('i');p.className='spark';const angle=Math.random()*Math.PI*2,r=50+Math.random()*110;p.style.setProperty('--x',`${Math.cos(angle)*r}px`);p.style.setProperty('--y',`${Math.sin(angle)*r}px`);p.style.animationDelay=`${Math.random()*.15}s`;$('#sparkles').append(p);setTimeout(()=>p.remove(),1500)}}
async function openInvitation(){if(opened)return;opened=true;sparkles();$('#seal').disabled=true;setupMotion();startParrot();setTimeout(()=>{$('#design').classList.add('opened');$('#scene').inert=false;document.getElementById('welcome-lunch').hidden=false;document.getElementById('ev-bandoli').hidden=false;document.getElementById('ev-mayra-bride').hidden=false;document.getElementById('carnival').hidden=false;document.getElementById('masquerade').hidden=false;document.getElementById('curtain-sequence').hidden=false;document.getElementById('ev-baraat').hidden=false;document.getElementById('ev-varmala-ceremony').hidden=false;document.getElementById('varmala').hidden=false;document.getElementById('countdown').hidden=false;document.getElementById('ia-families').hidden=false;document.getElementById('map-location').hidden=false;$('#envelope-screen').inert=true;setTimeout(()=>{if(document.activeElement===$('#seal'))$('#venue').focus({preventScroll:true})},1800)},reduced?0:350)}
$('#seal').addEventListener('click',openInvitation);
function revealVenue(){if(!opened||$('#venue').classList.contains('revealed'))return;$('#venue').classList.add('revealed');$('#venue').setAttribute('aria-label','Venue: Nainchand Kothari Marg, Keravaas Lane, Nohra, Ahore');$('#venue .venue-result').removeAttribute('aria-hidden');$('#venue-status').textContent='The wedding venue is Nainchand Kothari Marg, Keravaas Lane, Nohra, Ahore, Rajasthan.';navigator.vibrate?.([60,40,60]);window.removeEventListener('devicemotion',onMotion)}
$('#venue').addEventListener('click',revealVenue);
let lastMotion=null,lastShake=0,shakeCount=0;
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x===null)return;const now=performance.now();if(lastMotion){const delta=Math.abs(a.x-lastMotion.x)+Math.abs(a.y-lastMotion.y)+Math.abs(a.z-lastMotion.z);if(delta>24&&now-lastShake>180){shakeCount=now-lastShake<1300?shakeCount+1:1;lastShake=now;if(shakeCount>=2)revealVenue()}}lastMotion={x:a.x,y:a.y,z:a.z}}
async function setupMotion(){try{if(typeof DeviceMotionEvent==='undefined')return;if(typeof DeviceMotionEvent.requestPermission==='function'){const granted=await DeviceMotionEvent.requestPermission();if(granted!=='granted')return}window.addEventListener('devicemotion',onMotion,{passive:true})}catch{/* The venue button remains available if the browser denies motion access. */}}
const video=$('#parrot-video'),bird=$('#parrot canvas'),bc=bird.getContext('2d',{willReadFrequently:true});let videoDrawPending=false;
function drawBird(){
 if(video.readyState<2)return;
 const w=bird.width,h=bird.height;
 bc.clearRect(0,0,w,h);bc.drawImage(video,500,45,900,1010,0,0,w,h);
 const frame=bc.getImageData(0,0,w,h),d=frame.data;
 // Remove only neutral background pixels connected to the border. This handles
 // both white footage and black decoder padding without cutting out the eye.
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
 function visit(n){if(n<0||n>=w*h||seen[n])return;seen[n]=1;const i=n*4,lo=Math.min(d[i],d[i+1],d[i+2]),hi=Math.max(d[i],d[i+1],d[i+2]);if(d[i+3]===0||(lo>200&&hi-lo<48)||(hi<48&&hi-lo<20)){queue[tail++]=n;d[i+3]=0}}
 for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x)}for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
 while(head<tail){const n=queue[head++],x=n%w;if(x)visit(n-1);if(x<w-1)visit(n+1);visit(n-w);visit(n+w)}
 // Do not replace the original transparent parrot with a blank decoded frame.
 let visible=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)visible++;
 if(visible<w*h*.02){bc.clearRect(0,0,w,h);return}
 bc.putImageData(frame,0,0);$('#parrot').classList.add('ready');$('#static-parrot')?.classList.add('video-replaced');
}
let birdVisible=true,lastBirdFrame=0;
new IntersectionObserver(entries=>{birdVisible=entries[0].isIntersecting;document.getElementById('design').classList.toggle('offscreen',!birdVisible);if(!birdVisible)video.pause()}).observe(document.getElementById('design'));
function birdFrame(now=0){if(!opened||reduced||!birdVisible)return;if(now-lastBirdFrame>=50){drawBird();lastBirdFrame=now}if(!video.paused)requestAnimationFrame(birdFrame)}
function startParrot(){if(reduced){video.currentTime=.1;return}video.play().then(()=>{birdFrame();video.addEventListener('ended',()=>{drawBird()},{once:true})}).catch(()=>{video.currentTime=.1;video.addEventListener('seeked',drawBird,{once:true})})}
video.addEventListener('seeked',()=>{videoDrawPending=false;drawBird()});
let scrollScheduled=false;
window.addEventListener('scroll',()=>{if(!opened||reduced||!birdVisible||scrollScheduled)return;scrollScheduled=true;requestAnimationFrame(()=>{scrollScheduled=false;const rect=$('.invitation').getBoundingClientRect(),distance=Math.max(1,rect.height-innerHeight),progress=Math.max(0,Math.min(1,-rect.top/distance));$('#parrot').style.setProperty('--parrot-scroll',`${progress*-14}px`);if(video.duration&&!videoDrawPending&&Math.abs(video.currentTime-Math.min(video.duration-.04,progress*video.duration))>.08){video.pause();videoDrawPending=true;video.currentTime=Math.min(video.duration-.04,progress*video.duration)}})},{passive:true});



