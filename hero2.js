(function(){
const deck=document.getElementById('mhdeck');if(!deck)return;
const P=[...deck.querySelectorAll('.mh-phone')],dots=[...document.querySelectorAll('#mhdots i')],R=document.documentElement.style;
let idx=0,timer;
let vh0=0,vw0=0;
function fitPhone(){/* phones: the whole hero, scalloped edge included, fits the space the browser leaves */
 if(innerWidth!==vw0){vw0=innerWidth;vh0=innerHeight;}else if(innerHeight>vh0&&scrollY<=2)vh0=innerHeight;/* Safari shows a taller bar while loading: grow back once it shrinks, only at the top so nothing jumps mid-scroll */
 const H=document.documentElement,box=document.querySelector('#top .mh'),inn=document.querySelector('.mh-in'),txt=document.querySelector('.mh-txt');if(!box||!inn||!txt)return;
 H.classList.toggle('mh-s',vh0<760);
 const top=box.getBoundingClientRect().top+scrollY,mhh=Math.max(420,vh0-top-10);R.setProperty('--mhh',mhh+'px');
 const cs=getComputedStyle(inn),rest=txt.offsetHeight+parseFloat(cs.rowGap||cs.gap||0)+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
 R.setProperty('--k',Math.max(.32,Math.min(.72,innerWidth*.5/300,(mhh-rest)/620)).toFixed(3));}
const DSK=matchMedia('(min-width:1200px) and (hover:hover) and (pointer:fine)'),SE=.515;/* SE: how far a side phone reaches past the main one, as a share of its width */
function room(st){/* tablets: the widest main phone that leaves room for both side phones between the text and the edge of the pink box */
 const box=document.querySelector('#top .mh'),txt=document.querySelector('.mh-txt');if(!box||!txt)return 1;
 const rg=document.createRange();rg.selectNodeContents(txt);let L=0;for(const r of rg.getClientRects())if(r.width&&r.right>L)L=r.right;
 const b=box.getBoundingClientRect(),S=b.right-14-(L+22);let W=st.offsetWidth;
 for(let i=0;i<4;i++)W=Math.min(st.offsetWidth,S/(1+2*SE));
 return {k:W/300,lo:L+22,hi:b.right-14};}
function fit(){if(innerWidth<=700){fitPhone();return;}document.documentElement.classList.remove('mh-s');R.removeProperty('--mhh');
 if(innerWidth<=1199){R.setProperty('--mhx','0px');R.setProperty('--k',Math.min(.82,Math.max(.6,innerHeight*.5/620)).toFixed(3));return;}/* tablets: stacked, phone under the text */
 const st=document.querySelector('.mh-stage'),tb=document.getElementById('tabs');if(!st||!tb)return;
 const T=!DSK.matches;R.setProperty('--mhx','0px');
 for(let i=0;i<(T?6:3);i++){const a=st.getBoundingClientRect(),t=tb.getBoundingClientRect();if(!t.height)return;
  const over=t.bottom+scrollY+10-innerHeight;let k=Math.max(.35,Math.min(1,(a.height-over)/620));
  if(T)k=Math.max(.3,Math.min(k,room(st).k));
  R.setProperty('--k',k.toFixed(3));}
 if(T){const r=room(st),a=st.getBoundingClientRect(),g=SE*a.width,c=(a.left+a.right)/2,want=Math.min(Math.max(c,r.lo+g+a.width/2),r.hi-g-a.width/2);R.setProperty('--mhx',Math.round(want-c)+'px');}}
fit();addEventListener('load',()=>{fit();setTimeout(fit,400);setTimeout(fit,1200);});addEventListener('resize',fit);addEventListener('pageshow',fit);addEventListener('scroll',()=>{if(scrollY<=2&&innerWidth<=700&&innerHeight>vh0)fit();},{passive:true});if(document.fonts)document.fonts.ready.then(fit);
const N=P.length,stage=document.querySelector('.mh-stage'),cl=document.getElementById('mhcl'),cc=document.getElementById('mhcc');
function vid(i){return P[i].querySelector('video');}
function warm(i){const v=vid(i);if(v&&v.preload!=='auto'){v.preload='auto';try{v.load();}catch(e){}}}
function play(i){const v=vid(i);if(!v)return;warm(i);try{v.currentTime=0;const p=v.play();if(p)p.catch(()=>{});}catch(e){}}
let fA,fB;const FL=[...document.querySelectorAll('.mh-fl')];
function cards(t,nx){clearTimeout(fA);clearTimeout(fB);FL.forEach(f=>{f.firstElementChild.style.transitionDelay='0s';});stage.classList.add('mh-out');
 fA=setTimeout(()=>{stage.dataset.t=t;if(nx.dataset.l){cl.textContent=nx.dataset.l;cc.textContent=nx.dataset.c;}},260);
 fB=setTimeout(()=>{let k=0;FL.forEach(f=>{if(getComputedStyle(f).visibility!=='hidden'&&getComputedStyle(f).display!=='none')f.firstElementChild.style.transitionDelay=(k++*90)+'ms';});stage.classList.remove('mh-out');},680);}
function place(){P.forEach((p,i)=>{let d=((i-idx)%N+N)%N;if(d>N/2)d-=N;const v=String(Math.max(-2,Math.min(2,d)));if(p.dataset.p!==v)p.dataset.p=v;});}/* desktop: previous and next phones sit either side */
function go(dir){const n=(idx+dir+N)%N,cur=P[idx],nx=P[n],old=idx;
 nx.style.transition='none';nx.className='mh-phone '+(dir>0?'nxt':'prv');void nx.offsetWidth;nx.style.transition='';
 cur.className='mh-phone '+(dir>0?'prv':'nxt');nx.className='mh-phone cur';
 play(n);setTimeout(()=>{const v=vid(old);if(v&&old!==idx)v.pause();},1200);
 idx=n;dots.forEach((d,k)=>d.classList.toggle('on',k===idx));place();
 const t=nx.dataset.t;cards(t,nx);
 warm((n+1)%N);
 clearTimeout(timer);timer=setTimeout(()=>go(1),t==='post'?3500:(+nx.dataset.dur||6500));}/* posts rest 2.5s once they have slid in (about 1s) */
/* phones: show the arrows for 3 seconds when the page opens */
const AL=stage.querySelector('.mh-arr-l'),AR=stage.querySelector('.mh-arr-r');let hA,hB;
function hint(){if(!AL||innerWidth>700)return;clearTimeout(hA);clearTimeout(hB);stage.classList.remove('mh-hint');hA=setTimeout(()=>stage.classList.add('mh-hint'),500);hB=setTimeout(()=>stage.classList.remove('mh-hint'),3500);}
if(AL){AL.addEventListener('click',()=>go(-1));AR.addEventListener('click',()=>go(1));hint();addEventListener('pageshow',e=>{if(e.persisted)hint();});}
place();play(0);timer=setTimeout(()=>go(1),6500);warm(1);
deck.addEventListener('click',e=>{if(moved)return;const ph=e.target.closest('.mh-phone');if(!ph)return;if(ph.dataset.p==='1')go(1);else if(ph.dataset.p==='-1')go(-1);});
/* trackpad: a sideways two-finger swipe moves one slide per gesture */
let wAcc=0,wLast=0,wLock=0;stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const now=performance.now();
 if(now<wLock){wLock=Math.max(wLock,now+220);wLast=now;return;}if(now-wLast>300)wAcc=0;wLast=now;wAcc+=e.deltaX;
 if(Math.abs(wAcc)>45){go(wAcc>0?1:-1);wAcc=0;wLock=now+650;}},{passive:false});
let x0=null;stage.addEventListener('dragstart',e=>e.preventDefault());let moved=false;stage.addEventListener('pointerdown',e=>{x0=e.clientX;moved=false;});stage.addEventListener('pointercancel',()=>{x0=null;});
addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;moved=Math.abs(dx)>6;if(Math.abs(dx)>40)go(dx<0?1:-1);});
})();
/* Phones: hide the menu while the filter bar is stuck to the top of the Work section */
(function(){
const f=document.querySelector('#work .filters'),tb=document.getElementById('tabs'),H=document.documentElement,q=matchMedia('(max-width:700px)');if(!f)return;
let raf=0;
function check(){raf=0;let on=false;
 const mb=document.getElementById('tdb');if(q.matches&&!(mb&&mb.getAttribute('aria-expanded')==='true')){const top=parseFloat(getComputedStyle(f).top)||0,r=f.getBoundingClientRect();on=Math.abs(r.top-top)<1.5&&scrollY>50;}
 H.classList.toggle('wk-on',on);}
const ask=()=>{if(!raf)raf=requestAnimationFrame(check)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);q.addEventListener&&q.addEventListener('change',ask);check();
/* picking a filter while the bar is stuck: go back to the start of the results */
if(tb)tb.addEventListener('click',e=>{if(!e.target.closest('button')||!H.classList.contains('wk-on'))return;
 const w=f.parentElement.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(f).top)||0);
 requestAnimationFrame(()=>scrollTo({top:w,behavior:'smooth'}));});
})();
