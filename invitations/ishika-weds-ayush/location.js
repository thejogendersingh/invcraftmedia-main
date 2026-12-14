(()=>{
const section=document.getElementById('map-location'),art=section.querySelector('.location-art');
const reduced=document.documentElement.classList.contains('reduce-motion'),trees=[2,1,5,4,3,11,10],fixed=new Set([0,6,7,8,9,17]);
const reveal=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('arrived');reveal.unobserve(e.target)}}},{threshold:.01});
function position(el,b){const[x,y,r,bottom]=b;Object.assign(el.style,{left:x/2160*100+'%',top:y/3840*100+'%',width:(r-x)/2160*100+'%',height:(bottom-y)/3840*100+'%'})}
new IntersectionObserver(entries=>section.classList.toggle('in-view',entries[0].isIntersecting),{threshold:.03}).observe(section);
window.whenSectionNear(section).then(async()=>{const layers=await fetch('assets/optimized/location/manifest.json').then(r=>r.json()),loads=[];
for(const l of layers){if(l.id===15||l.id===16)continue;const el=document.createElement('div');el.className='location-layer';el.dataset.layer=l.id;position(el,l.box);el.style.zIndex=l.id;let kind='fade',delay=.2;if(fixed.has(l.id)){kind='fixed';delay=0}else if(trees.includes(l.id)){kind='grow';delay=trees.indexOf(l.id)*.5;el.classList.add('location-tree')}else if(l.id===12){kind='right';delay=0}else if(l.id===13){kind='left';delay=.3}else if(l.id>=14&&l.id<=16){delay=(l.id-14)*.25+.2}el.dataset.enter=kind;el.style.setProperty('--delay',delay+'s');el.style.setProperty('--period',(6+l.id%4)+'s');const enter=document.createElement('div');enter.className='location-enter';const motion=document.createElement('div');motion.className='location-motion';const im=new Image();im.alt='';im.draggable=false;im.decoding='async';im.style.opacity=l.opacity;im.src='assets/optimized/location/'+l.file;loads.push(im.decode());motion.append(im);enter.append(motion);el.append(enter);art.append(el);if(kind==='fixed'||reduced)el.classList.add('arrived');else reveal.observe(el)}
await Promise.all(loads);section.dataset.ready='true';for(const el of section.querySelectorAll('.location-fade')){if(reduced)el.classList.add('arrived');else reveal.observe(el)}
}).catch(error=>{console.error('Location artwork:',error);section.querySelectorAll('.location-fade').forEach(el=>el.classList.add('arrived'))});
})();

