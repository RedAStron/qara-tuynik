/* QARA QURDIM appearance. No media processing, network calls or observers. */
(()=>{'use strict';
const root=document.documentElement,key='qara-theme';
// Refresh the shared stylesheet without editing every journal HTML file.
const themeCSS=document.querySelector('link[rel="stylesheet"][href*="qara-theme.css"]');
if(themeCSS){const url=new URL(themeCSS.href);url.searchParams.set('v','20261021-editorial1');if(themeCSS.href!==url.href)themeCSS.href=url.href;}
let theme='dark';try{if(localStorage.getItem(key)==='solarized-light')theme='solarized-light';}catch{}
root.dataset.qaraTheme=theme;
function init(){
 const originalMeta=document.querySelector('meta[name="theme-color"]');
 const oldColor=originalMeta?.content||'#050608';
 const meta=originalMeta||Object.assign(document.createElement('meta'),{name:'theme-color'});
 if(!originalMeta)document.head.append(meta);
 const page=location.pathname.split('/').pop()||'index.html';
 // Preserve light typography over intentionally dark photographic/canvas scenes.
 const zones={
 'index.html':'.hero,body > header,#fallback',
 'cinema.html':'main,.welcome,body > header,.controls',
 'journal06.html':'.hero,.topbar,.epilogue,.image-full,.film-caption',
 'journal07.html':'.hero,.closing',
 'journal08.html':'.awakening,.cosmic-stage,.topbar,.finale',
 'journal09.html':'.hero',
 'journal11.html':'.hero',
 'journal12.html':'.hero',
 'journal13.html':'.opening,.masthead',
 'journal14.html':'.hero',
 'journal15.html':'.hero',
 };
 const selectors=[zones[page],'.star-map,.photo-stage,.sky-viewport,.sky-tags,.compare .tag,.image-stage,.view-frame,.horizon-scene'].filter(Boolean).join(',');
 document.querySelectorAll(selectors).forEach(el=>el.classList.add('qt-dark-zone'));
 // Headers positioned over dark hero artwork keep their original contrast.
 const head=document.querySelector('body > header');
 if(head&&['absolute','fixed'].includes(getComputedStyle(head).position))head.classList.add('qt-dark-zone');
 const button=document.createElement('button');button.type='button';button.id='qara-theme-toggle';
 button.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg><span></span>';
 function apply(next,persist){theme=next;root.dataset.qaraTheme=theme;const light=theme==='solarized-light';button.setAttribute('aria-pressed',String(light));button.setAttribute('aria-label','Solarized Light');const tr=window.qaraTranslate||((s)=>s);button.title=tr(light?'Switch to original dark theme':'Switch to Solarized Light');button.querySelector('span').textContent=tr(light?'Dark theme':'Solarized Light');meta.content=light?'#fdf6e3':oldColor;if(persist)try{localStorage.setItem(key,theme);}catch{}}
 button.addEventListener('click',()=>apply(theme==='dark'?'solarized-light':'dark',true));
 document.addEventListener('change',e=>{if(['site-language','language'].includes(e.target.id))apply(theme,false);});
 document.body.append(button);apply(theme,false);
 window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue==='solarized-light'?'solarized-light':'dark',false);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Qara Qurdim — wheel easing on ordinary document pages. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(any-pointer: fine)');
  let frame = 0, dest = 0, last = 0, time = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function limit(y) {
    return Math.max(0, Math.min(document.scrollingElement.scrollHeight - innerHeight, y));
  }
  function tick(now) {
    frame = 0;
    if (Math.abs(scrollY-last)>1 || reduced.matches || document.hidden) return;
    dest = limit(dest);
    const dt = Math.max(4, Math.min(60, now-time));
    time = now;
    const distance = dest-last;
    const next = Math.abs(distance)<1 ? dest : last + distance*(1-Math.exp(-dt/82));
    window.scrollTo({top:next, left:scrollX, behavior:'instant'});
    last = next;
    if (next!==dest && Math.abs(scrollY-next)<=1) frame = requestAnimationFrame(tick);
  }
  function wheel(e) {
    if (!document.scrollingElement || reduced.matches || !fine.matches ||
        e.defaultPrevented || !e.cancelable || e.ctrlKey || e.metaKey || e.altKey ||
        e.shiftKey || !e.deltaY || Math.abs(e.deltaX)>=Math.abs(e.deltaY) ||
        document.fullscreenElement || document.querySelector('dialog[open],.hero.immersive')) {
      cancel(); return;
    }
    const root = document.documentElement;
    if ([root,document.body].some(el=>/hidden|clip/.test(getComputedStyle(el).overflowY))) {
      cancel(); return;
    }
    for (const el of e.composedPath()) {
      if (el===document.body || el===root) break;
      if (!(el instanceof Element)) continue;
      if (el.matches('select,input,textarea,video[controls],audio,[contenteditable],[role="slider"],[role="dialog"],[data-native-scroll]') ||
          (el.scrollHeight>el.clientHeight+1 && /auto|scroll/.test(getComputedStyle(el).overflowY))) {
        cancel(); return;
      }
    }
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    if (frame && (Math.abs(scrollY-last)>1 || delta*(dest-last)<0)) cancel();
    const target=limit((frame?dest:scrollY)+delta);
    if (!frame && target===scrollY) return;
    e.preventDefault();
    dest=target;
    if (!frame) {
      last=scrollY;
      time=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  window.addEventListener('wheel',wheel,{passive:false});
  for (const type of ['touchstart','pointerdown','keydown','hashchange','pagehide','resize','blur']) {
    window.addEventListener(type,cancel,{capture:true,passive:true});
  }
})();
