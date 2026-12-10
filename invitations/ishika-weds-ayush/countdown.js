(() => {
 const section=document.getElementById('countdown'),art=section.querySelector('.countdown-art');
 const reduced=document.documentElement.classList.contains('reduce-motion');
 const target=Date.parse('2027-01-27T18:30:00+05:30');let ticker=0,inView=false;
 const cards=[{unit:'days',box:[303,195,884,1055],person:8},{unit:'hours',box:[1348,952,1929,1812],person:11},{unit:'minutes',box:[256,1763,837,2623],person:15},{unit:'seconds',box:[1337,2310,1918,3172],person:19}];
 function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));const values={days:Math.floor(s/86400),hours:Math.floor(s/3600)%24,minutes:Math.floor(s/60)%60,seconds:s%60};for(const [key,value] of Object.entries(values)){const el=section.querySelector(`[data-count='${key}']`);if(el)el.textContent=String(value).padStart(2,'0')}if(!s&&ticker){clearInterval(ticker);ticker=0;section.dataset.finished='true'}}
 function sync(){clearInterval(ticker);ticker=0;if(inView&&!document.hidden){tick();if(Date.now()<target)ticker=setInterval(tick,1000)}}
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;section.classList.toggle('in-view',inView);sync()}).observe(section);document.addEventListener('visibilitychange',sync);
 const reveal=new IntersectionObserver(entries=>{for(const e of entries){e.target.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('arrived')}},{threshold:.2});
 function position(el,box){const[x,y,r,b]=box;Object.assign(el.style,{left:`${x/2160*100}%`,top:`${y/3840*100}%`,width:`${(r-x)/2160*100}%`,height:`${(b-y)/3840*100}%`})}
 window.whenSectionNear(section).then(()=>fetch('assets/optimized/countdown/manifest.json')).then(r=>{if(!r.ok)throw Error('Countdown artwork unavailable');return r.json()}).then(async layers=>{
  const loads=[];function image(file){const im=new Image();im.alt='';im.decoding='async';im.src='assets/optimized/countdown/'+file;loads.push(im.decode());return im}
  for(const l of layers){if(l.id>=5&&l.id<=20||l.id===28)continue;const el=document.createElement('div');el.className='countdown-layer';el.dataset.layer=l.id;position(el,l.box);el.style.zIndex=l.id;const im=image(l.file);im.style.opacity=l.opacity;el.append(im);if([2,3,4].includes(l.id)){el.classList.add('countdown-cloud');el.style.setProperty('--drift',l.id===4?'16%':'-12%');el.style.setProperty('--period',`${19+l.id*3}s`)}if([21,22,23,24].includes(l.id)){el.classList.add('countdown-stop');el.style.setProperty('--delay',`${l.id%3*.4}s`)}if(l.id===29)el.classList.add('countdown-message');art.append(el)}
  const banner=document.createElement('div');banner.className='countdown-banner';position(banner,[302,3327,1974,3466]);banner.style.zIndex=28;art.append(banner);
  for(const c of cards){const l=layers.find(l=>l.id===c.person),[x,y,r,b]=c.box,card=document.createElement('div');card.className='countdown-card';card.dataset.unit=c.unit;card.style.zIndex=c.person;position(card,c.box);
   const plate=image('plate-'+c.unit+'.webp');plate.className='countdown-plate';card.append(plate);
   const digits=document.createElement('div');digits.className='countdown-digits';digits.innerHTML=`<span data-count='${c.unit}'>00</span><span class='countdown-unit'>${c.unit}</span>`;card.append(digits);
   const window=document.createElement('div');window.className='countdown-portrait-window';const portrait=document.createElement('div');portrait.className='countdown-portrait';const im=image(l.file);const[px,py,pr,pb]=l.box;Object.assign(im.style,{position:'absolute',left:`${(px-x)/(r-x)*100}%`,top:`${(py-y)/(b-y)*100}%`,width:`${(pr-px)/(r-x)*100}%`,height:`${(pb-py)/(b-y)*100}%`});portrait.append(im);window.append(portrait);card.append(window);art.append(card);if(reduced)card.classList.add('arrived');reveal.observe(card)}
  await Promise.all(loads);section.dataset.ready='true';tick();sync();
 }).catch(e=>{console.error(e);section.querySelector('.sr-only').classList.remove('sr-only')});
})();
