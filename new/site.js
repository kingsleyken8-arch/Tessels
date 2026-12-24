{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const IC={ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',heart:'<path d="M12 20.5s-7.5-4.6-9.2-9.3C1.7 7.9 4 4.5 7.4 4.5c2 0 3.6 1.2 4.6 2.8 1-1.6 2.6-2.8 4.6-2.8 3.4 0 5.7 3.4 4.6 6.7-1.7 4.7-9.2 9.3-9.2 9.3z" fill="currentColor"/>',
 star:'<path d="M12 1 C13 9 15 11 23 12 C15 13 13 15 12 23 C11 15 9 13 1 12 C9 11 11 9 12 1Z" fill="currentColor"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 15.5V6a3 3 0 0 1 3-3h7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 check:'<path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>',
 cam:'<rect x="3" y="6" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="13" r="3.5" fill="currentColor"/>',
 pearl:'<circle cx="6" cy="12" r="3.4" fill="currentColor"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/><circle cx="18" cy="12" r="3.4" fill="currentColor"/>',
 eye:'<path d="M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="15" cy="12" r="3" fill="currentColor"/>',
 ar:'<path d="M5 12h13M12.5 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
 al:'<path d="M19 12H6M11.5 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'};
const svg=(k,s)=>'<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" aria-hidden="true">'+IC[k]+'</svg>';

/* the pills across the hero: what we make, plus a little Prime */
const PILLS=[["Websites","star","--lp"],["AI videos","cam","--violet",1],["Brand identity","heart","--cream"],["Ad images","eye","--mint"],["Run by a chihuahua","heart","--tang"],["Side-eye included","eye","--lilac"],["Paid in treats","pearl","--mp",1]];
const pillRow=PILLS.map(t=>'<span style="background:var('+t[2]+');color:var('+(t[3]?"--cream":"--wine")+')">'+svg(t[1])+t[0]+'</span>').join("");
["m1","m3"].forEach(i=>{if($(i))$(i).innerHTML=pillRow+pillRow+pillRow+pillRow});
const ST=["01_selfie","07_back_to_back","02_confessional","08_heart_cushion","03_kibble","09_in_full_bloom","04_tote","10_tea_time","05_gift_box","11_pedicure","06_the_date","12_big_bow"];
const stRow=ST.map(s=>'<img src="../img/st_'+s+'.webp" alt="">').join("");
if($("m2")&&!$("m2").children.length)$("m2").innerHTML=stRow+stRow;

/* social links */
const SOC=[
["Instagram","https://www.instagram.com/mayaandprime/",'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.2" cy="6.8" r="1.35" fill="currentColor"/>'],
["TikTok","https://www.tiktok.com/@mayaandprime",'<path d="M9.4 11.1a4.2 4.2 0 1 0 4.2 4.2V3c.2 3 2.5 5.1 5.6 5.3" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"/>'],
["Facebook","https://www.facebook.com/profile.php?id=61597016323993",'<path fill="currentColor" d="M13.6 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8.2v3h2.5V21z"/>'],
["YouTube","https://www.youtube.com/@mayaandprime",'<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path fill="currentColor" d="M10 9.2v5.6l4.8-2.8z"/>']];
document.querySelectorAll("[data-soc]").forEach(el=>{el.innerHTML=SOC.map(x=>'<a href="'+x[1]+'" target="_blank" rel="noopener" aria-label="Maya and Prime on '+x[0]+'" title="'+x[0]+'"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">'+x[2]+'</svg></a>').join("")});

/* the phone menu: a pill, a thin join and a drop, drawn as one liquid shape */
if($("tdb")){
const D=document.documentElement,nav=$("nav"),liq=$("tdsvg"),btn=$("tdb"),panel=$("tdp"),inner=panel.firstElementChild,bodyR=$("tdbody"),tearP=$("tdtear");
const phone=matchMedia("(max-width:900px)"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rad=d=>d*Math.PI/180,n2=n=>Math.round(n*100)/100;
/* the join. g gap between pill and button, al where the line leaves the pill and ph where it lands on the button (degrees up from the centre line),
   t half the thickness of the thinnest point, at where that point sits along the join, b1 b2 how long the line stays flat either side of it */
const H=56,RR=28,J={g:20,al:27,ph:64,t:4.4,at:.27,b1:.6,b2:.6};
let gap=J.g,open=false,G=null;
/* springs: every moving part is one of these, so it can be caught and turned round mid-flight */
const mk=(k,c)=>({x:0,v:0,t:0,k,c}),S={o:mk(230,24),e:mk(900,40),i:mk(120,14)},all=[S.o,S.e,S.i];
let raf=0,last=0;
const tick=now=>{raf=0;const dt=Math.min(.034,Math.max(.001,(now-last)/1000));last=now;let busy=false;
 for(const s of all){if(still){s.x=s.t;s.v=0;continue}
  for(let n=0;n<4;n++){s.v+=(-s.k*(s.x-s.t)-s.c*s.v)*dt/4;s.x+=s.v*dt/4}
  if(Math.abs(s.x-s.t)<.0004&&Math.abs(s.v)<.004){s.x=s.t;s.v=0}else busy=true}
 draw();if(busy)raf=requestAnimationFrame(tick);else size()};
const to=(s,t)=>{s.t=t;if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const A=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
const rect=(el,x,y,w,h,r)=>A(el,{x:n2(x),y:n2(y),width:n2(Math.max(0,w)),height:n2(Math.max(0,h)),rx:n2(Math.max(0,r))});
const Q=(...a)=>a.map(n2).join(" ");
/* pill end, join and button. p runs from 0 (a drop on its join) to 1 (drop and pill are one bar).
   Where the line meets the button it arrives with the circle's own bend, so the eye finds no corner. */
const tear=(xe,cx,r,p,e)=>{const cy=RR,al=lerp(rad(J.al),Math.PI/2,p),ph=lerp(rad(J.ph),Math.PI/2,p),t=lerp(J.t+2*e,r,p);
 const sa=Math.sin(al),ca=Math.cos(al),sp=Math.sin(ph),cp=Math.cos(ph),qx=xe-RR+RR*ca,qy=RR*sa,px=cx-r*cp,py=r*sp,span=px-qx;
 if(span<1)return "M"+Q(cx-r,cy)+"a"+Q(r,r,0,1,1,2*r,0)+"a"+Q(r,r,0,1,1,-2*r,0)+"Z";
 const n1=qx+span*lerp(J.at,.5,p),f=n1-qx,g=px-n1,b1=f*J.b1,b2=g*J.b2;
 const X=sa*(t-qy)+ca*(n1-b1-qx),room=Math.max(0,(qy-t)/Math.max(.12,ca)),a1=X<0?Math.min(Math.sqrt(-2/3*RR*X),room*.96):Math.min(room*.88,f*.55+f*.4*p);
 const Y=(g-b2)*cp-(py-t)*sp,up=Math.max(0,(py-t)/Math.max(.12,cp)),a2=Y<0?Math.min(Math.sqrt(-2/3*r*Y),up*.96,g*1.05/Math.max(.3,sp)):g*.4;
 return "M"+Q(qx,cy-qy)+"C"+Q(qx+sa*a1,cy-qy+ca*a1,n1-b1,cy-t,n1,cy-t)+"C"+Q(n1+b2,cy-t,px-sp*a2,cy-py+cp*a2,px,cy-py)
  +"A"+Q(r,r,0,1,1,px,cy+py)+"C"+Q(px-sp*a2,cy+py-cp*a2,n1+b2,cy+t,n1,cy+t)+"C"+Q(n1-b1,cy+t,qx+sa*a1,cy+qy-ca*a1,qx,cy+qy)+"Z"};
/* the drawing layer is exactly as wide as the screen, so it can never make the page slide sideways */
const size=()=>{if(!G)return;const live=open||S.o.x>.004||S.o.t>0,x0=-G.nl,w=G.vw,y0=-Math.min(30,G.nt),h=(live?H+G.Hp+60:90)-y0,k=x0+"|"+w+"|"+h+"|"+y0;
 if(liq._k===k)return;liq._k=k;liq.style.left=n2(x0)+"px";liq.style.top=n2(y0)+"px";liq.style.width=w+"px";liq.style.height=h+"px";liq.setAttribute("viewBox",n2(x0)+" "+n2(y0)+" "+w+" "+h)};
const measure=()=>{if(!phone.matches){D.classList.remove("td-on");G=null;return}
 /* on a very narrow screen the join gives way so the pill never has to shrink */
 const vw=D.clientWidth;gap=Math.max(8,Math.min(J.g,vw-300));D.style.setProperty("--tg",gap+"px");
 const W0=nav.offsetWidth;if(!W0)return;const Wc=Math.min(vw-24,430),a=Math.max(0,(Wc-W0-gap-2*RR)/2),nr=nav.getBoundingClientRect();
 nav.style.setProperty("--pl",-a+"px");nav.style.setProperty("--pw",Wc+"px");
 G={W0,cx:W0+gap+RR,a,Hp:inner.offsetHeight,nl:nr.left-D.getBoundingClientRect().left,nt:Math.max(0,nr.top),vw};D.classList.add("td-on");size();draw()};
const draw=()=>{if(!G)return;const {W0,cx,a,Hp}=G,o=S.o.x,e=S.e.x,i=S.i.x,st=nav.style;
 const dx=lerp(W0-RR,cx,i)-2.5*e,rd=RR*(1-.06*e),p=Math.max(cl(1-i*1.25),cl(o/.42)),q=Math.max(0,(o-.42)/.58);
 if(q>0)rect(bodyR,-a*q,0,cx+RR+2*a*q,H+Hp*q,RR);else rect(bodyR,0,0,W0,H,RR);
 tearP.setAttribute("d",tear(W0,dx,rd,p,e));
 st.setProperty("--sx",n2(a*q)+"px");st.setProperty("--k",n2(cl(o)));st.setProperty("--e",n2(e));st.setProperty("--bx",n2(dx-cx)+"px");st.setProperty("--io",n2(cl(i*1.6-.2)));
 if(q>.004){st.setProperty("--py",H+"px");panel.style.clipPath="inset(0 0 "+n2(Hp*(1-cl(q)))+"px 0)";panel.style.visibility="visible"}else panel.style.visibility="hidden"};
const setOpen=s=>{if(open===s)return;open=s;S.i.t=1;if(s)measure();D.classList.toggle("td-open",s);btn.setAttribute("aria-expanded",s);D.style.overflow=s?"hidden":"";size();to(S.o,s?1:0)};
btn.addEventListener("pointerdown",()=>to(S.e,1));
["pointerup","pointerleave","pointercancel"].forEach(t=>btn.addEventListener(t,()=>to(S.e,0)));
btn.addEventListener("click",()=>setOpen(!open));
document.addEventListener("click",e=>{if(open&&(e.target.closest("[data-td]")||!e.target.closest("#nav")))setOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){setOpen(false);btn.focus()}});
phone.addEventListener("change",()=>{setOpen(false);measure()});addEventListener("pageshow",e=>{if(e.persisted)setOpen(false)});
{const ro=new ResizeObserver(measure);ro.observe(nav);ro.observe(inner)}addEventListener("resize",measure);document.fonts.ready.then(measure);
/* the counts under each link: the homepage works them out, and the contact page remembers them */
try{const tx=JSON.parse(localStorage.getItem("mp-menu2")||"[]");document.querySelectorAll(".td-row:not(.td-home) small").forEach((el,n)=>{if(typeof tx[n]==="string"&&tx[n])el.textContent=tx[n]})}catch(_){}
/* the drop slides out of the pill once the page has settled */
measure();setTimeout(()=>to(S.i,1),still?0:350);
}
/* every enquiry goes to the contact page, with the service ticked and the note filled in */
/* bots fill forms in a blink: anything sent within 3 seconds of the page opening is dropped */
const T0=Date.now(),TOOFAST=()=>Date.now()-T0<3000;
/* Cloudflare's bot check (Turnstile). People see nothing; a small box shows only if Cloudflare is unsure. */
const TSK="0x4AAAAAAG_1miRkkX6DdrAN";
const human=(form,action)=>{const box=document.createElement("div");box.className="tsbox";form.querySelector(".sendrow").before(box);
 let id=null,tok="";const wait=[];const done=t=>{tok=t;wait.splice(0).forEach(f=>f(t))};
 const go=()=>{id=turnstile.render(box,{sitekey:TSK,action,appearance:"interaction-only",callback:done,"expired-callback":()=>{tok=""}})};
 if(window.turnstile)go();else{(window.__ts=window.__ts||[]).push(go);if(!document.getElementById("tsjs")){window.tsReady=()=>window.__ts.splice(0).forEach(f=>f());const s=document.createElement("script");s.id="tsjs";s.async=true;s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=tsReady";document.head.appendChild(s)}}
 return{token:()=>tok?Promise.resolve(tok):new Promise((ok,no)=>{wait.push(ok);setTimeout(()=>no(new Error("check")),20000)}),reset:()=>{tok="";if(id!==null)try{turnstile.reset(id)}catch(_){}}}};
const sendForm=async(d,who,h)=>{try{const ts=await h.token();const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:d._kind,who,ts,subject:d._subject,replyTo:d._replyto,t:Date.now()-T0,hp:"",fields:Object.keys(d).filter(k=>k[0]!=="_"&&k!=="Form").map(k=>[k,d[k]])})});
 const j=await r.json().catch(()=>({}));if(r.ok&&j.ok===true)return}catch(_){}finally{h.reset()}
 throw new Error("not sent")};
const WANT={"Brand Identity":["Ready for a brand people remember?","Tell us about your business. We will create the logo, colours and look that make it instantly yours.","Build your brand"],"Prompts":["Want a prompt made for your brand?","Tell us what you sell and we will write and test a custom prompt around it.","Request a custom prompt"],_:["Like what you see? Let us make yours.","Tell us about your business and what you have in mind. We will take it from there.","Start your project"]};
const cHref=(s,n)=>"contact.html?"+new URLSearchParams(n?{svc:s,note:n}:{svc:s}).toString();

/* questions: on the homepage and the contact page */
const QS=[["What services does Maya & Prime offer?", "We offer AI website design, AI video production, UGC-style videos, virtual influencers, brand identity and social media advertising content."], ["Are your websites really ready within 48 hours?", "Yes! Our AI-powered website development process allows us to deliver websites ready for live deployment within 48 hours, depending on project scope and receipt of required materials."], ["Can you create AI videos and UGC-style content for my brand?", "Yes! We create AI advertisements, product videos, UGC-style content and virtual influencers tailored to your brand."], ["How long does AI video production take?", "Production timelines depend on the video's length, complexity, visual style and project requirements. Short-form videos may take a few days, while more elaborate productions and campaigns may require additional time. We will provide an estimated delivery timeline before production begins."], ["How much do your services cost?", "Pricing depends on your project requirements. Send us an enquiry and we will provide a tailored quote."], ["Who runs Maya & Prime?", "Duh!!! Prime, obviously."]];
if($("qs"))$("qs").innerHTML=QS.map(q=>'<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>').join("");

if($("grid")){
/* the work */
const LOOKS=[["28dea196","Rust beret","Parisian, allegedly. Has never been to Paris."],["75e94146","Pearl glam","The sunglasses are bigger than her head. That is the point."],["f167ed90","Pink ruffles","Dressed for a party she was not invited to. Went anyway."],["3e2d5c25","Red latex","Villain era. Nobody was harmed. Several were judged."],["99db6811","Green bow","The bow is bigger than her, on purpose."],["cbc48429","Lilac tutu","Ballet lessons taken: none. Confidence: enormous."]];
const LOOKG=LOOKS.map(l=>["../img/look_"+l[0]+".jpg",l[1]+". "+l[2]]);
const RUING=[["../img/shoot_crouch.jpg","In full bloom. Two ruffs, one mood."],["../img/shoot_stand.jpg","Twinning, obviously. Matching outfits were her idea."]];
const SETG=[["../img/set_violet.jpg","The violet room"],["../img/set_dark.jpg","The dark room"]];
const VP={k:"vid",src:"../vid/prime.mp4",poster:"../img/v_prime.jpg"},VM={k:"vid",src:"../vid/maya.mp4",poster:"../img/v_maya.jpg"};
const VPF={k:"vid",src:"../vid/perfume.mp4",poster:"../img/vp_perfume.jpg",pv:"../vid/perfume_card.mp4",pp:"../img/vc_perfume.jpg"},VVT={k:"vid",src:"../vid/vitamins.mp4",poster:"../img/vp_vitamins.jpg",pv:"../vid/vitamins_card.mp4",pp:"../img/vc_vitamins.jpg"},VBY={k:"vid",wide:1,src:"../vid/baryons.mp4",poster:"../img/vp_baryons.jpg",pv:"../vid/baryons_card.mp4",pp:"../img/vc_baryons.jpg"},VYU={k:"vid",wide:1,src:"../vid/yuma.mp4",poster:"../img/vp_yuma.jpg",pv:"../vid/yuma_card.mp4",pp:"../img/vc_yuma.jpg"},VWP={k:"vid",src:"../vid/protein.mp4",poster:"../img/vp_protein.jpg",pv:"../vid/protein_card.mp4",pp:"../img/vc_protein.jpg"};
const MAGI="Made on Higgsfield with Magi-2.",SEED="Made on Higgsfield with Seedream.";
const PRM={"stickers": [["The prompt", "Match the attached sticker sheet exactly: the same drawing style, line weight, colours, white borders and the same Maya and Prime, drawn as six new stickers. A sheet of six die-cut stickers arranged with space between them on a plain warm cream background, each sticker a small illustrated scene with a thick clean white border following its outline and a soft drop shadow beneath. Style: loose hand-drawn ink illustration with confident dark oxblood brown ink lines, scratchy cross-hatching for dark hair and dark clothing, and flat spot colour fills in soft peony pink, tangerine orange and deep oxblood, with cream fills for light areas, like a modern lifestyle brand sticker pack. The two characters match the attached references: Maya, a young woman with warm deep brown skin filled in a flat warm brown, very long voluminous dark spiral curls drawn as ink loops, and oversized white sunglasses; Prime, a tiny white smooth-coated chihuahua with huge upright pointed ears with pink insides, a half-lidded side-eye, a small smirk, a tangerine beret and a pearl collar. Sticker one: Maya and Prime stand back to back, Maya with her arms crossed and Prime with her front paws crossed, chins lifted. Sticker two: Prime lounges on a plump peony pink heart-shaped cushion, filing her tiny claws with a nail file, eyes half closed. Sticker three: Maya and Prime peek out of matching giant pleated ruffs in soft peony pink, their faces framed like the centres of two flowers. Sticker four: Prime sips from a tiny peony pink teacup with curls of steam rising, eyes sliding sideways with a knowing smirk. Sticker five: Maya kneels and paints Prime's tiny toenails peony pink while Prime holds her paw out like a queen. Sticker six: Prime strikes a pose in a giant tangerine bow and a long pearl necklace, one front paw lifted. The stickers carry pictures alone, crisp lines, clean flat colour, print-ready illustration."]], "set": [["Step 1: the room", "Vertical straight-on shot of a single vacant designer stool in the middle of a circular broadcast studio, the camera at the height of the seat and facing the back wall squarely, the stool centered in the lower half of the frame with its whole shape visible from the seat to the base plate, open carpet in front of it and clear floor on both sides. The stool is a tall sculptural bar stool shaped like the letter Z, formed from one continuous band of dark espresso bent wood with a fine satin grain: a slim saddle seat on top that dips gently in the middle and lifts at both edges, folding in a tight smooth curve into a long diagonal spine that slopes down and folds again into a flat rectangular base plate resting on the floor. A thin polished chrome rod runs from beneath the seat down through a narrow slot in the diagonal spine and bends into a triangular wire footrest that lands on the base plate, catching bright highlights. The stool is turned at a three-quarter angle so the full Z profile reads clearly, lit softly from the front. Behind it, smooth curved walls in pale lilac gray run plain and clean across the whole width of the frame. Above the walls a continuous cove of violet purple light washes downward, strongest at the top and fading toward the floor. At the top of the frame a dark ceiling of fine black slats curves around the room, holding the lower edge of a large black ceiling disc with concentric rings glowing bright warm white. Plush pale blue gray carpet with a soft brushed texture covers the floor, carrying a faint violet reflection and a soft contact shadow beneath the base plate. The stool sharp and detailed, the wall and ceiling behind it slightly soft, the room quiet, still and tidy. Palette of 60% violet and lilac light, 30% deep black ceiling and dark wood, 10% bright white ring glow and chrome. Soft frontal key light on the stool, gentle falloff, clean modern digital capture, crisp natural detail, photorealistic interior photograph."], ["Step 2: the fluffy stool", "Edit the attached image. CHANGE: replace the Z-shaped wooden stool with a tall black pedestal bar stool. The new stool has a thick round seat cushion covered in plush black long-pile shearling, sitting on a slim glossy black stem that flares in one smooth trumpet curve into a wide round base on the floor. Place it in the same spot on the carpet, centered where the current stool stands, with its seat at the same height as the current seat and the same size in the frame. Soft highlights slide along the glossy stem, and a soft contact shadow sits on the carpet beneath the round base. Plain carpet with the same texture fills the area where the old base plate and chrome footrest stood. PRESERVE EXACTLY: the black ceiling disc with its glowing white rings, the dark slatted ceiling, the band of violet purple light, the smooth lilac curved wall, the pale blue gray carpet with its texture and colour, the lighting, the soft violet tone of the whole room, the camera angle, the framing and the vertical format. Everything apart from the stool stays identical to the attached image."], ["Step 3: no ceiling", "Edit the attached image. CHANGE: take out the black ceiling and the glowing white ring light at the top of the picture completely. In their place, show the smooth lilac curved wall rising all the way to the top edge of the frame. Keep the purple glow as a soft, wide wash of violet light high on the wall, brightest where the band is now and fading gently upward into a deeper violet at the top edge, with a smooth even gradient and soft edges. The upper part of the picture is wall and light only. PRESERVE EXACTLY: the black pedestal stool with its fluffy black seat, its glossy stem, its round base and its shadow, the smooth lilac curved wall below the glow, the pale blue gray carpet with its texture and colour, the lighting on the stool and floor, the soft violet tone of the whole room, the camera angle, the framing and the vertical format. Everything apart from the ceiling area stays identical to the attached image."]], "outfits": [["The prompt", "Three-panel character sheet, one image divided into three equal vertical panels separated by thin light lines, showing the exact same white Chihuahua as the attached reference character sheet in all three panels, her face, head shape, ears, nose, pure white coat and body proportions matching the reference in every detail, only the outfit changed: left panel a full-body front view standing square on all four paws facing the camera, head held level, mouth closed, entire dog from the ear tips to the paws in frame with headroom above and floor visible below, the full spread of the pointed shoulders and peplum inside the panel; center panel the exact same dog seen from directly behind at the same scale and camera distance, same four-paw stance, back of the head toward the camera, the high neck behind the head, the two sharp shoulder points, the panelled back, the angular peplum standing out round the waist, the pointed skirt panels over the hips, and the tail in view; right panel a tight close-up portrait of the same face, head and upper chest only, cropped just below the high neck with the shoulder points at the edges, head turned very slightly, face toward camera behind the sunglasses, calm commanding expression; light gray studio paper backdrop running smoothly across all three panels with a soft even vertical gradient and a subtle contact shadow beneath the paws, wearing a sculpted couture suit in high-gloss scarlet red patent leather with mirror bright highlights: a close standing collar round the throat, two large faceted shoulder pieces rising to sharp points like folded paper, a fitted body covering the chest and back cut in clean geometric panels with raised seams that meet in a V at the chest, long slim sleeves on the front legs down to just above the paws, a wide stiff peplum folded in flat angular planes that juts out round the waist with a sharp point at the front and at each side, and a skirt of long pointed panels flaring out over the hips and hind legs, four small boots in the same glossy red patent, and dramatic angular sunglasses with thick glossy red frames cut in flat sharp facets, long pointed wings sweeping up past the sides of her head, and black mirrored lenses, every individual hair of the white coat visible, fine detail in the crisp folded edges, the raised seams and the bright reflections sliding across the patent surface, true canine anatomy and proportions, soft diffused frontal studio lighting from a large softbox, gentle even falloff, soft open shadows, neutral white balance, lighting consistent across all three panels, shot on a full-frame camera with an 85mm lens, refined editorial pet photography, sharp focus on fur, patent leather and sunglasses, 4K, exactly one dog repeated across the three panels, the reference dog held identical in all three panels, suit, boots and sunglasses identical in all three panels, left and center panels full body from ear tips to paws, center panel a true rear view, right panel a tight face close-up, plain clean backdrop with empty floor."]]};
const P=[
{id:"support-dog",t:"The Emotional Support Dog",c:"AI Videos",tags:["Confessional"],pr:"prompt-maya",m:VM,
 rev:"Maya's best work. She was talking about me. Obviously.",made:["A 4-second confessional in 9:16","Character, location and performance prompts","Her voice, generated with the clip"],w:MAGI},
{id:"logo",t:"The Logo",c:"Brand Identity",tags:["Logo"],m:{k:"logo"},g:[["../img/bb_01.jpg","The main logo, on burgundy"],["../img/bb_05.jpg","Four of the seven colourways"]],
 rev:"My name comes second. We will be discussing this.",made:["A sticker logo with a 3D drop and a cream edge","Seven colourways","Flat versions for small sizes"]},
{id:"prompt-prime",t:"The Confessional, Prime Edition",c:"Prompts",tags:["Video"],price:"$9",m:{k:"pr",bg:"--tang",st:"02_confessional"},res:VP,
 rev:"My best angles, in writing. Use them well.",made:["The video prompt, word for word","The location and character prompts behind it","The settings, and which references to attach"]},
{id:"best-friend",t:"Man's Best Friend",c:"AI Videos",tags:["Confessional"],pr:"prompt-prime",m:VP,
 rev:"One take. I do not do second takes.",made:["A 5-second confessional in 9:16","One line, delivered with a smirk","The same set and stool as every episode"],w:MAGI},
{id:"brand-book",t:"The Brand Book",c:"Brand Identity",tags:["Guidelines"],m:{k:"book",srcs:["../img/bb_01.jpg","../img/bb_06.jpg","../img/bb_11.jpg"]},g:[["../img/bb_06.jpg","Type"],["../img/bb_08.jpg","Colours"],["../img/bb_11.jpg","Prime, in print"],["../img/bb_13.jpg","The photoshoot spread"]],
 rev:"Twenty-four pages. I am on most of them. Fix the rest.",made:["24 pages in 16:9","Logo, colour, type and sticker pages","Wardrobe and photoshoot spreads"]},
{id:"baryons",t:"The Baryons Film",c:"AI Videos",tags:["Brand film"],m:VBY,
 rev:"A whole keynote, and nobody asked me to present.",made:["An 86-second brand film in 16:9","A keynote stage, a presenter and a glowing assistant","Ends on the brand card"]},
{id:"this-website",t:"This Website",c:"Website",about:"The Maya and Prime website, designed and coded by hand",tags:["Design and build"],m:{k:"img",src:"../img/site.jpg",pos:"50% 0%"},
 rev:"A whole website about me. Finally.",made:["One page, filtered by service","Every project opens as its own case","Sparkles that follow the cursor. Prime insisted."],w:"Designed and coded by hand."},
{id:"regency",t:"Regeancy",c:"Website",live:"https://regeancy.framer.website/",tags:["Web design"],m:{k:"img",src:"../img/web/regency_2.jpg",pos:"50% 0%"},g:[["../img/web/regency_2.jpg","Home page"],["../img/web/regency_1.jpg","Pages at a glance"],["../img/web/regency_4.jpg","Strategy section"]],
 made:["A website for a branding agency","Home, case study and services pages","Bold type and real campaign photography"],w:"Designed in Figma, built in Framer."},
{id:"covenant",t:"Covenant",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/covenant.jpg",pos:"50% 0%"},g:[["../img/web/covenant.jpg","Home page"]],
 made:["A website for an AI finance product","A hero built around clear numbers","Clean layout that keeps the message first"],w:"Designed in Figma."},
{id:"goobly",t:"Goobly",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/goobly.jpg",pos:"50% 0%"},g:[["../img/web/goobly.jpg","Home page and sections"]],
 made:["A website for a long-term investing brand","Home page, story and track record sections","Calm type with lime green accents"],w:"Designed in Figma."},
{id:"plumbing",t:"Plumbing & Repair",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/plumbing.jpg",pos:"50% 0%"},g:[["../img/web/plumbing.jpg","Home page hero and services section"]],
 made:["A website for a local plumbing and repair company","Emergency call bar, quote form and service highlights","Warm yellow accents on real job-site photography"],w:"Designed in Figma."},
{id:"velorah",t:"Velorah",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/velorah.jpg",pos:"50% 30%"},g:[["../img/web/velorah.jpg","Home page hero"]],
 made:["A website for a creative studio that builds focus tools","Home page hero with a calm serif headline","A living arch of moss and blue flowers on a clean white page"],w:"Designed in Figma."},
{id:"uav",t:"UAV Website",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/uav.jpg",pos:"50% 50%"},g:[["../img/web/uav.jpg","Home page hero"]],
 made:["A corporate website for a drone developer and manufacturer","Home page hero styled like a live flight camera feed","Deep blue particle art with heading, speed and altitude dials"],w:"Designed in Figma."},
{id:"forma",t:"Forma",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/forma.jpg",pos:"50% 30%"},g:[["../img/web/forma.jpg","Home page hero"]],
 made:["A website for a software and AI studio","Home page hero with a playful folder mascot","Giant type, glass tags and a bright blue sky gradient"],w:"Designed in Figma."},
{id:"tessel",t:"Tessel",c:"Website",live:"https://tussels.netlify.app/",tags:["Web design"],m:{k:"img",src:"../img/web/tessel_1.jpg",pos:"50% 50%"},g:[["../img/web/tessel_1.jpg", "Home page hero, on a laptop"], ["../img/web/tessel_2.jpg", "Home page, on a desktop screen"], ["../img/web/tessel_3.jpg", "Demo form and footer, on a laptop"]],
 made:["A website for an AI automation platform","Light, calm layout with product screens built in code","Shown in mockups made for the launch"],w:"Designed and built in code."},
{id:"huile",t:"Huile",c:"Website",live:"https://kingsleyken8-arch.github.io/Clad/huile/",tags:["Web design"],m:{k:"img",src:"../img/web/huile_01.jpg",pos:"50% 50%"},g:[["../img/web/huile_01.jpg", "Cover"], ["../img/web/huile_03.jpg", "What you get"], ["../img/web/huile_14.jpg", "Customer journey"]],
 made:["A landing page for AI agents that handle calls, notes and numbers","Warm cream and amber palette with an editorial serif","Seventeen sections, from the hero to the closing call"],w:"Designed and built in code."},
{id:"cube",t:"Cube",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/cube.jpg",pos:"50% 0%"},g:[["../img/web/cube.jpg","Home page and product sections"]],
 made:["A product website for a smart bedside clock","Hero, colour options, features and full specs","3D product renders on a clean white layout"],w:"Designed in Figma."},
{id:"spaceion",t:"Spaceion",c:"Website",live:"https://spaceion.framer.ai/",tags:["Web design"],m:{k:"img",src:"../img/web/spaceion_1.jpg",pos:"50% 0%"},g:[["../img/web/spaceion_1.jpg","Home page"],["../img/web/spaceion_2.jpg","About page"]],
 made:["A website for an AI web design product","Home and about pages","Soft lilac gradients with serif headlines"],w:"Designed in Figma."},
{id:"looks",t:"Looks",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/looks.jpg",pos:"50% 50%"},g:[["../img/web/looks.jpg","Home page"]],
 made:["A landing page for an eyewear shop","One product, one headline, one button","Rose and crimson tones with an elegant serif"],w:"Designed in Figma."},
{id:"uniq",t:"UNIQ",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/uniq.jpg",pos:"50% 50%"},g:[["../img/web/uniq.jpg","Home page"]],
 made:["A website for a content marketing agency","A full-screen hero with one bold promise","Blurred motion photography behind clean white type"],w:"Designed in Figma."},
{id:"raveai",t:"Rave.AI",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/raveai_home_01.jpg",pos:"50% 0%"},g:[["../img/web/raveai_home_01.jpg","Home page: Hero"],["../img/web/raveai_home_02.jpg","Home page: Introduction"],["../img/web/raveai_home_03.jpg","Home page: About the studio"],["../img/web/raveai_home_04.jpg","Home page: Client logos"],["../img/web/raveai_home_05.jpg","Home page: Testimonial"],["../img/web/raveai_home_06.jpg","Home page: Services intro"],["../img/web/raveai_home_07.jpg","Home page: Features"],["../img/web/raveai_home_08.jpg","Home page: Our impact"],["../img/web/raveai_home_09.jpg","Home page: Portfolio"],["../img/web/raveai_home_10.jpg","Home page: Health and fitness work"],["../img/web/raveai_home_11.jpg","Home page: Testimonials"],["../img/web/raveai_home_12.jpg","Home page: Pricing"],["../img/web/raveai_home_13.jpg","Home page: Latest works"],["../img/web/raveai_home_14.jpg","Home page: Questions"],["../img/web/raveai_home_15.jpg","Home page: Call to action and footer"],["../img/web/raveai_works_01.jpg","Works page header"],["../img/web/raveai_works_02.jpg","Works, second row"],["../img/web/raveai_works_03.jpg","Works, third row"],["../img/web/raveai_works_04.jpg","Call to action and footer"]],
 made:["A website for a content and search agency","The full home page and works page, section by section","Rich photography on clean black and white pages"],w:"Designed in Figma."},
{id:"raveai-pay",t:"Rave.AI Payments",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/raveai_1.jpg",pos:"50% 50%"},g:[["../img/web/raveai_1.jpg","Hero on desktop"],["../img/web/raveai_2.jpg","Hero on mobile"]],
 made:["A website for a global payments product","Home page hero on desktop and mobile","Bold 3D hero art on an electric blue background"],w:"Designed in Figma."},
{id:"novahealth",t:"NovaHealth",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/novahealth.jpg",pos:"50% 50%"},g:[["../img/web/novahealth.jpg","Home page"]],
 made:["A website for an AI health diagnosis product","A hero built around live health data cards","Cool blue tones with a futuristic portrait"],w:"Designed in Figma."},
{id:"motive",t:"Motive",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/motive_1.jpg",pos:"50% 30%"},g:[["../img/web/motive_1.jpg","Home page hero"],["../img/web/motive_2.jpg","Testimonials section"]],
 made:["A website for a creative studio","A dark, cinematic hero and a testimonials section","Fine grid lines and mono labels for a crafted feel"],w:"Designed in Figma."},
{id:"axven",t:"Axven",c:"Website",tags:["Web design"],m:{k:"img",src:"../img/web/axven_1.jpg",pos:"50% 0%"},g:[["../img/web/axven_home_01.jpg","Home page hero"],["../img/web/axven_home_02.jpg","Listings"],["../img/web/axven_home_03.jpg","Why Axven"],["../img/web/axven_home_04.jpg","Buyer support"],["../img/web/axven_home_05.jpg","Latest stories"],["../img/web/axven_property_01.jpg","Property page"],["../img/web/axven_property_02.jpg","Property details"]],
 made:["A website for a real estate brand","A full home page and a property listing page","Hot pink accents on clean, editorial layouts"],w:"Designed in Figma."},
{id:"prompt-ruins",t:"The Ruins Photoshoot",c:"Prompts",tags:["Images"],price:"$12",tall:1,m:{k:"pr",bg:"--blue",st:"09_in_full_bloom"},g:RUING,
 rev:"I found my light in four seconds. This is how.",made:["The location prompt for the plaster ruins","The two-character scene prompt","The pose prompts for both stills"]},
{id:"stickers",t:"The Sticker Pack",c:"Brand Identity",tags:["Illustration"],pr:"prompt-stickers",cb:"--violet",m:{k:"st"},
 rev:"Twelve stickers of me. Maya is in a few, by accident.",made:["12 die-cut stickers","Transparent files, ready for any colour","Two packs, one drawing style"],w:"Drawn on Higgsfield with Seedream."},
{id:"prompt-maya",t:"The Confessional, Maya Edition",c:"Prompts",tags:["Video"],price:"$9",m:{k:"pr",bg:"--mp",st:"01_selfie"},res:VM,
 rev:"Buy this one. It is mostly about me anyway.",made:["The video prompt, word for word","The location and character prompts behind it","The settings, and which references to attach"]},
{id:"perfume",t:"The Perfume Ad",c:"AI Videos",tags:["UGC ad"],m:VPF,
 rev:"She sprayed everything in that closet except me.",made:["A 15-second UGC ad in 9:16","A creator, a dressing room and one bottle","Filmed to feel like her own phone video"],w:"Made on Higgsfield."},
{id:"social-kit",t:"The Social Kit",c:"Brand Identity",tags:["Instagram","TikTok"],tall:1,m:{k:"ph"},g:[["../img/ph_ig.jpg","Instagram profile"],["../img/ph_reel.jpg","A Reel, with the logo in its corner"],["../img/ph_tt.jpg","TikTok profile"]],
 rev:"The profile picture should be my face. I was outvoted. Once.",made:["A profile picture for Instagram and TikTok","Profile and feed mockups","A logo overlay for 9:16 videos"]},
{id:"prompt-outfits",t:"The Outfit Sheet",c:"Prompts",tags:["Images"],free:1,cp:"outfits",tall:1,m:{k:"pr",bg:"--violet",st:"12_big_bow"},g:LOOKG,
 rev:"Six looks, one face. Mine, ideally.",made:["The three-panel outfit sheet prompt for the red look","Front, back and face in one image","Swap the outfit lines to dress her in anything"]},
{id:"vitamins",t:"The Vitamin Unboxing",c:"AI Videos",tags:["UGC ad"],m:VVT,
 rev:"Three bottles of vitamins. None for dogs. I checked.",made:["A 15-second unboxing in 9:16","A box, a kitchen counter and three bottles","Close and wide shots, talking to camera"],w:"Made on Higgsfield."},
{id:"protein",t:"The Protein Shake",c:"AI Videos",tags:["UGC ad"],m:VWP,
 rev:"He made a whole protein shake and did not offer me one sip.",made:["A 17-second UGC ad in 9:16","A creator, a kitchen counter and one tub of whey protein","From the first scoop to the last sip, talking to camera"]},
{id:"yuma",t:"Yuma",c:"AI Videos",tags:["Short film"],m:VYU,
 rev:"Three and a half minutes of a grumpy woman learning to smile. I managed it in one second.",made:["A 3-minute 40-second animated short film in 16:9","A grumpy neighbour, a red balloon and a wedding invitation","Music and sound mixed to picture"]},
{id:"prompt-stickers",t:"The Sticker Pack Prompt",c:"Prompts",tags:["Stickers"],free:1,cp:"stickers",m:{k:"pr",bg:"--sun",st:"07_back_to_back"},res:{k:"st"},
 rev:"Twelve stickers of me. A strong start.",made:["The sticker sheet prompt, word for word","The drawing style, described line by line","Six sticker scenes to swap for your own"]},
{id:"prompt-set",t:"The Confessional Set Prompt",c:"Prompts",tags:["Location"],free:1,cp:"set",tall:1,m:{k:"pr",bg:"--wine",st:"10_tea_time"},g:SETG,
 rev:"A stool, a wall and good light. Everything I need.",made:["The location prompt for the violet room","The edit that swapped in the fluffy stool","The edit that took the ceiling away"]},
{"id": "ad-supergut", "t": "Supergut", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/supergut_01.jpg", "pos": "50% 40%"}, "g": [["../img/ads/supergut_01_1.jpg", "Feed ad 1 of 26"], ["../img/ads/supergut_01_2.jpg", "Feed ad 2 of 26"], ["../img/ads/supergut_01_3.jpg", "Feed ad 3 of 26"], ["../img/ads/supergut_01_4.jpg", "Feed ad 4 of 26"], ["../img/ads/supergut_02_1.jpg", "Feed ad 5 of 26"], ["../img/ads/supergut_02_2.jpg", "Feed ad 6 of 26"], ["../img/ads/supergut_02_3.jpg", "Feed ad 7 of 26"], ["../img/ads/supergut_02_4.jpg", "Feed ad 8 of 26"], ["../img/ads/supergut_04_1.jpg", "Feed ad 9 of 26"], ["../img/ads/supergut_04_2.jpg", "Feed ad 10 of 26"], ["../img/ads/supergut_04_3.jpg", "Feed ad 11 of 26"], ["../img/ads/supergut_04_4.jpg", "Feed ad 12 of 26"], ["../img/ads/supergut_05_1.jpg", "Feed ad 13 of 26"], ["../img/ads/supergut_05_2.jpg", "Feed ad 14 of 26"], ["../img/ads/supergut_05_3.jpg", "Feed ad 15 of 26"], ["../img/ads/supergut_05_4.jpg", "Feed ad 16 of 26"], ["../img/ads/supergut_06_1.jpg", "Feed ad 17 of 26"], ["../img/ads/supergut_06_2.jpg", "Feed ad 18 of 26"], ["../img/ads/supergut_07_1.jpg", "Feed ad 19 of 26"], ["../img/ads/supergut_07_2.jpg", "Feed ad 20 of 26"], ["../img/ads/supergut_07_3.jpg", "Feed ad 21 of 26"], ["../img/ads/supergut_07_4.jpg", "Feed ad 22 of 26"], ["../img/ads/supergut_08_1.jpg", "Feed ad 23 of 26"], ["../img/ads/supergut_08_2.jpg", "Feed ad 24 of 26"], ["../img/ads/supergut_08_3.jpg", "Feed ad 25 of 26"], ["../img/ads/supergut_08_4.jpg", "Feed ad 26 of 26"], ["../img/ads/supergut_00.jpg", "Story ads, set 1 of 2"], ["../img/ads/supergut_03.jpg", "Story ads, set 2 of 2"]], "rev": "Gut health. I eat grass and feel fine. Lovely layouts, though.", "made": ["26 feed ads for Instagram and Facebook", "2 sets of Story ads in 9:16", "Designed to stop the scroll"], "w": "Made for Supergut."},
{"id": "ad-geviti", "t": "Geviti", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/geviti_01.jpg", "pos": "50% 40%"}, "g": [["../img/ads/geviti_01_1.jpg", "Feed ad 1 of 16"], ["../img/ads/geviti_01_2.jpg", "Feed ad 2 of 16"], ["../img/ads/geviti_01_3.jpg", "Feed ad 3 of 16"], ["../img/ads/geviti_01_4.jpg", "Feed ad 4 of 16"], ["../img/ads/geviti_02_1.jpg", "Feed ad 5 of 16"], ["../img/ads/geviti_02_2.jpg", "Feed ad 6 of 16"], ["../img/ads/geviti_02_3.jpg", "Feed ad 7 of 16"], ["../img/ads/geviti_02_4.jpg", "Feed ad 8 of 16"], ["../img/ads/geviti_04_1.jpg", "Feed ad 9 of 16"], ["../img/ads/geviti_04_2.jpg", "Feed ad 10 of 16"], ["../img/ads/geviti_04_3.jpg", "Feed ad 11 of 16"], ["../img/ads/geviti_04_4.jpg", "Feed ad 12 of 16"], ["../img/ads/geviti_05_1.jpg", "Feed ad 13 of 16"], ["../img/ads/geviti_05_2.jpg", "Feed ad 14 of 16"], ["../img/ads/geviti_05_3.jpg", "Feed ad 15 of 16"], ["../img/ads/geviti_05_4.jpg", "Feed ad 16 of 16"], ["../img/ads/geviti_00.jpg", "Story ads, set 1 of 3"], ["../img/ads/geviti_03.jpg", "Story ads, set 2 of 3"], ["../img/ads/geviti_06.jpg", "Story ads, set 3 of 3"]], "rev": "Blood tests and blue gradients. I prefer treats, but the type is sharp.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "Designed to stop the scroll"], "w": "Made for Geviti."},
{"id": "ad-peepclub", "t": "Peepclub", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/peepclub_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/peepclub_02_1.jpg", "Feed ad 1 of 41"], ["../img/ads/peepclub_02_2.jpg", "Feed ad 2 of 41"], ["../img/ads/peepclub_02_3.jpg", "Feed ad 3 of 41"], ["../img/ads/peepclub_02_4.jpg", "Feed ad 4 of 41"], ["../img/ads/peepclub_03_1.jpg", "Feed ad 5 of 41"], ["../img/ads/peepclub_03_2.jpg", "Feed ad 6 of 41"], ["../img/ads/peepclub_03_3.jpg", "Feed ad 7 of 41"], ["../img/ads/peepclub_03_4.jpg", "Feed ad 8 of 41"], ["../img/ads/peepclub_04_1.jpg", "Feed ad 9 of 41"], ["../img/ads/peepclub_04_2.jpg", "Feed ad 10 of 41"], ["../img/ads/peepclub_04_3.jpg", "Feed ad 11 of 41"], ["../img/ads/peepclub_04_4.jpg", "Feed ad 12 of 41"], ["../img/ads/peepclub_05_1.jpg", "Feed ad 13 of 41"], ["../img/ads/peepclub_05_2.jpg", "Feed ad 14 of 41"], ["../img/ads/peepclub_05_3.jpg", "Feed ad 15 of 41"], ["../img/ads/peepclub_05_4.jpg", "Feed ad 16 of 41"], ["../img/ads/peepclub_06_2.jpg", "Feed ad 17 of 41"], ["../img/ads/peepclub_07_1.jpg", "Feed ad 18 of 41"], ["../img/ads/peepclub_07_2.jpg", "Feed ad 19 of 41"], ["../img/ads/peepclub_07_3.jpg", "Feed ad 20 of 41"], ["../img/ads/peepclub_07_4.jpg", "Feed ad 21 of 41"], ["../img/ads/peepclub_08_1.jpg", "Feed ad 22 of 41"], ["../img/ads/peepclub_08_2.jpg", "Feed ad 23 of 41"], ["../img/ads/peepclub_08_3.jpg", "Feed ad 24 of 41"], ["../img/ads/peepclub_08_4.jpg", "Feed ad 25 of 41"], ["../img/ads/peepclub_09_1.jpg", "Feed ad 26 of 41"], ["../img/ads/peepclub_09_2.jpg", "Feed ad 27 of 41"], ["../img/ads/peepclub_09_3.jpg", "Feed ad 28 of 41"], ["../img/ads/peepclub_09_4.jpg", "Feed ad 29 of 41"], ["../img/ads/peepclub_10_1.jpg", "Feed ad 30 of 41"], ["../img/ads/peepclub_10_2.jpg", "Feed ad 31 of 41"], ["../img/ads/peepclub_10_3.jpg", "Feed ad 32 of 41"], ["../img/ads/peepclub_10_4.jpg", "Feed ad 33 of 41"], ["../img/ads/peepclub_12_1.jpg", "Feed ad 34 of 41"], ["../img/ads/peepclub_12_2.jpg", "Feed ad 35 of 41"], ["../img/ads/peepclub_12_3.jpg", "Feed ad 36 of 41"], ["../img/ads/peepclub_12_4.jpg", "Feed ad 37 of 41"], ["../img/ads/peepclub_13_1.jpg", "Feed ad 38 of 41"], ["../img/ads/peepclub_13_2.jpg", "Feed ad 39 of 41"], ["../img/ads/peepclub_13_3.jpg", "Feed ad 40 of 41"], ["../img/ads/peepclub_13_4.jpg", "Feed ad 41 of 41"], ["../img/ads/peepclub_06_1.jpg", "Story ad"], ["../img/ads/peepclub_01.jpg", "Story ads, set 1 of 2"], ["../img/ads/peepclub_11.jpg", "Story ads, set 2 of 2"], ["../img/ads/peepclub_00.jpg", "Campaign image"]], "rev": "Fourteen boards. I counted them twice, for quality control.", "made": ["41 feed ads for Instagram and Facebook", "1 Story ad in 9:16", "2 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Peepclub."},
{"id": "ad-gussys-gut", "t": "Gussy's Gut", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/gussys-gut_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/gussys-gut_02_1.jpg", "Feed ad 1 of 34"], ["../img/ads/gussys-gut_02_2.jpg", "Feed ad 2 of 34"], ["../img/ads/gussys-gut_02_3.jpg", "Feed ad 3 of 34"], ["../img/ads/gussys-gut_02_4.jpg", "Feed ad 4 of 34"], ["../img/ads/gussys-gut_03_1.jpg", "Feed ad 5 of 34"], ["../img/ads/gussys-gut_03_2.jpg", "Feed ad 6 of 34"], ["../img/ads/gussys-gut_03_3.jpg", "Feed ad 7 of 34"], ["../img/ads/gussys-gut_03_4.jpg", "Feed ad 8 of 34"], ["../img/ads/gussys-gut_04_1.jpg", "Feed ad 9 of 34"], ["../img/ads/gussys-gut_04_2.jpg", "Feed ad 10 of 34"], ["../img/ads/gussys-gut_04_3.jpg", "Feed ad 11 of 34"], ["../img/ads/gussys-gut_04_4.jpg", "Feed ad 12 of 34"], ["../img/ads/gussys-gut_05_1.jpg", "Feed ad 13 of 34"], ["../img/ads/gussys-gut_05_2.jpg", "Feed ad 14 of 34"], ["../img/ads/gussys-gut_05_3.jpg", "Feed ad 15 of 34"], ["../img/ads/gussys-gut_05_4.jpg", "Feed ad 16 of 34"], ["../img/ads/gussys-gut_07_1.jpg", "Feed ad 17 of 34"], ["../img/ads/gussys-gut_07_2.jpg", "Feed ad 18 of 34"], ["../img/ads/gussys-gut_07_3.jpg", "Feed ad 19 of 34"], ["../img/ads/gussys-gut_07_4.jpg", "Feed ad 20 of 34"], ["../img/ads/gussys-gut_08_1.jpg", "Feed ad 21 of 34"], ["../img/ads/gussys-gut_08_2.jpg", "Feed ad 22 of 34"], ["../img/ads/gussys-gut_08_3.jpg", "Feed ad 23 of 34"], ["../img/ads/gussys-gut_08_4.jpg", "Feed ad 24 of 34"], ["../img/ads/gussys-gut_09_1.jpg", "Feed ad 25 of 34"], ["../img/ads/gussys-gut_09_2.jpg", "Feed ad 26 of 34"], ["../img/ads/gussys-gut_09_3.jpg", "Feed ad 27 of 34"], ["../img/ads/gussys-gut_09_4.jpg", "Feed ad 28 of 34"], ["../img/ads/gussys-gut_10_1.jpg", "Feed ad 29 of 34"], ["../img/ads/gussys-gut_10_2.jpg", "Feed ad 30 of 34"], ["../img/ads/gussys-gut_10_3.jpg", "Feed ad 31 of 34"], ["../img/ads/gussys-gut_10_4.jpg", "Feed ad 32 of 34"], ["../img/ads/gussys-gut_11_1.jpg", "Feed ad 33 of 34"], ["../img/ads/gussys-gut_11_2.jpg", "Feed ad 34 of 34"], ["../img/ads/gussys-gut_01.jpg", "Story ads, set 1 of 2"], ["../img/ads/gussys-gut_06.jpg", "Story ads, set 2 of 2"], ["../img/ads/gussys-gut_00.jpg", "Campaign image"]], "rev": "Twelve boards about guts. I have one gut and it is perfect.", "made": ["34 feed ads for Instagram and Facebook", "2 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Gussy's Gut."},
{"id": "ad-hum-nutrition", "t": "HUM", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/hum-nutrition_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/hum-nutrition_02_1.jpg", "Feed ad 1 of 16"], ["../img/ads/hum-nutrition_02_2.jpg", "Feed ad 2 of 16"], ["../img/ads/hum-nutrition_02_3.jpg", "Feed ad 3 of 16"], ["../img/ads/hum-nutrition_02_4.jpg", "Feed ad 4 of 16"], ["../img/ads/hum-nutrition_03_1.jpg", "Feed ad 5 of 16"], ["../img/ads/hum-nutrition_03_2.jpg", "Feed ad 6 of 16"], ["../img/ads/hum-nutrition_03_3.jpg", "Feed ad 7 of 16"], ["../img/ads/hum-nutrition_03_4.jpg", "Feed ad 8 of 16"], ["../img/ads/hum-nutrition_05_1.jpg", "Feed ad 9 of 16"], ["../img/ads/hum-nutrition_05_2.jpg", "Feed ad 10 of 16"], ["../img/ads/hum-nutrition_05_3.jpg", "Feed ad 11 of 16"], ["../img/ads/hum-nutrition_05_4.jpg", "Feed ad 12 of 16"], ["../img/ads/hum-nutrition_06_1.jpg", "Feed ad 13 of 16"], ["../img/ads/hum-nutrition_06_2.jpg", "Feed ad 14 of 16"], ["../img/ads/hum-nutrition_06_3.jpg", "Feed ad 15 of 16"], ["../img/ads/hum-nutrition_06_4.jpg", "Feed ad 16 of 16"], ["../img/ads/hum-nutrition_01.jpg", "Story ads, set 1 of 3"], ["../img/ads/hum-nutrition_04.jpg", "Story ads, set 2 of 3"], ["../img/ads/hum-nutrition_07.jpg", "Story ads, set 3 of 3"], ["../img/ads/hum-nutrition_00.jpg", "Campaign image"]], "rev": "Vitamins with good manners. The pink is almost my colour.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for HUM."},
{"id": "ad-ftl", "t": "FTL", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/ftl_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/ftl_02_1.jpg", "Feed ad 1 of 8"], ["../img/ads/ftl_02_2.jpg", "Feed ad 2 of 8"], ["../img/ads/ftl_02_3.jpg", "Feed ad 3 of 8"], ["../img/ads/ftl_02_4.jpg", "Feed ad 4 of 8"], ["../img/ads/ftl_03_1.jpg", "Feed ad 5 of 8"], ["../img/ads/ftl_03_2.jpg", "Feed ad 6 of 8"], ["../img/ads/ftl_03_3.jpg", "Feed ad 7 of 8"], ["../img/ads/ftl_03_4.jpg", "Feed ad 8 of 8"], ["../img/ads/ftl_01.jpg", "Story ads, set"], ["../img/ads/ftl_00.jpg", "Campaign image"]], "rev": "Short, sharp and to the point. Like me.", "made": ["8 feed ads for Instagram and Facebook", "1 set of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for FTL."},
{"id": "ad-winona", "t": "Winona", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/winona_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/winona_02_1.jpg", "Feed ad 1 of 16"], ["../img/ads/winona_02_2.jpg", "Feed ad 2 of 16"], ["../img/ads/winona_02_3.jpg", "Feed ad 3 of 16"], ["../img/ads/winona_02_4.jpg", "Feed ad 4 of 16"], ["../img/ads/winona_03_1.jpg", "Feed ad 5 of 16"], ["../img/ads/winona_03_2.jpg", "Feed ad 6 of 16"], ["../img/ads/winona_03_3.jpg", "Feed ad 7 of 16"], ["../img/ads/winona_03_4.jpg", "Feed ad 8 of 16"], ["../img/ads/winona_05_1.jpg", "Feed ad 9 of 16"], ["../img/ads/winona_05_2.jpg", "Feed ad 10 of 16"], ["../img/ads/winona_05_3.jpg", "Feed ad 11 of 16"], ["../img/ads/winona_05_4.jpg", "Feed ad 12 of 16"], ["../img/ads/winona_06_1.jpg", "Feed ad 13 of 16"], ["../img/ads/winona_06_2.jpg", "Feed ad 14 of 16"], ["../img/ads/winona_06_3.jpg", "Feed ad 15 of 16"], ["../img/ads/winona_06_4.jpg", "Feed ad 16 of 16"], ["../img/ads/winona_01.jpg", "Story ads, set 1 of 3"], ["../img/ads/winona_04.jpg", "Story ads, set 2 of 3"], ["../img/ads/winona_07.jpg", "Story ads, set 3 of 3"], ["../img/ads/winona_00.jpg", "Campaign image"]], "rev": "Warm light and honest words. I scrolled past none of it.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Winona."},
{"id": "ad-nativemed", "t": "Nativemed", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/nativemed_00.jpg", "pos": "50% 40%"}, "g": [["../img/ads/nativemed_02_1.jpg", "Feed ad 1 of 16"], ["../img/ads/nativemed_02_2.jpg", "Feed ad 2 of 16"], ["../img/ads/nativemed_02_3.jpg", "Feed ad 3 of 16"], ["../img/ads/nativemed_02_4.jpg", "Feed ad 4 of 16"], ["../img/ads/nativemed_03_1.jpg", "Feed ad 5 of 16"], ["../img/ads/nativemed_03_2.jpg", "Feed ad 6 of 16"], ["../img/ads/nativemed_03_3.jpg", "Feed ad 7 of 16"], ["../img/ads/nativemed_03_4.jpg", "Feed ad 8 of 16"], ["../img/ads/nativemed_05_1.jpg", "Feed ad 9 of 16"], ["../img/ads/nativemed_05_2.jpg", "Feed ad 10 of 16"], ["../img/ads/nativemed_05_3.jpg", "Feed ad 11 of 16"], ["../img/ads/nativemed_05_4.jpg", "Feed ad 12 of 16"], ["../img/ads/nativemed_06_1.jpg", "Feed ad 13 of 16"], ["../img/ads/nativemed_06_2.jpg", "Feed ad 14 of 16"], ["../img/ads/nativemed_06_3.jpg", "Feed ad 15 of 16"], ["../img/ads/nativemed_06_4.jpg", "Feed ad 16 of 16"], ["../img/ads/nativemed_01.jpg", "Story ads, set 1 of 3"], ["../img/ads/nativemed_04.jpg", "Story ads, set 2 of 3"], ["../img/ads/nativemed_07.jpg", "Story ads, set 3 of 3"], ["../img/ads/nativemed_00.jpg", "Campaign image"]], "rev": "Calm, clean and clear. Maya says this is called restraint.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Nativemed."},
{"id": "ad-solawave", "t": "Solawave", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/solawave_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/solawave_02_1.jpg", "Feed ad 1 of 26"], ["../img/ads/solawave_02_2.jpg", "Feed ad 2 of 26"], ["../img/ads/solawave_02_3.jpg", "Feed ad 3 of 26"], ["../img/ads/solawave_02_4.jpg", "Feed ad 4 of 26"], ["../img/ads/solawave_03_1.jpg", "Feed ad 5 of 26"], ["../img/ads/solawave_03_2.jpg", "Feed ad 6 of 26"], ["../img/ads/solawave_03_3.jpg", "Feed ad 7 of 26"], ["../img/ads/solawave_03_4.jpg", "Feed ad 8 of 26"], ["../img/ads/solawave_05_1.jpg", "Feed ad 9 of 26"], ["../img/ads/solawave_05_2.jpg", "Feed ad 10 of 26"], ["../img/ads/solawave_05_3.jpg", "Feed ad 11 of 26"], ["../img/ads/solawave_05_4.jpg", "Feed ad 12 of 26"], ["../img/ads/solawave_06_1.jpg", "Feed ad 13 of 26"], ["../img/ads/solawave_06_2.jpg", "Feed ad 14 of 26"], ["../img/ads/solawave_06_3.jpg", "Feed ad 15 of 26"], ["../img/ads/solawave_06_4.jpg", "Feed ad 16 of 26"], ["../img/ads/solawave_07_1.jpg", "Feed ad 17 of 26"], ["../img/ads/solawave_07_2.jpg", "Feed ad 18 of 26"], ["../img/ads/solawave_08_1.jpg", "Feed ad 19 of 26"], ["../img/ads/solawave_08_2.jpg", "Feed ad 20 of 26"], ["../img/ads/solawave_08_3.jpg", "Feed ad 21 of 26"], ["../img/ads/solawave_08_4.jpg", "Feed ad 22 of 26"], ["../img/ads/solawave_09_1.jpg", "Feed ad 23 of 26"], ["../img/ads/solawave_09_2.jpg", "Feed ad 24 of 26"], ["../img/ads/solawave_09_3.jpg", "Feed ad 25 of 26"], ["../img/ads/solawave_09_4.jpg", "Feed ad 26 of 26"], ["../img/ads/solawave_01.jpg", "Story ads, set 1 of 2"], ["../img/ads/solawave_04.jpg", "Story ads, set 2 of 2"], ["../img/ads/solawave_00.jpg", "Campaign image"]], "rev": "Glowing skin, red light. My coat glows already. Free of charge.", "made": ["26 feed ads for Instagram and Facebook", "2 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Solawave."},
{"id": "ad-beardbrand", "t": "Beardbrand", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/beardbrand_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/beardbrand_02_1.jpg", "Feed ad 1 of 16"], ["../img/ads/beardbrand_02_2.jpg", "Feed ad 2 of 16"], ["../img/ads/beardbrand_02_3.jpg", "Feed ad 3 of 16"], ["../img/ads/beardbrand_02_4.jpg", "Feed ad 4 of 16"], ["../img/ads/beardbrand_03_1.jpg", "Feed ad 5 of 16"], ["../img/ads/beardbrand_03_2.jpg", "Feed ad 6 of 16"], ["../img/ads/beardbrand_03_3.jpg", "Feed ad 7 of 16"], ["../img/ads/beardbrand_03_4.jpg", "Feed ad 8 of 16"], ["../img/ads/beardbrand_05_1.jpg", "Feed ad 9 of 16"], ["../img/ads/beardbrand_05_2.jpg", "Feed ad 10 of 16"], ["../img/ads/beardbrand_05_3.jpg", "Feed ad 11 of 16"], ["../img/ads/beardbrand_05_4.jpg", "Feed ad 12 of 16"], ["../img/ads/beardbrand_06_1.jpg", "Feed ad 13 of 16"], ["../img/ads/beardbrand_06_2.jpg", "Feed ad 14 of 16"], ["../img/ads/beardbrand_06_3.jpg", "Feed ad 15 of 16"], ["../img/ads/beardbrand_06_4.jpg", "Feed ad 16 of 16"], ["../img/ads/beardbrand_01.jpg", "Story ads, set 1 of 3"], ["../img/ads/beardbrand_04.jpg", "Story ads, set 2 of 3"], ["../img/ads/beardbrand_07.jpg", "Story ads, set 3 of 3"], ["../img/ads/beardbrand_00.jpg", "Campaign image"]], "rev": "Beards, oils and dark wood. I also have a beard of sorts.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Beardbrand."},
{"id": "ad-pmd", "t": "PMD", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/pmd_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/pmd_02_1.jpg", "Feed ad 1 of 16"], ["../img/ads/pmd_02_2.jpg", "Feed ad 2 of 16"], ["../img/ads/pmd_02_3.jpg", "Feed ad 3 of 16"], ["../img/ads/pmd_02_4.jpg", "Feed ad 4 of 16"], ["../img/ads/pmd_03_1.jpg", "Feed ad 5 of 16"], ["../img/ads/pmd_03_2.jpg", "Feed ad 6 of 16"], ["../img/ads/pmd_03_3.jpg", "Feed ad 7 of 16"], ["../img/ads/pmd_03_4.jpg", "Feed ad 8 of 16"], ["../img/ads/pmd_05_1.jpg", "Feed ad 9 of 16"], ["../img/ads/pmd_05_2.jpg", "Feed ad 10 of 16"], ["../img/ads/pmd_05_3.jpg", "Feed ad 11 of 16"], ["../img/ads/pmd_05_4.jpg", "Feed ad 12 of 16"], ["../img/ads/pmd_06_1.jpg", "Feed ad 13 of 16"], ["../img/ads/pmd_06_2.jpg", "Feed ad 14 of 16"], ["../img/ads/pmd_06_3.jpg", "Feed ad 15 of 16"], ["../img/ads/pmd_06_4.jpg", "Feed ad 16 of 16"], ["../img/ads/pmd_01.jpg", "Story ads, set 1 of 3"], ["../img/ads/pmd_04.jpg", "Story ads, set 2 of 3"], ["../img/ads/pmd_07.jpg", "Story ads, set 3 of 3"], ["../img/ads/pmd_00.jpg", "Campaign image"]], "rev": "Built to stop a thumb mid-scroll. It stopped mine.", "made": ["16 feed ads for Instagram and Facebook", "3 sets of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for PMD."},
{"id": "ad-tapouts", "t": "Tapouts", "c": "Ad Images", "tags": [], "tall": 1, "m": {"k": "img", "src": "../img/ads/tapouts_02.jpg", "pos": "50% 40%"}, "g": [["../img/ads/tapouts_02_1.jpg", "Feed ad 1 of 24"], ["../img/ads/tapouts_02_2.jpg", "Feed ad 2 of 24"], ["../img/ads/tapouts_02_3.jpg", "Feed ad 3 of 24"], ["../img/ads/tapouts_02_4.jpg", "Feed ad 4 of 24"], ["../img/ads/tapouts_03_1.jpg", "Feed ad 5 of 24"], ["../img/ads/tapouts_03_2.jpg", "Feed ad 6 of 24"], ["../img/ads/tapouts_03_3.jpg", "Feed ad 7 of 24"], ["../img/ads/tapouts_03_4.jpg", "Feed ad 8 of 24"], ["../img/ads/tapouts_04_1.jpg", "Feed ad 9 of 24"], ["../img/ads/tapouts_04_2.jpg", "Feed ad 10 of 24"], ["../img/ads/tapouts_04_3.jpg", "Feed ad 11 of 24"], ["../img/ads/tapouts_04_4.jpg", "Feed ad 12 of 24"], ["../img/ads/tapouts_05_1.jpg", "Feed ad 13 of 24"], ["../img/ads/tapouts_05_2.jpg", "Feed ad 14 of 24"], ["../img/ads/tapouts_05_3.jpg", "Feed ad 15 of 24"], ["../img/ads/tapouts_05_4.jpg", "Feed ad 16 of 24"], ["../img/ads/tapouts_06_1.jpg", "Feed ad 17 of 24"], ["../img/ads/tapouts_06_2.jpg", "Feed ad 18 of 24"], ["../img/ads/tapouts_06_3.jpg", "Feed ad 19 of 24"], ["../img/ads/tapouts_06_4.jpg", "Feed ad 20 of 24"], ["../img/ads/tapouts_07_1.jpg", "Feed ad 21 of 24"], ["../img/ads/tapouts_07_2.jpg", "Feed ad 22 of 24"], ["../img/ads/tapouts_07_3.jpg", "Feed ad 23 of 24"], ["../img/ads/tapouts_07_4.jpg", "Feed ad 24 of 24"], ["../img/ads/tapouts_01.jpg", "Story ads, set"], ["../img/ads/tapouts_00.jpg", "Campaign image"]], "rev": "Bold colours, bold claims. I respect the confidence.", "made": ["24 feed ads for Instagram and Facebook", "1 set of Story ads in 9:16", "1 campaign image", "Designed to stop the scroll"], "w": "Made for Tapouts."},
];
/* hidden in this version: the "This Website" card */
{const i=P.findIndex(p=>p.id==="this-website");if(i>-1)P.splice(i,1)}
const CATS=["All","Website","AI Videos","Ad Images","Brand Identity"];
const SHORT={"Website":"Website","AI Videos":"AI video","Brand Identity":"Brand identity","Ad Images":"Ad image","Prompts":"Prompt"};
const PANEL={"Website":["--mp","--cream"],"AI Videos":["--violet","--cream"],"Brand Identity":["--sun","--wine"],"Ad Images":["--blue","--cream"],"Prompts":["--tang","--cream"]};
const byId=id=>P.find(x=>x.id===id);
const playB='<span class="pb">'+svg("play",14)+'</span>';
const stTile=[["02_confessional","6%","5%","44%","-6"],["08_heart_cushion","42%","19%","55%","5"],["10_tea_time","7%","52%","45%","4"],["12_big_bow","53%","55%","42%","-5"]];
const tile=p=>{const m=p.m;
 if(m.k==="vid")return '<video muted loop playsinline preload="none" poster="'+(m.pp||m.poster)+'" src="'+(m.pv||m.src)+'"></video>'+playB;
 if(m.k==="img")return '<img src="'+m.src+'" alt="" loading="lazy" style="object-position:'+(m.pos||"50% 50%")+'">';
 if(m.k==="logo")return '<div class="cmp c-logo"><img src="../img/logo.png" alt="" loading="lazy"></div>';
 if(m.k==="book")return '<div class="cmp c-book">'+m.srcs.map(s=>'<img src="'+s+'" alt="" loading="lazy">').join("")+'</div>';
 if(m.k==="st")return '<div class="cmp c-st">'+stTile.map(s=>'<img src="../img/st_'+s[0]+'.webp" alt="" loading="lazy" style="left:'+s[1]+';top:'+s[2]+';width:'+s[3]+';transform:rotate('+s[4]+'deg)">').join("")+'</div>';
 if(m.k==="ph")return '<div class="cmp c-ph"><img src="../img/ph_ig.jpg" alt="" loading="lazy"></div>';
 if(m.k==="pr")return '<div class="cmp c-pr" style="background:var('+m.bg+')"><div class="paper"><b>Prompt</b>'+[94,78,88,60,84,42].map(w=>'<i style="width:'+w+'%"></i>').join("")+'</div><img src="../img/st_'+m.st+'.webp" alt="" loading="lazy"></div>'+(p.free?'<span class="pz free">Free</span>':'<span class="pz">'+p.price+'</span>');
 return '<div class="cmp c-mo">'+m.srcs.map(s=>'<img src="'+s+'" alt="" loading="lazy">').join("")+'</div>';};
const tagRow=p=>'<span>'+SHORT[p.c]+'</span>'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join("");
const grid=$("grid"),tabs=$("tabs"),count=$("count"),pgrid=$("pgrid"),ptabs=$("ptabs"),pcount=$("pcount");
const cardIcon=p=>p.free?'<button type="button" class="cp" data-cp="'+p.id+'" aria-label="Copy the prompt: '+esc(p.t)+'">'+svg("copy",14)+'<b>Copy</b></button>':p.price?'<span class="cr" title="Paid prompt">'+svg("crown",16)+'</span>':"";
/* the work grid holds everything except prompts, which have their own section */
const isPr=p=>p.c==="Prompts",PRS=P.filter(isPr),PTYPES=["All"].concat([...new Set(PRS.map(p=>p.tags[0]))]);
const card=p=>'<article class="card" data-c="'+esc(isPr(p)?p.tags[0]:p.c)+'" data-price="'+(p.free?"free":p.price?"paid":"")+'"><div class="tags">'+cardIcon(p)+(isPr(p)?p.tags.map(t=>'<span>'+esc(t)+'</span>').join(""):tagRow(p))+'</div><a class="frame" href="#p-'+p.id+'" data-id="'+p.id+'"><div class="media">'+tile(p)+'</div><span class="name">'+esc(p.t)+'</span><span class="meta">'+esc(isPr(p)?p.tags[0]+" prompt":p.c)+'</span><span class="go">'+(p.free?"Free ":p.price?p.price+" ":"View ")+'&rarr;</span></a></article>';
grid.innerHTML=P.filter(p=>!isPr(p)).map(card).join("");
{const tx=[(P.length-PRS.length)+" projects"];document.querySelectorAll(".td-row:not(.td-home) small").forEach((el,n)=>{if(tx[n])el.textContent=tx[n]});try{localStorage.setItem("mp-menu2",JSON.stringify(tx))}catch(_){}}
pgrid.innerHTML=PRS.map(card).join("");
ptabs.innerHTML=PTYPES.map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join("");
tabs.innerHTML=CATS.map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join("");
let cat="All",ptype="All",cost="all";
const pbtn=$("pbtn"),pmenu=$("pmenu"),PL={all:"Pricing",free:"Free",paid:"Paid"};
/* keep the chosen tab in view when a tab bar scrolls sideways, and fade the edge that has more */
const showTab=bar=>{const on=bar.querySelector("[aria-pressed=true]");if(on&&bar.scrollWidth>bar.clientWidth){const L=on.offsetLeft,R=L+on.offsetWidth;if(L<bar.scrollLeft||R>bar.scrollLeft+bar.clientWidth)bar.scrollTo({left:L-24,behavior:still?"auto":"smooth"})}};
const fade=bar=>{const l=bar.scrollLeft>2,r=bar.scrollLeft+bar.clientWidth<bar.scrollWidth-2;bar.classList.toggle("tfl",l);bar.classList.toggle("tfr",r)};
[tabs,ptabs].forEach(bar=>{bar.addEventListener("scroll",()=>fade(bar),{passive:true});addEventListener("resize",()=>fade(bar));document.fonts.ready.then(()=>fade(bar));fade(bar)});
/* on phones the All tab opens with a short pick, then a Load more button shows the rest */
const PICK=[["AI Videos",4],["Ad Images",2,["ad-supergut","ad-pmd"]],["Website",2,["regency","velorah"]],["Brand Identity",2]],phoneQ=matchMedia("(max-width:900px)"),STEP=6;let extra=0,deskStep=9;
grid.insertAdjacentHTML("afterend",'<div class="gmore" id="gmore" hidden><button type="button" class="btn" id="gmoreb"><span>Load more</span><i><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></i></button></div>');
const gmore=$("gmore");
const filter=c=>{cat=c;let n=0;const short=c==="All",base=phoneQ.matches?0:2,left={},rank={},rl=[];let r=0;PICK.forEach(([k,v])=>{left[k]=v;rank[k]=r;r+=v});
 grid.querySelectorAll(".card").forEach(el=>{const on=c==="All"||el.dataset.c===c;let show=on;el.style.order="";el.classList.remove("fill");
  if(on&&c==="All"){const k=el.dataset.c,pk=PICK.find(x=>x[0]===k),ids=pk&&pk[2],id=(el.querySelector(".frame")||{}).dataset?.id;if(ids?ids.includes(id):left[k]>0){el.style.order=rank[k]+(ids?ids.indexOf(id):pk[1]-left[k]);left[k]--}else rl.push(el)}
  el.hidden=!show;if(on)n++});
 /* after the picks: two ad images, then a website, over and over, so each Load more is mostly ads with some websites */
 /* desktop: website cards sit in rows of their own, so every row lines up. The other works fill the rows between,
    ads first, and each Load more adds three rows: works, websites, works */
 if(short&&!phoneQ.matches){const C=Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(" ").length),cards=[...grid.querySelectorAll(".card")],used=new Set();
  const idOf=e=>(e.querySelector(".frame")||{}).dataset?.id,of=k=>cards.filter(e=>e.dataset.c===k&&!used.has(e)),grab=a=>{a.forEach(e=>used.add(e));return a};
  const N=[],W=[];PICK.forEach(([k,v,ids])=>{const a=ids?ids.map(i=>cards.find(e=>idOf(e)===i)).filter(Boolean):of(k).slice(0,v);(k==="Website"?W:N).push(...grab(a))});
  N.push(...grab(of("Brand Identity").slice(0,1)),...grab(of("Ad Images")));W.push(...grab(of("Website")));N.push(...grab(cards.filter(e=>!used.has(e))));
  const out=N.splice(0,Math.ceil(9/C)*C);out.push(...W.splice(0,C));const first=out.length;
  while(N.length>=C||W.length>=C)for(const q of [N,W,N])if(q.length>=C)out.push(...q.splice(0,C));
  out.push(...N,...W);deskStep=3*C;
  out.forEach((el,i)=>{el.style.order=i;el.hidden=i>=first+extra});
  /* a row that still mixes a website with taller works: the website picture grows to fill its card */
  for(let i=0;i<out.length;i+=C){const r=out.slice(i,i+C),w=r.filter(e=>e.dataset.c==="Website");if(w.length&&w.length<r.length)w.forEach(e=>e.classList.add("fill"))}gmore.hidden=out.length<=first+extra}
 else if(short){let ai=0,wi=0;const pairs=Math.ceil(rl.filter(e=>e.dataset.c==="Ad Images").length/2);
  rl.forEach((el,d)=>{const k=el.dataset.c;el._k=k==="Ad Images"?Math.floor(ai/2)*3+(ai++%2):k==="Website"&&wi<pairs?3*wi++ +2:k==="Website"?1000+d:3*pairs-1.5+d/1000});
  rl.sort((x,y)=>x._k-y._k).forEach((el,i)=>{el.style.order=100+i;if(i>=extra+base)el.hidden=true})}
 if(!short||phoneQ.matches)gmore.hidden=!short||rl.length<=extra+base;
 count.innerHTML="Our services <sup>("+n+")</sup>";tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c));showTab(tabs)};
const pfilter=()=>{let n=0;pgrid.querySelectorAll(".card").forEach(el=>{const on=(ptype==="All"||el.dataset.c===ptype)&&(cost==="all"||el.dataset.price===cost);el.hidden=!on;if(on)n++});
 const w=[];if(cost!=="all")w.push(PL[cost]);if(ptype!=="All")w.push(w.length?ptype.toLowerCase():ptype);w.push(w.length?"prompts":"All prompts");
 pcount.innerHTML=w.join(" ")+" <sup>("+n+")</sup>";$("pempty").hidden=n>0;
 ptabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===ptype));showTab(ptabs);
 pbtn.setAttribute("aria-label",cost==="all"?"Pricing":"Pricing: "+PL[cost]);$("plbl").textContent=PL[cost];pbtn.classList.toggle("on",cost!=="all");
 pmenu.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pr===cost))};
const menu=o=>{pmenu.hidden=!o;pbtn.setAttribute("aria-expanded",o)};
pbtn.addEventListener("click",()=>menu(pmenu.hidden));
pmenu.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cost=b.dataset.pr;pfilter();menu(false);pbtn.focus()});
document.addEventListener("click",e=>{if(!pmenu.hidden&&!e.target.closest("#price"))menu(false)});
$("price").addEventListener("keydown",e=>{if(e.key==="Escape"&&!pmenu.hidden){menu(false);pbtn.focus()}});
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b)filter(b.dataset.c)});
ptabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b){ptype=b.dataset.c;pfilter()}});
filter("All");pfilter();
$("gmoreb").addEventListener("click",()=>{extra+=phoneQ.matches?STEP:deskStep;filter(cat)});phoneQ.addEventListener("change",()=>filter(cat));matchMedia("(max-width:1000px)").addEventListener("change",()=>filter(cat));
document.querySelectorAll("[data-tab]").forEach(a=>a.addEventListener("click",()=>filter(a.dataset.tab)));
const vg=$("vg"),vl=$("vl");
const setView=v=>{grid.classList.toggle("list",v==="list");vg.setAttribute("aria-pressed",v==="grid");vl.setAttribute("aria-pressed",v==="list")};
vg.addEventListener("click",()=>setView("grid"));vl.addEventListener("click",()=>setView("list"));
grid.querySelectorAll(".card").forEach(a=>{const v=a.querySelector("video");if(!v)return;
 a.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")v.play().catch(()=>{})});
 a.addEventListener("pointerleave",()=>{v.pause();v.load()})});

/* a project, opened */
const dlg=$("case"),cm=$("cm"),cb=$("cb");
const buyBtn=p=>'<a class="buy" href="'+esc(cHref("Prompts","I would like to buy the prompt: "+p.t+" ("+p.price+")."))+'">Buy the prompt</a>';
const caseMedia=p=>{const m=p.res||p.m;
 if(p.pages){const T=[];if(p.live)T.push(["Live site","live"]);(p.pages||[]).forEach(x=>T.push([x[1],"page"]));T.push(["Design screens","shots"]);
  const host=(p.live||"").replace(/^https?:\/\//,"").replace(/\/$/,"");
  const bar=u=>'<div class="lvbar"><span class="dots"><i></i><i></i><i></i></span><span class="url">'+esc(u)+'</span>'+(p.live?'<a href="'+esc(p.live)+'" target="_blank" rel="noopener" aria-label="Open the live website in a new tab">'+svg("ext",16)+'</a>':'')+'</div>';
  let pi=0;const panes=T.map((t,i)=>{const h=i?' hidden':'';if(t[1]==="live")return '<div class="lv lvpane"'+h+'>'+bar(host)+'<div class="lvwin"><iframe src="'+esc(p.live)+'" title="Live preview of '+esc(p.t)+'" loading="lazy"></iframe></div></div>';
   if(t[1]==="page"){const pg=p.pages[pi++];return '<div class="lv lvpane"'+h+'>'+bar(p.t.toLowerCase().replace(/[^a-z0-9.]+/g,"")+" / "+pg[1].toLowerCase())+'<div class="lvwin lvscroll" tabindex="0" aria-label="'+esc(pg[1])+', scroll to see the whole page"><img src="'+pg[0]+'" alt="'+esc(p.t+" "+pg[1])+'" loading="lazy"></div></div>'}
   return '<div class="lvshots lvpane"'+h+'>'+caseMedia(Object.assign({},p,{live:null,pages:null}))+'</div>'}).join("");
  return '<div class="lvtabs" role="tablist">'+T.map((t,i)=>'<button type="button"'+(i?'':' class="on"')+' data-lv="'+i+'" role="tab" aria-selected="'+!i+'">'+esc(t[0])+'</button>').join("")+'</div>'+panes}
 if(m.k==="vid")return '<video controls playsinline preload="metadata" poster="'+m.poster+'" src="'+m.src+'"></video>';
 if(m.k==="st")return '<div class="stg">'+ST.map(s=>'<img src="../img/st_'+s+'.webp" alt="">').join("")+'</div>';
 if(p.g)return '<div class="gwrap"><div class="gal'+(p.tall?" tall":"")+(p.c==="Ad Images"?" ads":"")+(p.c==="Website"?" web":"")+'">'+p.g.map((g,i)=>'<figure><button type="button" class="zb" data-z="'+i+'" aria-label="See this image full screen"><img src="'+g[0]+'" alt=""'+(i>1?' loading="lazy"':"")+'>'+(p.c==="Ad Images"?'<i>'+svg("full",18)+'</i>':"")+'</button><figcaption>'+esc(g[1])+'</figcaption></figure>').join("")+'</div><div class="ga"><button type="button" data-g="-1" aria-label="Previous image">'+svg("al",22)+'</button><button type="button" data-g="1" aria-label="Next image">'+svg("ar",22)+'</button></div></div>';
 return '<img src="'+m.src+'" alt="'+esc(p.t)+'">';};
const freeBox=p=>{const s=PRM[p.cp],many=s.length>1;
 return '<div class="freebox"><div class="fhead"><div><b>Free prompt</b><span>'+(many?"Three prompts, used in order. The first makes the room, the next two are edits on it.":"Copy it, paste it into your image tool and attach your references.")+'</span></div><button type="button" class="buy" data-copy="'+p.id+'" data-step="">'+svg("copy",16)+'<b>'+(many?"Copy all":"Copy prompt")+'</b></button></div>'
 +s.map((x,i)=>'<div class="pstep">'+(many?'<div class="psh"><b>'+esc(x[0])+'</b><button type="button" class="cp" data-copy="'+p.id+'" data-step="'+i+'">'+svg("copy",14)+'<b>Copy</b></button></div>':"")+'<p class="ptext" tabindex="0">'+esc(x[1])+'</p></div>').join("")+'</div>'};
const ADP={h:"Your business deserves better content.",p:["You have products to sell, customers to reach and a business to grow. We make sure your social media looks the part.","We plan, design and write your social media content around what you sell, what you want people to know and what matters to your business. No more struggling to figure out what to post or leaving your page inactive."],get:["A tailored content plan built around your products, services, promotions and important dates.","Professionally designed feed posts and Stories that reflect your brand identity.","Captions written to communicate your message, spark conversations and encourage action.","A fresh batch of ready-to-publish content delivered every two weeks or monthly."]};
const adMade=p=>{let f=0,s=0,c=0;p.g.forEach(g=>{const t=g[1];if(t.indexOf("Feed ad")===0)f++;else if(t.indexOf("Story ads, set")===0||t==="Story ads")s+=3;else if(t.indexOf("Story ad")===0)s++;else c++});
 const n=(k,a,b)=>k+" "+(k===1?a:b),l=[];if(f)l.push(n(f,"feed ad","feed ads"));if(s)l.push(n(s,"Instagram Story","Instagram Stories"));if(c)l.push(n(c,"campaign image","campaign images"));
 return "Shown above: "+(l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l[0])+" created for "+p.t+"."};
const WEBP={h:"Need a professional website without waiting weeks?",p:["We build quality, modern websites using AI-powered technology and professional creative direction. From design to development, our streamlined process means your website can be ready for live deployment within 48 hours. Get a professional online presence faster, without compromising on quality."],get:["A professionally designed website tailored to your business, brand and goals.","AI-powered design and development for faster project delivery.","Mobile-responsive layouts that look great across phones, tablets and desktops.","A completed website, ready for live deployment within 48 hours."]};
const webMade=p=>{const a=p.about||p.made[0];return "Shown here: "+a.charAt(0).toLowerCase()+a.slice(1)+"."};
const webBody=p=>'<div class="ca"><span class="lbl adk">AI website design</span><h2 id="ct">'+esc(p.t)+'</h2><p class="adm">'+esc(webMade(p))+'</p>'
 +(p.live?'<a class="live" href="'+esc(p.live)+'" target="_blank" rel="noopener"><span>View live website</span><i>'+svg("ext",18)+'</i></a>':"")
 +'<div class="pitch"><h3>'+WEBP.h+'</h3>'+WEBP.p.map(x=>'<p>'+x+'</p>').join("")+'</div></div>'
 +'<div class="cz"><div><span class="lbl">What you get</span><ul class="made">'+WEBP.get.map(x=>'<li>'+svg("star",16)+'<span>'+x+'</span></li>').join("")+'</ul></div>'
 +'<div class="want"><div><h3>Want a website like this for your business?</h3><p>Tell us about your business and what you need. We will take care of the rest.</p></div><a class="btn" href="'+esc(cHref(p.c))+'"><span>Get your website</span><i>'+svg("heart",22)+'</i></a></div></div>';
const adBody=p=>'<div class="ca"><span class="lbl adk">Social media content</span><h2 id="ct">'+esc(p.t)+'</h2><p class="adm">'+esc(adMade(p))+'</p>'
 +'<div class="pitch"><h3>'+ADP.h+'</h3>'+ADP.p.map(x=>'<p>'+x+'</p>').join("")+'</div></div>'
 +'<div class="cz"><div><span class="lbl">What you get</span><ul class="made">'+ADP.get.map(x=>'<li>'+svg("star",16)+'<span>'+x+'</span></li>').join("")+'</ul></div>'
 +'<div class="want"><div><h3>Ready to give your social media a lift?</h3><p>Tell us about your business. We will help you turn your ideas, products and offers into content worth sharing.</p></div><a class="btn" href="'+esc(cHref(p.c))+'"><span>Let\'s create your content</span><i>'+svg("heart",22)+'</i></a></div></div>';
const VIDP={h:"Want videos that make your brand impossible to ignore?",p:["We create captivating AI-powered videos that bring ideas, products and brands to life. From cinematic advertisements and UGC-style content to virtual influencers and AI-generated brand storytelling, we combine creative direction, AI technology and professional editing to produce videos that capture attention and give your brand a distinctive presence."],get:["AI-generated advertisements and promotional videos tailored to your brand and campaign goals.","UGC-style videos featuring realistic AI creators and product experiences.","Virtual influencers and AI characters that bring personality and storytelling to your brand.","Professionally edited videos ready to publish across your preferred platforms."]};
const promoRow=q=>q?(q.free?'<div class="buyrow" style="background:var(--mint)"><div><b>The prompt is free</b><span>'+esc(q.t)+'</span></div><button type="button" class="buy" data-open="'+q.id+'">Get the prompt</button></div>'
   :'<div class="buyrow"><div><b>The prompt is for sale</b><span>'+esc(q.t)+', '+q.price+'</span></div><button type="button" class="buy" data-open="'+q.id+'">See the prompt</button></div>'):"";
const vidBody=p=>'<div class="ca"><span class="lbl adk">AI video production</span><h2 id="ct">'+esc(p.t)+'</h2><p class="adm">'+esc(webMade(p))+'</p>'
 +'<div class="pitch"><h3>'+VIDP.h+'</h3>'+VIDP.p.map(x=>'<p>'+x+'</p>').join("")+'</div></div>'
 +'<div class="cz"><div><span class="lbl">What you get</span><ul class="made">'+VIDP.get.map(x=>'<li>'+svg("star",16)+'<span>'+x+'</span></li>').join("")+'</ul></div>'
 +promoRow(p.pr&&byId(p.pr))
 +'<div class="want"><div><h3>Ready to bring your ideas to life?</h3><p>Whether you need an engaging product video, UGC-style content or your own virtual influencer, let us create something worth watching.</p></div><a class="btn" href="'+esc(cHref(p.c))+'"><span>Create your AI video</span><i>'+svg("heart",22)+'</i></a></div></div>';
const caseBody=p=>{if(p.c==="Ad Images"&&p.g)return adBody(p);if(p.c==="Website")return webBody(p);if(p.c==="AI Videos")return vidBody(p);const q=p.pr&&byId(p.pr);
 return '<div class="ctags">'+tagRow(p)+'</div><h2 id="ct">'+esc(p.t)+'</h2>'
 +(p.rev?'<blockquote class="rev"><b>Prime\'s review</b>"'+esc(p.rev)+'"</blockquote>':'')
 +'<div><span class="lbl">'+(p.price||p.free?"What you get":"What we made")+'</span><ul class="made">'+p.made.map(x=>'<li>'+svg("star",16)+'<span>'+esc(x)+'</span></li>').join("")+'</ul></div>'
 +(p.w?'<p class="with">'+esc(p.w)+'</p>':"")
 +(p.live?'<a class="live" href="'+esc(p.live)+'" target="_blank" rel="noopener"><span>View live website</span><i>'+svg("ext",18)+'</i></a>':"")
 +(p.price?'<div class="buyrow"><div><b>Buy this prompt</b><span>Sample price. Checkout moves to Contra soon.</span></div><b>'+p.price+'</b>'+buyBtn(p)+'</div>':"")
 +(p.free?freeBox(p):"")
 +(q?(q.free?'<div class="buyrow" style="background:var(--mint)"><div><b>The prompt is free</b><span>'+esc(q.t)+'</span></div><button type="button" class="buy" data-open="'+q.id+'">Get the prompt</button></div>'
   :'<div class="buyrow"><div><b>The prompt is for sale</b><span>'+esc(q.t)+', '+q.price+'</span></div><button type="button" class="buy" data-open="'+q.id+'">See the prompt</button></div>'):"")
 +(w=>'<div class="want"><div><h3>'+w[0]+'</h3><p>'+w[1]+'</p></div><a class="btn" href="'+esc(cHref(p.c))+'"><span>'+w[2]+'</span><i>'+svg("heart",22)+'</i></a></div>')(WANT[p.c]||WANT._)};
const gEnds=()=>{const g=cm.querySelector(".gal"),b=cm.querySelectorAll("[data-g]");if(!g||b.length<2)return;b[0].disabled=g.scrollLeft<4;b[1].disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4};
const fitLv=()=>{};
const openCase=id=>{const p=byId(id);if(!p)return;const col=PANEL[p.c];
 cm.style.setProperty("--cb","var("+(p.cb||col[0])+")");cm.style.setProperty("--cc","var("+(p.cb?"--cream":col[1])+")");
 const mm=p.res||p.m;const cg=dlg.querySelector(".cgrid"),ad=p.c==="Ad Images"&&!!p.g;const lvp=!!p.pages,web=p.c==="Website";cg.classList.toggle("wide",!!mm.wide||ad||lvp||web);cg.classList.toggle("lvp",lvp);cg.classList.toggle("web",web);cg.classList.toggle("ads",ad||web);cm.innerHTML=caseMedia(p);cb.innerHTML=caseBody(p);if(!dlg.open)dlg.showModal();fitLv();dlg.querySelector(".cgrid").scrollTop=0;history.replaceState(null,"","#p-"+id);const gl=cm.querySelector(".gal");if(gl){gl.addEventListener("scroll",gEnds,{passive:true});const wd=i=>{if(i.naturalWidth>i.naturalHeight)i.classList.add("wd")};gl.querySelectorAll("img").forEach(i=>{i.addEventListener("load",()=>{wd(i);gEnds()});if(i.complete)wd(i)});gEnds()}};
const promptText=(id,step)=>{const p=byId(id),s=p&&PRM[p.cp];if(!s)return"";if(step!=null&&step!=="")return s[+step][1];return s.length>1?s.map(x=>x[0]+"\n"+x[1]).join("\n\n"):s[0][1]};
const copyText=t=>navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t):new Promise((ok,no)=>{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0;top:0";document.body.appendChild(a);a.select();const r=document.execCommand("copy");a.remove();r?ok():no()});
const copyPrompt=(id,step,btn)=>{const t=promptText(id,step);if(!t)return;
 copyText(t).then(()=>{const keep=btn._k||btn.innerHTML;btn._k=keep;btn.classList.add("done");btn.innerHTML=svg("check",14)+"<b>Copied</b>";$("live").textContent="Prompt copied.";
  clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.classList.remove("done");btn.innerHTML=keep;btn._k=null;$("live").textContent=""},1800)}).catch(()=>{openCase(id)})};
const onCard=e=>{const k=e.target.closest(".cp");if(k){e.preventDefault();copyPrompt(k.dataset.cp,null,k);return}
 const c=e.target.closest(".card"),a=c&&c.querySelector(".frame");if(!a)return;e.preventDefault();openCase(a.dataset.id)};
grid.addEventListener("click",onCard);pgrid.addEventListener("click",onCard);
$("cx").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg){dlg.close();return}
 const o=e.target.closest("[data-open]");if(o){openCase(o.dataset.open);return}
 const y=e.target.closest("[data-copy]");if(y){copyPrompt(y.dataset.copy,y.dataset.step,y);return}
 const lt=e.target.closest("[data-lv]");if(lt){const n=+lt.dataset.lv;cm.querySelectorAll("[data-lv]").forEach((b,i)=>{b.classList.toggle("on",i===n);b.setAttribute("aria-selected",i===n)});cm.querySelectorAll(".lvpane").forEach((d,i)=>d.hidden=i!==n);fitLv();return}
 const z=e.target.closest("[data-z]");if(z){zOpen(byId((location.hash||"").slice(3)),+z.dataset.z);return}
 const b=e.target.closest("[data-g]");if(b){const g=dlg.querySelector(".gal");g.scrollBy({left:(+b.dataset.g)*(g.classList.contains("ads")?g.firstElementChild.offsetWidth+14:g.clientWidth*.7),behavior:"smooth"})}});
/* full screen view of one gallery image: tap to zoom, swipe or arrows to move */
const zd=document.createElement("dialog");zd.id="zoom";zd.setAttribute("aria-label","Full screen image");
zd.innerHTML='<div class="zs"><img alt=""></div><div class="zbar"><button type="button" data-zg="-1" aria-label="Previous image">'+svg("al",22)+'</button><span class="zc"></span><button type="button" data-zg="1" aria-label="Next image">'+svg("ar",22)+'</button></div><button class="x" type="button" data-zx aria-label="Close full screen">&times;</button>';
document.body.appendChild(zd);
const zs=zd.querySelector(".zs"),zim=zs.querySelector("img"),zc=zd.querySelector(".zc"),zb=zd.querySelectorAll("[data-zg]");let zl=[],zi=0;
const zShow=i=>{zi=Math.max(0,Math.min(zl.length-1,i));zs.classList.remove("big");zim.src=zl[zi][0];zc.textContent=zl[zi][1]+(zl.length>1?"  ·  "+(zi+1)+" / "+zl.length:"");zb[0].disabled=zi===0;zb[1].disabled=zi===zl.length-1};
const zOpen=(p,i)=>{if(!p||!p.g)return;zl=p.g;zShow(i);zd.showModal()};
zd.addEventListener("click",e=>{if(e.target.closest("[data-zx]")){zd.close();return}
 const b=e.target.closest("[data-zg]");if(b){zShow(zi+(+b.dataset.zg));return}
 if(e.target===zim){const big=!zs.classList.contains("big");if(big){const r=zim.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;zs.classList.add("big");zs.scrollLeft=fx*zs.scrollWidth-zs.clientWidth/2;zs.scrollTop=fy*zs.scrollHeight-zs.clientHeight/2}else zs.classList.remove("big");return}
 if(e.target===zs||e.target===zd)zd.close()});
zd.addEventListener("keydown",e=>{if(e.key==="ArrowRight")zShow(zi+1);if(e.key==="ArrowLeft")zShow(zi-1)});
let zt=null;zs.addEventListener("touchstart",e=>{zt=e.touches.length===1&&!zs.classList.contains("big")?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
zs.addEventListener("touchend",e=>{if(!zt||(window.visualViewport&&visualViewport.scale>1.05))return;const t=e.changedTouches[0],dx=t.clientX-zt[0],dy=t.clientY-zt[1];zt=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)zShow(zi+(dx<0?1:-1))},{passive:true});
zd.addEventListener("close",()=>{zim.removeAttribute("src");const g=dlg.open&&cm.querySelector(".gal"),f=g&&g.children[zi];if(f)g.scrollTo({left:f.offsetLeft-(g.clientWidth-f.offsetWidth)/2})});
dlg.addEventListener("close",()=>{cm.innerHTML="";if(location.hash.indexOf("#p-")===0)history.replaceState(null,"","#work")});
if(location.hash.indexOf("#p-")===0)openCase(location.hash.slice(3));

/* process */
const STEPS=[["You get in touch.","Prime reads it. Eventually.","Tick the services you want and tell us your budget. It takes two minutes.","03_kibble","--lilac"],["We make it.","Prime supervises from a cushion.","Drafts arrive in rounds, with room for your changes.","08_heart_cushion","--peach"],["You get it.","Prime takes the credit.","Final files, ready to post. The prompts too, if you want them.","05_gift_box","--butter"]];
$("steps").innerHTML=STEPS.map((s,i)=>'<article class="step"><div class="top" style="background:var('+s[4]+')"><img src="../img/st_'+s[3]+'.webp" alt="" loading="lazy"></div><div class="bd"><small>Step '+(i+1)+'</small><h3>'+s[0]+'</h3><p class="pv">'+s[1]+'</p><p class="rl">'+s[2]+'</p></div></article>').join("");
}

if($("f")){

/* the contact form */
const SV=["Website","AI Videos","Brand Identity","Ad Images"];
const SC=[["--lp"],["--violet",1],["--lilac"],["--mint"]];
$("chips").innerHTML=SV.map((s,i)=>'<label class="chip" style="--c:var('+SC[i][0]+')'+(SC[i][1]?";--ct:var(--cream)":"")+'"><input type="checkbox" id="sv'+i+'" value="'+s+'"><span>'+s+'</span></label>').join("");
const qp=new URLSearchParams(location.search);
qp.getAll("svc").forEach(s=>{const i=SV.indexOf(s);if(i>-1)$("sv"+i).checked=true});
if(qp.get("note"))$("ms").value=qp.get("note");
/* Prime has an opinion about whatever gets ticked */
const SAY=["A website. Somewhere to be admired.","Videos. I assume I am in them.","A brand identity. I do love a makeover.","Ad images. I am very hard to scroll past."];
const pline=$("pline"),psay=$("psay"),say=()=>{const on=SV.map((s,i)=>i).filter(i=>$("sv"+i).checked),n=on.length;
 const t=!n?"Tick something. I will wait. Briefly.":n==1?SAY[on[0]]:n==2?"Two things. Ambitious. I respect it.":n<SV.length?"Somebody came prepared.":"Everything. We are going to get along.";
 if(pline.textContent!==t){pline.textContent=t;psay.classList.remove("in");void psay.offsetWidth;psay.classList.add("in")}};
const burst=el=>{if(still)return;const r=el.getBoundingClientRect();for(let i=0;i<7;i++)add(r.left+r.width*Math.random(),r.top+r.height*Math.random())};
$("chips").addEventListener("change",e=>{const c=e.target,s=c.nextElementSibling;say();if(c.checked){s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop");burst(s)}});
say();
const f=$("f"),msg=$("msg"),MAIL="hello.mayaandprime@gmail.com";const hc=human(f,"contact");
f.addEventListener("submit",async e=>{e.preventDefault();
 const picked=SV.filter((s,i)=>$("sv"+i).checked),nm=$("nm").value.trim(),em=$("em").value.trim();msg.className="";
 if(!picked.length){msg.className="err";msg.textContent="Tick at least one service. Prime refuses to guess.";return}
 if(!nm||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){msg.className="err";msg.textContent="We need your name and a real email address to reply.";return}
 $("svh").value=picked.join(", ");const b=f.querySelector(".send");b.disabled=true;msg.textContent="Sending.";
 try{const fd=new FormData(f);if(fd.get("bot-field")||TOOFAST())throw new Error("bot");
  const d={_subject:"[Services] New project from "+nm+": "+picked.join(", "),"Form":"Services enquiry (contact page)",_kind:"services",_replyto:em,Name:nm,Email:em,Services:picked.join(", "),Budget:$("bd").value,"When to start":$("tl").value,"Found us":$("src").value||"Not said",Message:$("ms").value.trim()||"(none)"};
  await sendForm(d,nm,hc);f.reset();say();msg.className="ok";msg.textContent="Thank you, "+nm+". We have your message, and Maya will reply by email.";
  const g=new Image();g.src="../img/hs_05_gift_box.webp";g.alt="";msg.prepend(g);burst(msg);}
 catch(_){const body="Services: "+picked.join(", ")+"\nName: "+nm+"\nEmail: "+em+"\nBudget: "+$("bd").value+"\nTimeline: "+$("tl").value+"\nFound us: "+($("src").value||"Not said")+"\n\n"+$("ms").value.trim();
  msg.className="err";msg.textContent="The form did not send. Your answers are safe.";
  const a=document.createElement("a");a.className="buy";a.href="mailto:"+MAIL+"?subject="+encodeURIComponent("[Services] New project from "+nm+": "+picked.join(", "))+"&body="+encodeURIComponent(body);a.textContent="Send it by email instead";msg.appendChild(a)}
 b.disabled=false});

}

/* brand partnerships page */
if($("m4")){const IND=[["Fashion","--lp"],["Beauty","--sun"],["Lifestyle","--mint"],["Technology","--lilac"],["Food & Beverage","--peach"],["Travel","--butter"],["Entertainment","--lp"],["Consumer products","--mint"]];
 const r=IND.map(x=>'<span style="background:var('+x[1]+')">'+svg("star")+esc(x[0])+'</span>').join("");$("m4").innerHTML=r+r+r+r}
if($("pf")){
const PK=["Sponsored Content","Product Placement","Brand Campaign","Brand Ambassadorship","Creative Collaboration","Other"];
const PKC=[["--lp"],["--sun"],["--mint"],["--lilac"],["--peach"],["--wine",1]];
$("pchips").innerHTML=PK.map((s,i)=>'<label class="chip" style="--c:var('+PKC[i][0]+')'+(PKC[i][1]?";--ct:var(--cream)":"")+'"><input type="checkbox" id="pk'+i+'" value="'+s+'"><span>'+s+'</span></label>').join("");
const pburst=el=>{if(still)return;const r=el.getBoundingClientRect();for(let i=0;i<7;i++)add(r.left+r.width*Math.random(),r.top+r.height*Math.random())};
$("pchips").addEventListener("change",e=>{const s=e.target.nextElementSibling;if(e.target.checked){s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop");pburst(s)}});
const hpf=human($("pf"),"partnership");const pf=$("pf"),pmsg=$("pmsg"),PMAIL="hello.mayaandprime@gmail.com",EM=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const LINK=v=>/^@[\w.]{2,}$/.test(v)||/^(https?:\/\/)?[^\s/@]+\.[^\s/@]{2,}(\/\S*)?$/i.test(v);
const CHECK={pnm:v=>v?"":"Please enter your full name.",pem:v=>!v?"Please enter your work email.":EM.test(v)?"":"That email address does not look right.",pco:v=>v?"":"Please enter your company or brand name.",pweb:v=>!v||LINK(v)?"":"Add a website (yourbrand.com) or a social handle (@yourbrand)."};
const mark=id=>{const el=$(id),t=CHECK[id](el.value.trim());$("e-"+id).textContent=t;if(t)el.setAttribute("aria-invalid","true");else el.removeAttribute("aria-invalid");return!t};
Object.keys(CHECK).forEach(id=>{$(id).addEventListener("input",()=>{if($(id).getAttribute("aria-invalid"))mark(id)});$(id).addEventListener("blur",()=>{if($(id).value.trim())mark(id)})});
pf.addEventListener("submit",async e=>{e.preventDefault();pmsg.className="fmsg";pmsg.textContent="";
 const bad=Object.keys(CHECK).filter(id=>!mark(id));
 if(bad.length){pmsg.className="fmsg err";pmsg.textContent=bad.length===1?"One field needs a look before this can send.":bad.length+" fields need a look before this can send.";$(bad[0]).focus();return}
 if($("phoney").value||TOOFAST())return;
 const v=id=>$(id).value.trim(),kinds=PK.filter((s,i)=>$("pk"+i).checked),nm=v("pnm"),em=v("pem"),co=v("pco");
 const d={_subject:"[Partnership] Brand deal from "+co,"Form":"Brand partnership (partnerships page)",_kind:"partnership",_replyto:em,"Full name":nm,"Work email":em,"Company or brand":co,"Website or social":v("pweb")||"Not given",Industry:v("pind")||"Not said","Type of collaboration":kinds.join(", ")||"Not said","Campaign details":v("pms")||"(none)","Proposed budget":v("pbd")||"Not said","Campaign timeline":v("ptl")||"Not said"};
 const b=pf.querySelector(".send");b.disabled=true;pmsg.textContent="Sending.";
 try{await sendForm(d,nm+", "+co,hpf);
  pf.reset();pmsg.className="fmsg ok";pmsg.textContent="Thank you, "+nm+". Your partnership enquiry for "+co+" is with us. Maya will reply to "+em+" by email.";
  const g=new Image();g.src="../img/hs_05_gift_box.webp";g.alt="";pmsg.prepend(g);pburst(pmsg)}
 catch(_){const body=Object.keys(d).filter(k=>k[0]!=="_").map(k=>k+": "+d[k]).join("\n");
  pmsg.className="fmsg err";pmsg.textContent="The form did not send, so nothing reached us yet. Your answers are still here.";
  const a=document.createElement("a");a.className="buy";a.href="mailto:"+PMAIL+"?subject="+encodeURIComponent(d._subject)+"&body="+encodeURIComponent(body);a.textContent="Send it by email instead";pmsg.appendChild(a)}
 b.disabled=false});
}
/* a gentle reveal for the partnership cards */
if(!still&&"IntersectionObserver" in window){const els=document.querySelectorAll(".ocard,.pnote,.pccard");if(els.length){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{rootMargin:"0px 0px -8% 0px"});
 els.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add("rv");if(el.classList.contains("ocard"))el.style.setProperty("--rd",(i%3)*.08+"s");io.observe(el)})}}

/* sparkles */
const cv=$("spark"),cx=cv.getContext("2d");let PT=[],W=0,H=0,run=false,lx=-99,ly=-99;
const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
size();addEventListener("resize",size);
const C=["#F89ABF","#E8287A","#FBBD2C","#D896F7","#FEF7EF","#FDBA90","#A9FBED"];
const star=p=>{const s=p.s,k=s*.26;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=p.c;cx.beginPath();cx.moveTo(0,-s);cx.quadraticCurveTo(k,-k,s,0);cx.quadraticCurveTo(k,k,0,s);cx.quadraticCurveTo(-k,k,-s,0);cx.quadraticCurveTo(-k,-k,0,-s);cx.fill();cx.restore()};
const loop=()=>{run=true;cx.clearRect(0,0,W,H);PT=PT.filter(p=>p.l>0);for(const p of PT){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.r+=p.vr;p.l-=.016;star(p)}if(PT.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,W,H)}};
const add=(x,y)=>{for(let i=0;i<2;i++)PT.push({x:x+(Math.random()-.5)*10,y:y+(Math.random()-.5)*10,vx:(Math.random()-.5)*1.4,vy:Math.random()*.6,s:Math.random()*5+3,r:Math.random()*3,vr:(Math.random()-.5)*.2,c:C[Math.random()*C.length|0],l:1});if(PT.length>260)PT.splice(0,PT.length-260);if(!run)loop()};
if(!still)addEventListener("pointermove",e=>{if(Math.hypot(e.clientX-lx,e.clientY-ly)<6)return;lx=e.clientX;ly=e.clientY;add(lx,ly)},{passive:true});
}

/* questions: open and close smoothly instead of snapping */
(()=>{
 const calm=matchMedia("(prefers-reduced-motion: reduce)");
 const ease="cubic-bezier(.22,.8,.24,1)";
 function run(d){
  const s=d.querySelector("summary");if(!s)return;
  const closing=d.open&&!d._closing;
  if(d._a)d._a.cancel();if(d._f)d._f.cancel();
  const from=d.getBoundingClientRect().height;
  d.style.overflow="hidden";
  let to;
  if(closing){d._closing=true;to=s.getBoundingClientRect().height+(d.offsetHeight-d.clientHeight)}
  else{d._closing=false;d.open=true;to=d.scrollHeight+(d.offsetHeight-d.clientHeight);}
  const dur=Math.min(420,Math.max(240,Math.abs(to-from)*1.6));
  d._a=d.animate({height:[from+"px",to+"px"]},{duration:dur,easing:ease});
  const body=[...d.children].filter(x=>x!==s);
  d._f=body.length?body[0].animate({opacity:closing?[1,0]:[0,1],transform:closing?["none","translateY(-4px)"]:["translateY(-4px)","none"]},{duration:closing?dur*.6:dur,easing:ease,fill:"both"}):null;
  d.classList.toggle("is-closing",closing);
  d._a.onfinish=()=>{if(closing)d.open=false;d.classList.remove("is-closing");d._closing=false;d.style.overflow="";d._a=null;if(d._f){d._f.cancel();d._f=null}};
 }
 document.addEventListener("click",e=>{
  const s=e.target.closest("summary");if(!s)return;
  const d=s.parentElement;if(!d||d.tagName!=="DETAILS"||calm.matches)return;
  e.preventDefault();run(d);
 });
})();

/* Blueprint page: open the sample pages full screen so they can be read */
(()=>{
 const figs=[...document.querySelectorAll(".bstrip figure")];if(!figs.length||document.getElementById("zoom"))return;
 const list=figs.map(f=>{const im=f.querySelector("img"),n=(im.getAttribute("src").match(/bookpage_(\d+)/)||[])[1];return [n?"bookpage_"+n+"_lg.jpg":im.src,n?"Page "+n:"A page from The Blueprint"]});
 const ar=d=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const zd=document.createElement("dialog");zd.id="zoom";zd.setAttribute("aria-label","A page from The Blueprint");
 zd.innerHTML='<div class="zs"><img alt=""></div><div class="zbar"><button type="button" data-zg="-1" aria-label="Previous page">'+ar("M19 12H6M11.5 6l-6 6 6 6")+'</button><span class="zc"></span><button type="button" data-zg="1" aria-label="Next page">'+ar("M5 12h13M12.5 6l6 6-6 6")+'</button></div><button class="x" type="button" data-zx aria-label="Close">&times;</button>';
 document.body.appendChild(zd);
 const zs=zd.querySelector(".zs"),zim=zs.querySelector("img"),zc=zd.querySelector(".zc"),zb=zd.querySelectorAll("[data-zg]");let zi=0;
 const show=i=>{zi=Math.max(0,Math.min(list.length-1,i));zs.classList.remove("big");zim.src=list[zi][0];zim.alt=list[zi][1]+" of The Blueprint";zc.textContent=list[zi][1]+"  ·  "+(zi+1)+" / "+list.length;zb[0].disabled=zi===0;zb[1].disabled=zi===list.length-1};
 figs.forEach((f,i)=>{f.classList.add("zoomable");f.tabIndex=0;f.setAttribute("role","button");f.setAttribute("aria-label","Open "+list[i][1]+" full screen");
  f.addEventListener("click",()=>{show(i);zd.showModal()});
  f.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(i);zd.showModal()}})});
 zd.addEventListener("click",e=>{if(e.target.closest("[data-zx]")){zd.close();return}
  const b=e.target.closest("[data-zg]");if(b){show(zi+(+b.dataset.zg));return}
  if(e.target===zim){const big=!zs.classList.contains("big");if(big){const r=zim.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;zs.classList.add("big");zs.scrollLeft=fx*zs.scrollWidth-zs.clientWidth/2;zs.scrollTop=fy*zs.scrollHeight-zs.clientHeight/2}else zs.classList.remove("big");return}
  if(e.target===zs||e.target===zd)zd.close()});
 zd.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(zi+1);if(e.key==="ArrowLeft")show(zi-1)});
 let zt=null;zs.addEventListener("touchstart",e=>{zt=e.touches.length===1&&!zs.classList.contains("big")?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
 zs.addEventListener("touchend",e=>{if(!zt||(window.visualViewport&&visualViewport.scale>1.05))return;const t=e.changedTouches[0],dx=t.clientX-zt[0],dy=t.clientY-zt[1];zt=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(zi+(dx<0?1:-1))},{passive:true});
 zd.addEventListener("close",()=>zim.removeAttribute("src"));
})();

/* footer year follows the calendar, so it moves to the new year on 1 January by itself */
document.querySelectorAll(".yr").forEach(e=>{e.textContent=new Date().getFullYear()});
