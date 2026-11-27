const root=document.documentElement;
root.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sysDark=matchMedia('(prefers-color-scheme: dark)');

// theme
let saved=null; try{saved=localStorage.getItem('awf-theme')}catch(e){}
if(saved) root.setAttribute('data-theme',saved);
const isDark=()=>root.getAttribute('data-theme')?root.getAttribute('data-theme')==='dark':sysDark.matches;
const syncTheme=()=>root.classList.toggle('is-dark',isDark());
syncTheme(); sysDark.addEventListener('change',syncTheme);
document.getElementById('tog').addEventListener('click',()=>{
  const next=isDark()?'light':'dark'; root.setAttribute('data-theme',next); syncTheme();
  try{localStorage.setItem('awf-theme',next)}catch(e){}
});


// name sheen, once on load and once per hover
const nameEl=document.querySelector('.name');let shBusy=false;
function sheen(){if(reduce||shBusy)return;shBusy=true;nameEl.classList.remove('go');void nameEl.offsetWidth;nameEl.classList.add('go');setTimeout(()=>{shBusy=false},1500)}
document.fonts.ready.then(()=>setTimeout(sheen,400));
nameEl.addEventListener('mouseenter',sheen);

// stats
const I={
 clock:'<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"><circle cx="128" cy="136" r="88"/><path d="M128 136V88M104 16h48"/></svg>',
 file:'<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8Z"/><path d="M152 32v56h56"/></svg>',
 match:'<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><circle cx="80" cy="96" r="32"/><circle cx="184" cy="160" r="32"/><path d="M108 112l48 32"/></svg>',
 globe:'<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"><circle cx="128" cy="128" r="96"/><path d="M32 128h192M128 32c-24 26-36 58-36 96s12 70 36 96c24-26 36-58 36-96s-12-70-36-96Z"/></svg>'};
const S=[['acc','clock',92,'%','Less time per insurance cost review','45m','3.5m',7.8],['acc4','file',81,'%','Faster medical file preparation','210m','39m',18.6],['acc2','match',72,'%','Faster consultant matching, from ready file to match','120m','33m',27.5]];
document.getElementById('stats').innerHTML=S.map(([c,ic,n,suf,l,b,a,w])=>`<div class="stat card reveal" style="--c:var(--${c})"><div class="ic">${I[ic]}</div><div class="v num"><span data-count="${n}">0</span>${suf}</div><div class="body-6 sub">${l}</div><div class="mini caption-5 sub"><div><span>${b}</span><i class="b" style="width:100%"></i></div><div><span>${a}</span><i class="a" style="width:${w}%"></i></div></div></div>`).join('');

// marquee
const tags=['Clinical decision support','PRDs and user stories','AI guardrails','RAG and LLM evaluation','UAT and release planning','Sprint planning','Clinical safety review','User research','Process design','Prototyping'];
const star='<svg viewBox="0 0 256 256" fill="currentColor"><path d="M128 16l22 90 90 22-90 22-22 90-22-90-90-22 90-22Z"/></svg>';
const mq=document.getElementById('marq'); const one=tags.map(t=>`<span class="tagm title-4">${star}${t}</span>`).join(''); mq.innerHTML=one+one;

// reveals
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('#xsteps').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
  const el=e.target,end=+el.dataset.count; if(reduce){el.textContent=end.toLocaleString('en-US');return}
  const t0=performance.now(),d=1400; const tick=t=>{const p=Math.min(1,(t-t0)/d),k=1-Math.pow(1-p,4);el.textContent=Math.round(end*k).toLocaleString('en-US');if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));


// case file loop
const steps=[...document.querySelectorAll('#steps .step')],clock=document.getElementById('clock'),marks=[8,21,34,39];
function run(){steps.forEach(s=>s.classList.remove('on'));clock.textContent='0';steps.forEach((s,i)=>setTimeout(()=>{s.classList.add('on');clock.textContent=marks[i]},600+i*900))}
if(reduce){steps.forEach(s=>s.classList.add('on'));clock.textContent='39'}else{run();setInterval(run,6200)}

// method words light up once
const mh=document.getElementById('mH');
mh.innerHTML=mh.textContent.split(' ').map(w=>`<span class="w${/^work\.$/.test(w)?' acc':''}">${w}</span>`).join(' ');
const words=[...mh.querySelectorAll('.w')];
const wio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;wio.unobserve(e.target);words.forEach((w,i)=>setTimeout(()=>w.classList.add('lit'),reduce?0:i*110))}),{threshold:.4});
wio.observe(mh);

// Cairo local time, once a minute
const cairo=document.getElementById('cairo');
function cclock(){try{cairo.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Cairo'}).format(new Date())}catch(e){}}
cclock(); setInterval(cclock,60000);

// scroll driven effects, one rAF per frame
const s1=document.getElementById('s1'),photo=document.getElementById('photo');
const clamp=v=>Math.min(1,Math.max(0,v));
let ticking=false;
function frame(){
  const vh=innerHeight;
  const r1=s1.getBoundingClientRect(); const p1=clamp((vh-r1.top)/(vh*.75)); s1.style.setProperty('--s',(1-p1).toFixed(3));
  if(innerWidth>900) photo.style.translate=`0 ${Math.min(scrollY,800)*-.08}px`;
  ticking=false;
}
if(reduce){document.querySelector('.venn').pauseAnimations();words.forEach(w=>w.classList.add('lit'));s1.style.setProperty('--s',0)}
else{addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});frame()}

// pointer effects on desktop
if(!reduce&&matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.stat,.panel,.x-node,.x-step,.x-org').forEach(el=>{el.classList.add('spot');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})});
  const mock=document.getElementById('mock');
  mock.addEventListener('pointermove',e=>{const r=mock.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;mock.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
  mock.addEventListener('pointerleave',()=>mock.style.transform='');
  document.querySelectorAll('.btn-primary').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
  const par=document.getElementById('par'),name=document.querySelector('.name');let raf=0,mx=0,my=0;
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const x=mx/innerWidth-.5,y=my/innerHeight-.5;
    par.style.transform=`translate(${x*60}px,${y*60}px)`; name.style.transform=`translate(${x*-14}px,${y*-8}px)`;})},{passive:true});
}

// case 01 frame tilt
if(!reduce&&matchMedia('(pointer:fine)').matches){const fr=document.getElementById('frame');
  fr.addEventListener('pointermove',e=>{const r=fr.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;fr.style.transform=`perspective(1200px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`});
  fr.addEventListener('pointerleave',()=>fr.style.transform='');}
