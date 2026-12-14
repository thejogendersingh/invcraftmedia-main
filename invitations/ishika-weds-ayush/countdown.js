(() => {
 const section=document.getElementById('countdown'),art=section.querySelector('.countdown-art');
 const reduced=document.documentElement.classList.contains('reduce-motion');
 const target=Date.parse('2027-01-27T18:30:00+05:30');let ticker=0,inView=false;
 const cards=[
  {unit:'days',box:[303,195,884,1055],photo:'assets/countdown-images/WhatsApp Image 2026-12-13 at 11.37.04 PM.jpeg'},
  {unit:'hours',box:[1348,952,1929,1812],photo:'assets/countdown-images/WhatsApp Image 2026-12-13 at 11.37.05 PM.jpeg'},
  {unit:'minutes',box:[256,1763,837,2623],photo:'assets/countdown-images/WhatsApp Image 2026-12-13 at 11.37.08 PM.jpeg'},
  {unit:'seconds',box:[1337,2310,1918,3172],photo:'assets/countdown-images/WhatsApp Image 2026-12-14 at 9.59.45 PM.jpeg'}
 ];
 function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));const values={days:Math.floor(s/86400),hours:Math.floor(s/3600)%24,minutes:Math.floor(s/60)%60,seconds:s%60};for(const [key,value] of Object.entries(values)){const el=section.querySelector(`[data-count='${key}']`);if(el)el.textContent=String(value).padStart(2,'0')}if(!s&&ticker){clearInterval(ticker);ticker=0;section.dataset.finished='true'}}
 function sync(){clearInterval(ticker);ticker=0;if(inView&&!document.hidden){tick();if(Date.now()<target)ticker=setInterval(tick,1000)}}
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;section.classList.toggle('in-view',inView);sync()}).observe(section);document.addEventListener('visibilitychange',sync);
 const reveal=new IntersectionObserver(entries=>{for(const e of entries){e.target.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('arrived')}},{threshold:.2});
 function position(el,box){const[x,y,r,b]=box;Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`})}
 window.whenSectionNear(section).then(()=>fetch('assets/optimized/countdown/manifest.json')).then(r=>{if(!r.ok)throw Error('Countdown artwork unavailable');return r.json()}).then(async layers=>{
  const loads=[];function image(file){const im=new Image();im.alt='';im.decoding='async';im.src='assets/optimized/countdown/'+file;loads.push(im.decode());return im}
  for(const l of layers){if(l.id>=5&&l.id<=22||l.id===28)continue;const el=document.createElement('div');el.className='countdown-layer';el.dataset.layer=l.id;position(el,l.box);el.style.zIndex=l.id;const im=image(l.file);im.style.opacity=l.opacity;el.append(im);if([2,3,4].includes(l.id)){el.classList.add('countdown-cloud');el.style.setProperty('--drift',l.id===4?'16%':'-12%');el.style.setProperty('--period',`${19+l.id*3}s`)}if([23,24].includes(l.id)){el.classList.add('countdown-stop');el.style.setProperty('--delay',`${l.id%3*.4}s`)}if(l.id===29)el.classList.add('countdown-message');art.append(el)}
  const banner=document.createElement('div');banner.className='countdown-banner';position(banner,[302,3327,1974,3466]);banner.style.zIndex=28;art.append(banner);
  for(const c of cards){const card=document.createElement('div');card.className='countdown-card';card.dataset.unit=c.unit;card.style.zIndex=18;position(card,c.box);
   const plate=image('plate-'+c.unit+'.webp');plate.className='countdown-plate';card.append(plate);
   const digits=document.createElement('div');digits.className='countdown-digits';digits.innerHTML=`<span data-count='${c.unit}'>00</span><span class='countdown-unit'>${c.unit}</span>`;card.append(digits);
   const window=document.createElement('div');window.className='countdown-portrait-window';const portrait=document.createElement('div');portrait.className='countdown-portrait';const im=new Image();im.alt='Ishika & Ayush';im.decoding='async';im.className='countdown-couple-photo';im.src=encodeURI(c.photo);loads.push(im.decode().catch(()=>{}));portrait.append(im);window.append(portrait);card.append(window);art.append(card);if(reduced)card.classList.add('arrived');reveal.observe(card)}
  await Promise.all(loads);section.dataset.ready='true';tick();sync();
 }).catch(e=>{console.error(e);section.querySelector('.sr-only').classList.remove('sr-only')});
})();
