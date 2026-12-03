{
const $=id=>document.getElementById(id),D=document.documentElement,nav=$("nav"),svg=$("tdsvg"),btn=$("tdb"),panel=$("tdp"),inner=panel.firstElementChild;
const bodyR=$("tdbody"),tearP=$("tdtear");
const phone=matchMedia("(max-width:900px)"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rad=d=>d*Math.PI/180,n2=n=>Math.round(n*100)/100;
const H=56,RR=28;
/* The versions. Each one is the same idea: the pill lets go, thins, and swells into the button.
   g gap between pill and button, al where the line leaves the pill, ph where it lands on the button (degrees up from the centre line),
   t half the thickness of the thinnest point, at where that point sits along the join, fl length of a straight thread,
   b1 b2 how long the line stays flat either side of the thinnest point */
const V=[
 {n:"The one you saw",g:20,al:25,ph:56,t:4.8,at:.3,old:1},
 {n:"Fine point",g:22,al:26,ph:62,t:1.8,at:.27,fl:0,b1:.6,b2:.6},
 {n:"Long drop",g:30,al:27,ph:66,t:2.8,at:.22,fl:0,b1:.6,b2:.6},
 {n:"Soft bridge",g:18,al:34,ph:58,t:8.5,at:.38,fl:0,b1:.46,b2:.48},
 {n:"One pour",g:16,al:62,ph:62,t:11.5,at:.5,fl:0,b1:.5,b2:.5},
 {n:"Close",g:8,al:42,ph:42,t:10,at:.5,fl:0,b1:.5,b2:.5}
];
let vi=(+new URLSearchParams(location.search).get("v")||1)-1;if(!V[vi])vi=0;
let v=V[vi],gap=v.g,open=false,G=null;

/* springs: every moving part is one of these, so it can be caught and turned round mid-flight */
const mk=(k,c)=>({x:0,v:0,t:0,k,c});
const S={o:mk(230,24),e:mk(900,40),i:mk(120,14)};
const all=[S.o,S.e,S.i];
let raf=0,last=0;
const tick=now=>{raf=0;const dt=Math.min(.034,Math.max(.001,(now-last)/1000));last=now;let busy=false;
 for(const s of all){if(still){s.x=s.t;s.v=0;continue}
  for(let n=0;n<4;n++){s.v+=(-s.k*(s.x-s.t)-s.c*s.v)*dt/4;s.x+=s.v*dt/4}
  if(Math.abs(s.x-s.t)<.0004&&Math.abs(s.v)<.004){s.x=s.t;s.v=0}else busy=true}
 draw();if(busy)raf=requestAnimationFrame(tick);else size()};
const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const to=(s,t)=>{s.t=t;go()};
const T=[],later=(fn,ms)=>T.push(setTimeout(fn,still?0:ms)),clearT=()=>{T.forEach(clearTimeout);T.length=0};

/* the shape */
const A=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
const rect=(el,x,y,w,h,r)=>A(el,{x:n2(x),y:n2(y),width:n2(Math.max(0,w)),height:n2(Math.max(0,h)),rx:n2(Math.max(0,r))});
const P=(...a)=>a.map(n2).join(" ");
/* pill end, join and button. p runs from 0 (a drop on its join) to 1 (drop and pill are one bar).
   Where the line meets a circle it leaves with the circle's own bend, so the eye finds no corner. */
const tear=(xe,cx,r,p,v,e)=>{const cy=RR,al=lerp(rad(v.al),Math.PI/2,p),ph=lerp(rad(v.ph),Math.PI/2,p),t=lerp(v.t+2*e,r,p);
 const sa=Math.sin(al),ca=Math.cos(al),sp=Math.sin(ph),cp=Math.cos(ph);
 const qx=xe-RR+RR*ca,qy=RR*sa,px=cx-r*cp,py=r*sp,span=px-qx;
 if(span<1)return "M"+P(cx-r,cy)+"a"+P(r,r,0,1,1,2*r,0)+"a"+P(r,r,0,1,1,-2*r,0)+"Z";
 let n1,n2x,a1,b1,a2,b2;
 if(v.old){n1=n2x=qx+span*lerp(.3,.5,p);const f=n1-qx,g=px-n1;
  a1=Math.min(f*.55,Math.max(0,(qy-t)/Math.max(.2,ca))*.9+f*.5*p);b1=f*.6;b2=g*.55;a2=g*.4}
 else{const fl=Math.min(v.fl*(1-p),span*.6),free=span-fl;n1=qx+free*lerp(v.at,.5,p);n2x=n1+fl;const f=n1-qx,g=px-n2x;
  b1=f*v.b1;b2=g*v.b2;
  const X=sa*(t-qy)+ca*(n1-b1-qx),room=Math.max(0,(qy-t)/Math.max(.12,ca));
  a1=X<0?Math.min(Math.sqrt(-2/3*RR*X),room*.96):Math.min(room*.88,f*.55+f*.4*p);
  const Y=(g-b2)*cp-(py-t)*sp,up=Math.max(0,(py-t)/Math.max(.12,cp));
  a2=Y<0?Math.min(Math.sqrt(-2/3*r*Y),up*.96,g*1.05/Math.max(.3,sp)):g*.4}
 const top=y=>cy-y,bot=y=>cy+y;
 const half=(s)=>{const y=s<0?top:bot,k=s; /* s=-1 top edge left to right, s=1 bottom edge right to left */
  return s<0
   ?"C"+P(qx+sa*a1,y(qy-ca*a1),n1-b1,y(t),n1,y(t))+(n2x>n1+.01?"L"+P(n2x,y(t)):"")+"C"+P(n2x+b2,y(t),px-sp*a2,y(py-cp*a2),px,y(py))
   :"C"+P(px-sp*a2,y(py-cp*a2),n2x+b2,y(t),n2x,y(t))+(n2x>n1+.01?"L"+P(n1,y(t)):"")+"C"+P(n1-b1,y(t),qx+sa*a1,y(qy-ca*a1),qx,y(qy))};
 return "M"+P(qx,cy-qy)+half(-1)+"A"+P(r,r,0,1,1,px,cy+py)+half(1)+"Z"};

const size=()=>{if(!G)return;const live=open||S.o.x>.004||S.o.t>0;
 /* the drawing layer is exactly as wide as the screen, so it can never make the page slide sideways */
 const x0=-G.nl,w=G.vw,y0=-Math.min(30,G.nt),h=(live?H+G.Hp+60:90)-y0;
 if(svg._k===x0+"|"+w+"|"+h+"|"+y0)return;svg._k=x0+"|"+w+"|"+h+"|"+y0;
 svg.style.left=n2(x0)+"px";svg.style.top=n2(y0)+"px";svg.style.width=w+"px";svg.style.height=h+"px";svg.setAttribute("viewBox",n2(x0)+" "+n2(y0)+" "+w+" "+h)};
const measure=()=>{if(!phone.matches){D.classList.remove("td-on");G=null;return}
 /* a long join gives way on a narrow screen so the pill never has to shrink */
 const vw=D.clientWidth;gap=Math.max(8,Math.min(v.g,vw-300));D.style.setProperty("--tg",gap+"px");
 const W0=nav.offsetWidth;if(!W0)return;const Gw=W0+gap+2*RR,Wc=Math.min(vw-24,430),a=Math.max(0,(Wc-Gw)/2);
 nav.style.setProperty("--pl",-a+"px");nav.style.setProperty("--pw",Wc+"px");
 const nr=nav.getBoundingClientRect();
 G={W0,cx:W0+gap+RR,Wc,a,Hp:inner.offsetHeight,nl:nr.left,nt:nr.top,vw};
 D.classList.add("td-on");size();draw()};

const draw=()=>{if(!G)return;const {W0,cx,a,Hp}=G,o=S.o.x,e=S.e.x,i=S.i.x;
 const dx=lerp(W0-RR,cx,i)-2.5*e,rd=RR*(1-.06*e),p=Math.max(cl(1-i*1.25),cl(o/.42)),q=Math.max(0,(o-.42)/.58);
 if(q>0)rect(bodyR,-a*q,0,cx+RR+2*a*q,H+Hp*q,RR);else rect(bodyR,0,0,W0,H,RR);
 tearP.setAttribute("d",tear(W0,dx,rd,p,v,e));
 const st=nav.style;st.setProperty("--sx",n2(a*q)+"px");st.setProperty("--k",n2(cl(o)));st.setProperty("--e",n2(e));st.setProperty("--bx",n2(dx-cx)+"px");st.setProperty("--io",n2(cl(i*1.6-.2)));
 if(q>.004){st.setProperty("--py",H+"px");panel.style.clipPath="inset(0 0 "+n2(Hp*(1-cl(q)))+"px 0)";panel.style.visibility="visible"}
 else panel.style.visibility="hidden"};

const setOpen=s=>{if(open===s)return;open=s;clearT();S.i.t=1;D.classList.toggle("td-open",s);btn.setAttribute("aria-expanded",s);D.style.overflow=s?"hidden":"";size();to(S.o,s?1:0)};
btn.addEventListener("pointerdown",()=>to(S.e,1));
["pointerup","pointerleave","pointercancel"].forEach(t=>btn.addEventListener(t,()=>to(S.e,0)));
btn.addEventListener("click",()=>setOpen(!open));
document.addEventListener("click",e=>{if(open&&(e.target.closest("[data-td]")||!e.target.closest("#nav")))setOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){setOpen(false);btn.focus()}});

/* the switcher */
const sw=document.querySelectorAll(".td-switch button");
const setV=n=>{setOpen(false);clearT();all.forEach(s=>{s.x=s.t=0;s.v=0});vi=n;v=V[n];
 $("tdname").textContent=v.n;$("tdnum").textContent="Teardrop "+(n+1)+" of "+V.length;sw.forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v===n));
 history.replaceState(null,"","?v="+(n+1)+location.hash);measure();later(()=>to(S.i,1),350)};
sw.forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();setV(+b.dataset.v)}));
new ResizeObserver(measure).observe(nav);addEventListener("resize",measure);phone.addEventListener("change",measure);document.fonts.ready.then(measure);
setV(vi);
window.tdDebug={S,V,draw,size,measure,set:(n,o)=>{Object.assign(V[n],o);if(n===vi)measure()},pose:o=>{clearT();Object.assign(S.i,{x:1,t:1,v:0});for(const k in o){S[k].x=S[k].t=o[k];S[k].v=0}open=true;size();open=false;draw()}};
}
