(function(){
const deck=document.getElementById('mhdeck');if(!deck)return;
const P=[...deck.querySelectorAll('.mh-phone')],dots=[...document.querySelectorAll('#mhdots i')],R=document.documentElement.style;
const C=[['48.2K','1,204'],['96.7K','2,580']];let idx=0,timer;
function fit(){if(innerWidth<=700){R.setProperty('--k',Math.max(.5,Math.min(.72,innerWidth*.5/300)).toFixed(3));return;}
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
