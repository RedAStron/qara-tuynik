/* Qara Qurdim — positions measured in the finished photographs, from top left. */
(() => {
'use strict';
const fields={
 'andromeda':{
  name:'Andromeda', id:'M31', format:'FITS',
  stops:[
   [.50,.50,1.55,'The tilted disc','Trace the pale oval from the upper left to the lower right. Its light fades into the stars at both ends.','Qıya disk','Joqarǵı shep tárepten tómengi oń tárepke qaray sozılǵan diskti baqlań. Eki ushında da jaqtılıq áste páseyedi.'],
   [.51,.54,2.85,'Lanes of dust','Just below the bright core, thin dark arcs follow the curve of the disc.','Shań jolaqları','Jaqtı oraydıń astında jińishke qara jolaqlar disk boylap iyiledi.'],
   [.418,.637,3.8,'A smaller glow','Below and to the left of the core, look for the soft oval of M110, a companion galaxy.','Kishi galaktika','Oraydan tómenirek, shep tárepte M110 joldas galaktikasınıń sólgın jaqtılıǵı kórinedi.']
  ]},
 'cygnus-loop':{
  name:'Cygnus Loop',id:'NGC 6960  /  NGC 6992',format:'TIFF',portrait:true,
  stops:[
   [.22,.385,2.1,'The left arc','A blue filament curves around a patch of nearly black sky. Gold threads follow its outer edge.','Shep doǵa','Kók jip qara aspan bólegin orap tur. Onıń sırtqı shetinde altın reńli jipler kórinedi.'],
   [.53,.48,2.5,'Across the gap','Between the two bright arcs, faint strands run almost vertically through the star field.','Eki doǵa arasında','Eki jarqın doǵa arasında ázzi jipler juldızlar arasınan tikke jaqın sozıladı.'],
   [.79,.55,2.35,'The right arc','On the opposite side, the rim splits into luminous threads. Look for the narrow blue line along the outside.','Oń doǵa','Qarama-qarsı tárepte doǵa jarqın jiplerge bólinedi. Sırtqı shetindegi jińishke kók sızıqqa qarań.']
  ]},
 'elephant-trunk':{
  name:'Elephant’s Trunk',id:'IC 1396',format:'FITS',
  stops:[
   [.50,.49,1.16,'A ring of light','Start at the golden rim and follow it around the blue opening. Dark clouds interrupt the circle on the left.','Jaqtılıq saqıynası','Kók boslıqtı qorshaǵan altın reńli shetke qarań. Shep tárepte qara bultlar saqıynanı bóledi.'],
   [.405,.405,2.15,'Islands of dust','Small black shapes stand out where the gold gives way to blue.','Shań atawları','Altın reń kók reńge óter jerde kishi qara daqlar anıq kórinedi.'],
   [.502,.593,3.95,'The trunk','Just below centre, a dark column curls at its tip. A thin rim of light outlines the bend.','Pil tumsıǵı','Oraydan sál tómende qara baǵananıń ushı iyiledi. Jińishke jaqtı sızıq onıń shetin kórsetedi.']
  ]},
 'heart-soul':{
  name:'Heart & Soul',id:'IC 1805  /  IC 1848',format:'FITS',
  stops:[
   [.73,.505,1.85,'The Heart','On the right, two golden arcs meet below a scattering of bright stars.','Júrek','Oń tárepte eki altın reńli doǵa jarqın juldızlardıń astında birigedi.'],
   [.51,.49,1.48,'The space between','Follow the faint brown dust between the two nebulae. Stars are visible through the quieter parts of the frame.','Eki túmanlıq arasında','Eki túmanlıq arasındaǵı qońır shańdı baqlań. Aralıqta juldızlar kórinedi.'],
   [.238,.62,2.05,'The Soul','On the left, the lower rim sweeps upward around a blue-grey hollow.','Jan','Shep tárepte tómengi shet kókshil boslıqtı qorshap joqarı qaray iyiledi.']
  ]}
};
const page=document.querySelector('[data-journey]'),keys=Object.keys(fields);
if(!page)return;
const key=page.dataset.journey,field=fields[key],next=keys[(keys.indexOf(key)+1)%keys.length];
if(!field)return;
const preview=!!document.querySelector('#tour-select');
const src=document.getElementById('after-image').getAttribute('src');
const num=n=>String(n+1).padStart(2,'0');
const cyrl=function cyrl(text){const m={a:'а',á:'ә',b:'б',d:'д',e:'е',f:'ф',g:'г',ǵ:'ғ',h:'ҳ',x:'х',ı:'ы',i:'и',j:'ж',k:'к',q:'қ',l:'л',m:'м',n:'н',ń:'ң',o:'о',ó:'ө',p:'п',r:'р',s:'с',t:'т',u:'у',ú:'ү',v:'в',w:'ў',y:'й',z:'з',c:'ц'};return text.split(/(M110|FITS|JPEG|William Optics UltraCat 56|ZWO ASI2600MC AIR|Askar Colour Magic D1|D2)/g).map(p=>/^(M110|FITS|JPEG|William Optics UltraCat 56|ZWO ASI2600MC AIR|Askar Colour Magic D1|D2)$/.test(p)?p:p.replace(/sh|ch|[a-záǵıńóú]/gi,ch=>{const l=ch.toLowerCase(),r=l==='sh'?'ш':l==='ch'?'ч':m[l]||ch;return ch[0]===ch[0].toUpperCase()?r.toUpperCase():r;})).join('');};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobile=matchMedia('(max-width:760px)');
const short=matchMedia('(max-height:490px)');
const links=field.stops.map((_,i)=>'<a href="#view-'+i+'">'+num(i)+'</a>').join('');
const notes=field.stops.map((_,i)=>'<section id="view-'+i+'"><small>'+num(i)+' &nbsp; / &nbsp; 03</small><h3></h3><p></p></section>').join('');
page.classList.toggle('sj-portrait',!!field.portrait);
page.innerHTML=`
 <div class="sj-intro">
  <div class="sj-back"><img alt=""><i></i></div>
  <div class="sj-title"><div><small>QARA QURDIM &nbsp; / &nbsp; ${field.id}</small><h2></h2>
  <a class="sj-down" href="#view-0"></a> <a class="sj-skip" href="#comparison">${field.format} ↔ JPEG</a></div></div>
  <div class="sj-credit"><span>I. URAZOV</span><i></i><span>${num(keys.indexOf(key))} / 04</span></div>
 </div>
 <div class="sj-grid">
  <div class="sj-pin"><div class="sj-box">
    <div class="sj-frame"><img class="sj-photo" alt=""><div class="sj-inset" aria-hidden="true"><img alt=""><i></i></div></div>
    <div class="sj-tabs"><span>${field.id}</span>${links}</div>
  </div></div>
  <div class="sj-text">${notes}</div>
 </div>
 <div class="sj-foot"><a href="#comparison">${field.format} ↔ JPEG ↓</a><a href="${preview?'#'+next:next+'.html?v=journey1'}">${fields[next].name} →</a></div>`;
const get=q=>page.querySelector(q),all=q=>[...page.querySelectorAll(q)];
all('img').forEach(im=>im.src=src);
const intro=get('.sj-intro'),back=get('.sj-back'),cover=get('.sj-back img'),photo=get('.sj-photo'),box=get('.sj-frame'),inset=get('.sj-inset i'),pin=get('.sj-pin');
const chapters=all('.sj-text section'),tabs=all('.sj-tabs a'),title=get('.sj-title>div');
const clamp=t=>Math.max(0,Math.min(1,t));
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
function crop(x,y,z){
 const w=1/z;
 return [Math.max(0,Math.min(1-w,x-w/2)),Math.max(0,Math.min(1-w,y-w/2)),w];
}
function sample(t){
 const i=Math.min(1,Math.floor(t)),p=field.stops[i],q=field.stops[i+1];
 const v=p.slice(0,3).map((a,k)=>a+(q[k]-a)*smooth(t-i));
 return crop(...v);
}
let pending=false,active=-1;
function render(){
 pending=false;
 const flat=reduced.matches||short.matches,h=innerHeight;
 const r=intro.getBoundingClientRect(),size=back.offsetHeight;
 const travel=flat?0:clamp(-r.top/Math.max(1,r.height-size));
 const p=pin.getBoundingClientRect();
 const line=mobile.matches?p.height+(h-p.height)*.43:h*.5;
 const points=chapters.map(el=>{const b=el.getBoundingClientRect();return b.top+b.height/2-line});
 const progress=i=>clamp(-points[i]/Math.max(1,points[i+1]-points[i]));
 const t=progress(0)+progress(1);
 const [x,y,w]=flat?[0,0,1]:sample(t);
 const portrait=field.portrait;
 const scale=1+(portrait?.22:.42)*smooth(travel);
 cover.style.transform='scale('+scale+')';
 title.style.opacity=flat?1:1-smooth((travel-.02)/.57);
 get('.sj-credit i').style.setProperty('--pos',travel*100+'%');
 photo.style.transform='translate('+(-100*x/w)+'%,'+(-100*y/w)+'%) scale('+(1/w)+')';
 inset.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+w*100+'%;height:'+w*100+'%';
 const current=Math.round(t);
 if(active!==current){
  active=current;
  tabs.forEach((a,i)=>a.setAttribute('aria-current',String(i===current)));
  chapters.forEach((el,i)=>el.classList.toggle('sj-active',i===current));
 }
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
function localize(){
 const lang=document.documentElement.lang;
 const kk=lang==='kaa-Latn'||lang==='kaa-Cyrl';
 const label=(en,latin)=>kk?(lang==='kaa-Cyrl'?cyrl(latin):latin):en;
 get('h2').textContent=document.querySelector('main h1').textContent;
 photo.alt=document.getElementById('after-image').alt;
 get('.sj-down').textContent=label('Explore the photograph','Súwretti izertlew')+' ↓';
 chapters.forEach((el,i)=>{
  const row=field.stops[i];
  const heading=label(row[3],row[5]);
  el.querySelector('h3').textContent=heading;
  el.querySelector('p').textContent=label(row[4],row[6]);
  tabs[i].setAttribute('aria-label',num(i)+' · '+heading);
 });
 schedule();
}
localize();
new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
for(const event of ['scroll','resize','pageshow'])addEventListener(event,schedule,{passive:true});
reduced.addEventListener('change',schedule);
if(window.ResizeObserver)new ResizeObserver(schedule).observe(page);
page.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#view-"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||reduced.matches||short.matches)return;
 e.preventDefault();
 const b=document.querySelector(a.hash).getBoundingClientRect(),ph=pin.offsetHeight;
 const line=mobile.matches?ph+(innerHeight-ph)*.43:innerHeight*.5;
 window.scrollTo({top:scrollY+b.top+b.height/2-line,behavior:'smooth'});
});
})();
