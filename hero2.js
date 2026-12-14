(function(){
const deck=document.getElementById('mhdeck');if(!deck)return;
const P=[...deck.querySelectorAll('.mh-phone')],dots=[...document.querySelectorAll('#mhdots i')],R=document.documentElement.style;
const C=[['48.2K','1,204'],['96.7K','2,580']];let idx=0,timer;
let vh0=0,vw0=0;
function fitPhone(){/* phones: the whole hero, scalloped edge included, fits the space the browser leaves */
 if(innerWidth!==vw0){vw0=innerWidth;vh0=innerHeight;}else vh0=Math.min(vh0,innerHeight);
 const H=document.documentElement,box=document.querySelector('#top .mh'),inn=document.querySelector('.mh-in'),txt=document.querySelector('.mh-txt');if(!box||!inn||!txt)return;
 H.classList.toggle('mh-s',vh0<760);
 const top=box.getBoundingClientRect().top+scrollY,mhh=Math.max(420,vh0-top-10);R.setProperty('--mhh',mhh+'px');
 const cs=getComputedStyle(inn),rest=txt.offsetHeight+parseFloat(cs.rowGap||cs.gap||0)+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
 R.setProperty('--k',Math.max(.32,Math.min(.72,innerWidth*.5/300,(mhh-rest)/620)).toFixed(3));}
function fit(){if(innerWidth<=700){fitPhone();return;}document.documentElement.classList.remove('mh-s');R.removeProperty('--mhh');
 const st=document.querySelector('.mh-stage'),tb=document.getElementById('tabs');if(!st||!tb)return;
 for(let i=0;i<3;i++){const a=st.getBoundingClientRect(),t=tb.getBoundingClientRect();if(!t.height)return;
  const over=t.bottom+scrollY+10-innerHeight,k=Math.max(.35,Math.min(1,(a.height-over)/620));R.setProperty('--k',k.toFixed(3));}}
fit();addEventListener('load',fit);addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
function go(dir){const n=(idx+1)%2,cur=P[idx],nx=P[n];
 nx.style.transition='none';nx.className='mh-phone '+(dir>0?'nxt':'prv');void nx.offsetWidth;nx.style.transition='';
 cur.className='mh-phone '+(dir>0?'prv':'nxt');nx.className='mh-phone cur';
 const v=nx.querySelector('video');try{v.currentTime=0;const p=v.play();if(p)p.catch(()=>{});}catch(e){}
 idx=n;dots.forEach((d,k)=>d.classList.toggle('on',k===idx));
 document.querySelectorAll('.mh-fl').forEach((f,i)=>{f.classList.remove('pop');void f.offsetWidth;setTimeout(()=>{f.classList.add('pop');setTimeout(()=>f.classList.remove('pop'),750);},120+i*70);});
 setTimeout(()=>{document.getElementById('mhcl').textContent=C[idx][0];document.getElementById('mhcc').textContent=C[idx][1];},350);
 clearTimeout(timer);timer=setTimeout(()=>go(1),6000);}
timer=setTimeout(()=>go(1),6000);
let x0=null;deck.addEventListener('pointerdown',e=>{x0=e.clientX;});
addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1);});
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
