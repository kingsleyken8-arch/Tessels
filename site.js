{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const IC={heart:'<path d="M12 20.5s-7.5-4.6-9.2-9.3C1.7 7.9 4 4.5 7.4 4.5c2 0 3.6 1.2 4.6 2.8 1-1.6 2.6-2.8 4.6-2.8 3.4 0 5.7 3.4 4.6 6.7-1.7 4.7-9.2 9.3-9.2 9.3z" fill="currentColor"/>',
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
const PILLS=[["Websites","star","--lp"],["AI videos","cam","--violet",1],["Brand identity","heart","--cream"],["Ad images","eye","--mint"],["Prompts","play","--sun"],["Run by a chihuahua","heart","--tang"],["Side-eye included","eye","--lilac"],["Paid in treats","pearl","--mp",1]];
const pillRow=PILLS.map(t=>'<span style="background:var('+t[2]+');color:var('+(t[3]?"--cream":"--wine")+')">'+svg(t[1])+t[0]+'</span>').join("");
["m1","m3"].forEach(i=>{if($(i))$(i).innerHTML=pillRow+pillRow+pillRow+pillRow});
const ST=["01_selfie","07_back_to_back","02_confessional","08_heart_cushion","03_kibble","09_in_full_bloom","04_tote","10_tea_time","05_gift_box","11_pedicure","06_the_date","12_big_bow"];
const stRow=ST.map(s=>'<img src="img/st_'+s+'.png" alt="" loading="lazy">').join("");
if($("m2"))$("m2").innerHTML=stRow+stRow;

/* social links */
const SOC=[
["Instagram","https://www.instagram.com/mayaandprime/",'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.2" cy="6.8" r="1.35" fill="currentColor"/>'],
["TikTok","https://www.tiktok.com/@mayaandprime",'<path d="M9.4 11.1a4.2 4.2 0 1 0 4.2 4.2V3c.2 3 2.5 5.1 5.6 5.3" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"/>'],
["YouTube","https://www.youtube.com/@mayaandprime",'<path fill="currentColor" fill-rule="evenodd" d="M6.5 5h11A4.5 4.5 0 0 1 22 9.5v5a4.5 4.5 0 0 1-4.5 4.5h-11A4.5 4.5 0 0 1 2 14.5v-5A4.5 4.5 0 0 1 6.5 5zM10 8.8v6.4l5.6-3.2z"/>'],
["Facebook","https://www.facebook.com/mayaandprime",'<path fill="currentColor" d="M13.6 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8.2v3h2.5V21z"/>']];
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
 G={W0,cx:W0+gap+RR,a,Hp:inner.offsetHeight,nl:nr.left,nt:Math.max(0,nr.top),vw};D.classList.add("td-on");size();draw()};
const draw=()=>{if(!G)return;const {W0,cx,a,Hp}=G,o=S.o.x,e=S.e.x,i=S.i.x,st=nav.style;
 const dx=lerp(W0-RR,cx,i)-2.5*e,rd=RR*(1-.06*e),p=Math.max(cl(1-i*1.25),cl(o/.42)),q=Math.max(0,(o-.42)/.58);
 if(q>0)rect(bodyR,-a*q,0,cx+RR+2*a*q,H+Hp*q,RR);else rect(bodyR,0,0,W0,H,RR);
 tearP.setAttribute("d",tear(W0,dx,rd,p,e));
 st.setProperty("--sx",n2(a*q)+"px");st.setProperty("--k",n2(cl(o)));st.setProperty("--e",n2(e));st.setProperty("--bx",n2(dx-cx)+"px");st.setProperty("--io",n2(cl(i*1.6-.2)));
 if(q>.004){st.setProperty("--py",H+"px");panel.style.clipPath="inset(0 0 "+n2(Hp*(1-cl(q)))+"px 0)";panel.style.visibility="visible"}else panel.style.visibility="hidden"};
const setOpen=s=>{if(open===s)return;open=s;S.i.t=1;D.classList.toggle("td-open",s);btn.setAttribute("aria-expanded",s);D.style.overflow=s?"hidden":"";size();to(S.o,s?1:0)};
btn.addEventListener("pointerdown",()=>to(S.e,1));
["pointerup","pointerleave","pointercancel"].forEach(t=>btn.addEventListener(t,()=>to(S.e,0)));
btn.addEventListener("click",()=>setOpen(!open));
document.addEventListener("click",e=>{if(open&&(e.target.closest("[data-td]")||!e.target.closest("#nav")))setOpen(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){setOpen(false);btn.focus()}});
phone.addEventListener("change",()=>{setOpen(false);measure()});addEventListener("pageshow",e=>{if(e.persisted)setOpen(false)});
new ResizeObserver(measure).observe(nav);addEventListener("resize",measure);document.fonts.ready.then(measure);
/* the counts under each link: the homepage works them out, and the contact page remembers them */
try{const tx=JSON.parse(localStorage.getItem("mp-menu")||"[]");document.querySelectorAll(".td-row small").forEach((el,n)=>{if(typeof tx[n]==="string"&&tx[n])el.textContent=tx[n]})}catch(_){}
/* the drop slides out of the pill once the page has settled */
measure();setTimeout(()=>to(S.i,1),still?0:350);
}
/* every enquiry goes to the contact page, with the service ticked and the note filled in */
const cHref=(s,n)=>"contact.html?"+new URLSearchParams(n?{svc:s,note:n}:{svc:s}).toString();

/* questions: on the homepage and the contact page */
const QS=[["Can I speak to Prime directly?","You will speak to Maya. Prime will be in the room, facing the other way."],["How much does it cost?","It depends on what you need. Put your budget in the form and we will tell you honestly what it buys."],["How long does it take?","A short AI video can take days. A brand identity or a website takes longer. You get real dates on the first call."],["Do you really sell the prompts?","Yes, and some are free. Scroll down to Prompts and pick Free or Paid under Pricing. Each one is the exact prompt behind a Maya 'n' Prime video or image."],["Is Prime a real dog?","Prime and Maya are made with AI. The attitude is entirely real."],["Why is a chihuahua in charge?","Nobody remembers agreeing to it. She was sitting in the big chair one morning, and that was that."]];
if($("qs"))$("qs").innerHTML=QS.map(q=>'<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>').join("");

if($("grid")){
/* the work */
const LOOKS=[["28dea196","Rust beret","Parisian, allegedly. Has never been to Paris."],["75e94146","Pearl glam","The sunglasses are bigger than her head. That is the point."],["f167ed90","Pink ruffles","Dressed for a party she was not invited to. Went anyway."],["3e2d5c25","Red latex","Villain era. Nobody was harmed. Several were judged."],["99db6811","Green bow","The bow is bigger than her, on purpose."],["cbc48429","Lilac tutu","Ballet lessons taken: none. Confidence: enormous."]];
const LOOKG=LOOKS.map(l=>["img/look_"+l[0]+".jpg",l[1]+". "+l[2]]);
const RUING=[["img/shoot_crouch.jpg","In full bloom. Two ruffs, one mood."],["img/shoot_stand.jpg","Twinning, obviously. Matching outfits were her idea."]];
const SETG=[["img/set_violet.jpg","The violet room"],["img/set_dark.jpg","The dark room"]];
const VP={k:"vid",src:"vid/prime.mp4",poster:"img/v_prime.jpg"},VM={k:"vid",src:"vid/maya.mp4",poster:"img/v_maya.jpg"};
const VPF={k:"vid",src:"vid/perfume.mp4",poster:"img/vp_perfume.jpg",pv:"vid/perfume_card.mp4",pp:"img/vc_perfume.jpg"},VVT={k:"vid",src:"vid/vitamins.mp4",poster:"img/vp_vitamins.jpg",pv:"vid/vitamins_card.mp4",pp:"img/vc_vitamins.jpg"},VBY={k:"vid",wide:1,src:"vid/baryons.mp4",poster:"img/vp_baryons.jpg",pv:"vid/baryons_card.mp4",pp:"img/vc_baryons.jpg"};
const MAGI="Made on Higgsfield with Magi-2.",SEED="Made on Higgsfield with Seedream.";
const PRM={"stickers": [["The prompt", "Match the attached sticker sheet exactly: the same drawing style, line weight, colours, white borders and the same Maya and Prime, drawn as six new stickers. A sheet of six die-cut stickers arranged with space between them on a plain warm cream background, each sticker a small illustrated scene with a thick clean white border following its outline and a soft drop shadow beneath. Style: loose hand-drawn ink illustration with confident dark oxblood brown ink lines, scratchy cross-hatching for dark hair and dark clothing, and flat spot colour fills in soft peony pink, tangerine orange and deep oxblood, with cream fills for light areas, like a modern lifestyle brand sticker pack. The two characters match the attached references: Maya, a young woman with warm deep brown skin filled in a flat warm brown, very long voluminous dark spiral curls drawn as ink loops, and oversized white sunglasses; Prime, a tiny white smooth-coated chihuahua with huge upright pointed ears with pink insides, a half-lidded side-eye, a small smirk, a tangerine beret and a pearl collar. Sticker one: Maya and Prime stand back to back, Maya with her arms crossed and Prime with her front paws crossed, chins lifted. Sticker two: Prime lounges on a plump peony pink heart-shaped cushion, filing her tiny claws with a nail file, eyes half closed. Sticker three: Maya and Prime peek out of matching giant pleated ruffs in soft peony pink, their faces framed like the centres of two flowers. Sticker four: Prime sips from a tiny peony pink teacup with curls of steam rising, eyes sliding sideways with a knowing smirk. Sticker five: Maya kneels and paints Prime's tiny toenails peony pink while Prime holds her paw out like a queen. Sticker six: Prime strikes a pose in a giant tangerine bow and a long pearl necklace, one front paw lifted. The stickers carry pictures alone, crisp lines, clean flat colour, print-ready illustration."]], "set": [["Step 1: the room", "Vertical straight-on shot of a single vacant designer stool in the middle of a circular broadcast studio, the camera at the height of the seat and facing the back wall squarely, the stool centered in the lower half of the frame with its whole shape visible from the seat to the base plate, open carpet in front of it and clear floor on both sides. The stool is a tall sculptural bar stool shaped like the letter Z, formed from one continuous band of dark espresso bent wood with a fine satin grain: a slim saddle seat on top that dips gently in the middle and lifts at both edges, folding in a tight smooth curve into a long diagonal spine that slopes down and folds again into a flat rectangular base plate resting on the floor. A thin polished chrome rod runs from beneath the seat down through a narrow slot in the diagonal spine and bends into a triangular wire footrest that lands on the base plate, catching bright highlights. The stool is turned at a three-quarter angle so the full Z profile reads clearly, lit softly from the front. Behind it, smooth curved walls in pale lilac gray run plain and clean across the whole width of the frame. Above the walls a continuous cove of violet purple light washes downward, strongest at the top and fading toward the floor. At the top of the frame a dark ceiling of fine black slats curves around the room, holding the lower edge of a large black ceiling disc with concentric rings glowing bright warm white. Plush pale blue gray carpet with a soft brushed texture covers the floor, carrying a faint violet reflection and a soft contact shadow beneath the base plate. The stool sharp and detailed, the wall and ceiling behind it slightly soft, the room quiet, still and tidy. Palette of 60% violet and lilac light, 30% deep black ceiling and dark wood, 10% bright white ring glow and chrome. Soft frontal key light on the stool, gentle falloff, clean modern digital capture, crisp natural detail, photorealistic interior photograph."], ["Step 2: the fluffy stool", "Edit the attached image. CHANGE: replace the Z-shaped wooden stool with a tall black pedestal bar stool. The new stool has a thick round seat cushion covered in plush black long-pile shearling, sitting on a slim glossy black stem that flares in one smooth trumpet curve into a wide round base on the floor. Place it in the same spot on the carpet, centered where the current stool stands, with its seat at the same height as the current seat and the same size in the frame. Soft highlights slide along the glossy stem, and a soft contact shadow sits on the carpet beneath the round base. Plain carpet with the same texture fills the area where the old base plate and chrome footrest stood. PRESERVE EXACTLY: the black ceiling disc with its glowing white rings, the dark slatted ceiling, the band of violet purple light, the smooth lilac curved wall, the pale blue gray carpet with its texture and colour, the lighting, the soft violet tone of the whole room, the camera angle, the framing and the vertical format. Everything apart from the stool stays identical to the attached image."], ["Step 3: no ceiling", "Edit the attached image. CHANGE: take out the black ceiling and the glowing white ring light at the top of the picture completely. In their place, show the smooth lilac curved wall rising all the way to the top edge of the frame. Keep the purple glow as a soft, wide wash of violet light high on the wall, brightest where the band is now and fading gently upward into a deeper violet at the top edge, with a smooth even gradient and soft edges. The upper part of the picture is wall and light only. PRESERVE EXACTLY: the black pedestal stool with its fluffy black seat, its glossy stem, its round base and its shadow, the smooth lilac curved wall below the glow, the pale blue gray carpet with its texture and colour, the lighting on the stool and floor, the soft violet tone of the whole room, the camera angle, the framing and the vertical format. Everything apart from the ceiling area stays identical to the attached image."]], "outfits": [["The prompt", "Three-panel character sheet, one image divided into three equal vertical panels separated by thin light lines, showing the exact same white Chihuahua as the attached reference character sheet in all three panels, her face, head shape, ears, nose, pure white coat and body proportions matching the reference in every detail, only the outfit changed: left panel a full-body front view standing square on all four paws facing the camera, head held level, mouth closed, entire dog from the ear tips to the paws in frame with headroom above and floor visible below, the full spread of the pointed shoulders and peplum inside the panel; center panel the exact same dog seen from directly behind at the same scale and camera distance, same four-paw stance, back of the head toward the camera, the high neck behind the head, the two sharp shoulder points, the panelled back, the angular peplum standing out round the waist, the pointed skirt panels over the hips, and the tail in view; right panel a tight close-up portrait of the same face, head and upper chest only, cropped just below the high neck with the shoulder points at the edges, head turned very slightly, face toward camera behind the sunglasses, calm commanding expression; light gray studio paper backdrop running smoothly across all three panels with a soft even vertical gradient and a subtle contact shadow beneath the paws, wearing a sculpted couture suit in high-gloss scarlet red patent leather with mirror bright highlights: a close standing collar round the throat, two large faceted shoulder pieces rising to sharp points like folded paper, a fitted body covering the chest and back cut in clean geometric panels with raised seams that meet in a V at the chest, long slim sleeves on the front legs down to just above the paws, a wide stiff peplum folded in flat angular planes that juts out round the waist with a sharp point at the front and at each side, and a skirt of long pointed panels flaring out over the hips and hind legs, four small boots in the same glossy red patent, and dramatic angular sunglasses with thick glossy red frames cut in flat sharp facets, long pointed wings sweeping up past the sides of her head, and black mirrored lenses, every individual hair of the white coat visible, fine detail in the crisp folded edges, the raised seams and the bright reflections sliding across the patent surface, true canine anatomy and proportions, soft diffused frontal studio lighting from a large softbox, gentle even falloff, soft open shadows, neutral white balance, lighting consistent across all three panels, shot on a full-frame camera with an 85mm lens, refined editorial pet photography, sharp focus on fur, patent leather and sunglasses, 4K, exactly one dog repeated across the three panels, the reference dog held identical in all three panels, suit, boots and sunglasses identical in all three panels, left and center panels full body from ear tips to paws, center panel a true rear view, right panel a tight face close-up, plain clean backdrop with empty floor."]]};
const P=[
{id:"support-dog",t:"The Emotional Support Dog",c:"AI Videos",tags:["Confessional"],pr:"prompt-maya",m:VM,
 rev:"Maya's best work. She was talking about me. Obviously.",made:["A 4-second confessional in 9:16","Character, location and performance prompts","Her voice, generated with the clip"],w:MAGI},
{id:"logo",t:"The Logo",c:"Brand Identity",tags:["Logo"],m:{k:"logo"},g:[["img/bb_01.jpg","The main logo, on burgundy"],["img/bb_05.jpg","Four of the seven colourways"]],
 rev:"My name comes second. We will be discussing this.",made:["A sticker logo with a 3D drop and a cream edge","Seven colourways","Flat versions for small sizes"]},
{id:"in-full-bloom",t:"In Full Bloom",c:"Ad Images",tags:["Photoshoot"],pr:"prompt-ruins",tall:1,m:{k:"img",src:"img/shoot_crouch.jpg",pos:"50% 70%"},g:RUING,
 rev:"I found my light in four seconds. Maya needed a lint roller.",made:["Two editorial stills in a plaster ruins set","Location, outfit and pose prompts","Two characters, kept true to their reference sheets"],w:SEED},
{id:"prompt-prime",t:"The Confessional, Prime Edition",c:"Prompts",tags:["Video"],price:"$9",m:{k:"pr",bg:"--tang",st:"02_confessional"},res:VP,
 rev:"My best angles, in writing. Use them well.",made:["The video prompt, word for word","The location and character prompts behind it","The settings, and which references to attach"]},
{id:"best-friend",t:"Man's Best Friend",c:"AI Videos",tags:["Confessional"],pr:"prompt-prime",m:VP,
 rev:"One take. I do not do second takes.",made:["A 5-second confessional in 9:16","One line, delivered with a smirk","The same set and stool as every episode"],w:MAGI},
{id:"brand-book",t:"The Brand Book",c:"Brand Identity",tags:["Guidelines"],m:{k:"book",srcs:["img/bb_01.jpg","img/bb_06.jpg","img/bb_11.jpg"]},g:[["img/bb_06.jpg","Type"],["img/bb_08.jpg","Colours"],["img/bb_11.jpg","Prime, in print"],["img/bb_13.jpg","The photoshoot spread"]],
 rev:"Twenty-four pages. I am on most of them. Fix the rest.",made:["24 pages in 16:9","Logo, colour, type and sticker pages","Wardrobe and photoshoot spreads"]},
{id:"closet",t:"Prime's Closet",c:"Ad Images",tags:["Outfit sheets"],pr:"prompt-outfits",tall:1,m:{k:"mo",srcs:LOOKS.map(l=>"img/look_"+l[0]+".jpg")},g:LOOKG,
 rev:"Six looks. I want sixty.",made:["Six outfits for one character","Front, back and close-up views of each","The same face in every look"],w:SEED},
{id:"baryons",t:"The Baryons Film",c:"AI Videos",tags:["Brand film"],m:VBY,
 rev:"A whole keynote, and nobody asked me to present.",made:["An 86-second brand film in 16:9","A keynote stage, a presenter and a glowing assistant","Ends on the brand card"]},
{id:"this-website",t:"This Website",c:"Website",tags:["Design and build"],m:{k:"img",src:"img/site.jpg",pos:"50% 0%"},
 rev:"A whole website about me. Finally.",made:["One page, filtered by service","Every project opens as its own case","Sparkles that follow the cursor. Prime insisted."],w:"Designed and coded by hand."},
{id:"prompt-ruins",t:"The Ruins Photoshoot",c:"Prompts",tags:["Images"],price:"$12",tall:1,m:{k:"pr",bg:"--blue",st:"09_in_full_bloom"},g:RUING,
 rev:"I found my light in four seconds. This is how.",made:["The location prompt for the plaster ruins","The two-character scene prompt","The pose prompts for both stills"]},
{id:"stickers",t:"The Sticker Pack",c:"Brand Identity",tags:["Illustration"],pr:"prompt-stickers",cb:"--violet",m:{k:"st"},
 rev:"Twelve stickers of me. Maya is in a few, by accident.",made:["12 die-cut stickers","Transparent files, ready for any colour","Two packs, one drawing style"],w:"Drawn on Higgsfield with Seedream."},
{id:"wardrobe",t:"Maya's Wardrobe",c:"Ad Images",tags:["Outfit sheets"],pr:"prompt-outfits",tall:1,m:{k:"img",src:"img/mw_1.jpg",pos:"50% 10%"},g:[["img/mw_1.jpg","Pink knit"],["img/mw_2.jpg","Denim days"],["img/mw_3.jpg","Cat-eye cool"],["img/mw_4.jpg","Burgundy suit"]],
 rev:"She dresses well. For a human.",made:["Four outfits for one character","Front, back and close-up views of each","The same face in every look"],w:SEED},
{id:"prompt-maya",t:"The Confessional, Maya Edition",c:"Prompts",tags:["Video"],price:"$9",m:{k:"pr",bg:"--mp",st:"01_selfie"},res:VM,
 rev:"Buy this one. It is mostly about me anyway.",made:["The video prompt, word for word","The location and character prompts behind it","The settings, and which references to attach"]},
{id:"perfume",t:"The Perfume Ad",c:"AI Videos",tags:["UGC ad"],m:VPF,
 rev:"She sprayed everything in that closet except me.",made:["A 15-second UGC ad in 9:16","A creator, a dressing room and one bottle","Filmed to feel like her own phone video"],w:"Made on Higgsfield."},
{id:"social-kit",t:"The Social Kit",c:"Brand Identity",tags:["Instagram","TikTok"],tall:1,m:{k:"ph"},g:[["img/ph_ig.jpg","Instagram profile"],["img/ph_reel.jpg","A Reel, with the logo in its corner"],["img/ph_tt.jpg","TikTok profile"]],
 rev:"The profile picture should be my face. I was outvoted. Once.",made:["A profile picture for Instagram and TikTok","Profile and feed mockups","A logo overlay for 9:16 videos"]},
{id:"prompt-outfits",t:"The Outfit Sheet",c:"Prompts",tags:["Images"],free:1,cp:"outfits",tall:1,m:{k:"pr",bg:"--violet",st:"12_big_bow"},g:LOOKG,
 rev:"Six looks, one face. Mine, ideally.",made:["The three-panel outfit sheet prompt for the red look","Front, back and face in one image","Swap the outfit lines to dress her in anything"]},
{id:"vitamins",t:"The Vitamin Unboxing",c:"AI Videos",tags:["UGC ad"],m:VVT,
 rev:"Three bottles of vitamins. None for dogs. I checked.",made:["A 15-second unboxing in 9:16","A box, a kitchen counter and three bottles","Close and wide shots, talking to camera"],w:"Made on Higgsfield."},
{id:"the-set",t:"The Confessional Set",c:"Ad Images",tags:["Location"],pr:"prompt-set",tall:1,m:{k:"img",src:"img/set_violet.jpg",pos:"50% 62%"},g:SETG,
 rev:"A stool, a wall and silence. My natural habitat.",made:["Two empty interview sets in 9:16","Built around one black stool","Framed for a seated guest, or a seated chihuahua"],w:SEED},
{id:"prompt-stickers",t:"The Sticker Pack Prompt",c:"Prompts",tags:["Stickers"],free:1,cp:"stickers",m:{k:"pr",bg:"--sun",st:"07_back_to_back"},res:{k:"st"},
 rev:"Twelve stickers of me. A strong start.",made:["The sticker sheet prompt, word for word","The drawing style, described line by line","Six sticker scenes to swap for your own"]},
{id:"prompt-set",t:"The Confessional Set Prompt",c:"Prompts",tags:["Location"],free:1,cp:"set",tall:1,m:{k:"pr",bg:"--wine",st:"10_tea_time"},g:SETG,
 rev:"A stool, a wall and good light. Everything I need.",made:["The location prompt for the violet room","The edit that swapped in the fluffy stool","The edit that took the ceiling away"]}
];
const CATS=["All","Website","AI Videos","Brand Identity","Ad Images"];
const SHORT={"Website":"Website","AI Videos":"AI video","Brand Identity":"Brand identity","Ad Images":"Ad image","Prompts":"Prompt"};
const PANEL={"Website":["--mp","--cream"],"AI Videos":["--violet","--cream"],"Brand Identity":["--sun","--wine"],"Ad Images":["--blue","--cream"],"Prompts":["--tang","--cream"]};
const byId=id=>P.find(x=>x.id===id);
const playB='<span class="pb">'+svg("play",14)+'</span>';
const stTile=[["02_confessional","6%","5%","44%","-6"],["08_heart_cushion","42%","19%","55%","5"],["10_tea_time","7%","52%","45%","4"],["12_big_bow","53%","55%","42%","-5"]];
const tile=p=>{const m=p.m;
 if(m.k==="vid")return '<video muted loop playsinline preload="none" poster="'+(m.pp||m.poster)+'" src="'+(m.pv||m.src)+'"></video>'+playB;
 if(m.k==="img")return '<img src="'+m.src+'" alt="" loading="lazy" style="object-position:'+(m.pos||"50% 50%")+'">';
 if(m.k==="logo")return '<div class="cmp c-logo"><img src="img/logo.png" alt="" loading="lazy"></div>';
 if(m.k==="book")return '<div class="cmp c-book">'+m.srcs.map(s=>'<img src="'+s+'" alt="" loading="lazy">').join("")+'</div>';
 if(m.k==="st")return '<div class="cmp c-st">'+stTile.map(s=>'<img src="img/st_'+s[0]+'.png" alt="" loading="lazy" style="left:'+s[1]+';top:'+s[2]+';width:'+s[3]+';transform:rotate('+s[4]+'deg)">').join("")+'</div>';
 if(m.k==="ph")return '<div class="cmp c-ph"><img src="img/ph_ig.jpg" alt="" loading="lazy"></div>';
 if(m.k==="pr")return '<div class="cmp c-pr" style="background:var('+m.bg+')"><div class="paper"><b>Prompt</b>'+[94,78,88,60,84,42].map(w=>'<i style="width:'+w+'%"></i>').join("")+'</div><img src="img/st_'+m.st+'.png" alt="" loading="lazy"></div>'+(p.free?'<span class="pz free">Free</span>':'<span class="pz">'+p.price+'</span>');
 return '<div class="cmp c-mo">'+m.srcs.map(s=>'<img src="'+s+'" alt="" loading="lazy">').join("")+'</div>';};
const tagRow=p=>'<span>'+SHORT[p.c]+'</span>'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join("");
const grid=$("grid"),tabs=$("tabs"),count=$("count"),pgrid=$("pgrid"),ptabs=$("ptabs"),pcount=$("pcount");
const cardIcon=p=>p.free?'<button type="button" class="cp" data-cp="'+p.id+'" aria-label="Copy the prompt: '+esc(p.t)+'">'+svg("copy",14)+'<b>Copy</b></button>':p.price?'<span class="cr" title="Paid prompt">'+svg("crown",16)+'</span>':"";
/* the work grid holds everything except prompts, which have their own section */
const isPr=p=>p.c==="Prompts",PRS=P.filter(isPr),PTYPES=["All"].concat([...new Set(PRS.map(p=>p.tags[0]))]);
const card=p=>'<article class="card" data-c="'+esc(isPr(p)?p.tags[0]:p.c)+'" data-price="'+(p.free?"free":p.price?"paid":"")+'"><div class="tags">'+cardIcon(p)+(isPr(p)?p.tags.map(t=>'<span>'+esc(t)+'</span>').join(""):tagRow(p))+'</div><a class="frame" href="#p-'+p.id+'" data-id="'+p.id+'"><div class="media">'+tile(p)+'</div><span class="name">'+esc(p.t)+'</span><span class="meta">'+esc(isPr(p)?p.tags[0]+" prompt":p.c)+'</span><span class="go">'+(p.free?"Free ":p.price?p.price+" ":"View ")+'&rarr;</span></a></article>';
grid.innerHTML=P.filter(p=>!isPr(p)).map(card).join("");
{const tx=[(P.length-PRS.length)+" projects",PRS.length+" prompts, "+PRS.filter(p=>p.free).length+" of them free"];document.querySelectorAll(".td-row small").forEach((el,n)=>{if(tx[n])el.textContent=tx[n]});try{localStorage.setItem("mp-menu",JSON.stringify(tx))}catch(_){}}
pgrid.innerHTML=PRS.map(card).join("");
ptabs.innerHTML=PTYPES.map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join("");
tabs.innerHTML=CATS.map((c,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join("");
let cat="All",ptype="All",cost="all";
const pbtn=$("pbtn"),pmenu=$("pmenu"),PL={all:"Pricing",free:"Free",paid:"Paid"};
/* keep the chosen tab in view when a tab bar scrolls sideways, and fade the edge that has more */
const showTab=bar=>{const on=bar.querySelector("[aria-pressed=true]");if(on&&bar.scrollWidth>bar.clientWidth){const L=on.offsetLeft,R=L+on.offsetWidth;if(L<bar.scrollLeft||R>bar.scrollLeft+bar.clientWidth)bar.scrollTo({left:L-24,behavior:still?"auto":"smooth"})}};
const fade=bar=>{const l=bar.scrollLeft>2,r=bar.scrollLeft+bar.clientWidth<bar.scrollWidth-2;bar.classList.toggle("fl",l);bar.classList.toggle("fr",r)};
[tabs,ptabs].forEach(bar=>{bar.addEventListener("scroll",()=>fade(bar),{passive:true});addEventListener("resize",()=>fade(bar));document.fonts.ready.then(()=>fade(bar));fade(bar)});
const filter=c=>{cat=c;let n=0;grid.querySelectorAll(".card").forEach(el=>{const on=c==="All"||el.dataset.c===c;el.hidden=!on;if(on)n++});
 count.innerHTML="Selected works <sup>("+n+")</sup>";tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c));showTab(tabs)};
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
 if(m.k==="vid")return '<video controls playsinline preload="metadata" poster="'+m.poster+'" src="'+m.src+'"></video>';
 if(m.k==="st")return '<div class="stg">'+ST.map(s=>'<img src="img/st_'+s+'.png" alt="">').join("")+'</div>';
 if(p.g)return '<div class="gwrap"><div class="gal'+(p.tall?" tall":"")+'">'+p.g.map(g=>'<figure><img src="'+g[0]+'" alt=""><figcaption>'+esc(g[1])+'</figcaption></figure>').join("")+'</div><div class="ga"><button type="button" data-g="-1" aria-label="Previous image">'+svg("al",22)+'</button><button type="button" data-g="1" aria-label="Next image">'+svg("ar",22)+'</button></div></div>';
 return '<img src="'+m.src+'" alt="'+esc(p.t)+'">';};
const freeBox=p=>{const s=PRM[p.cp],many=s.length>1;
 return '<div class="freebox"><div class="fhead"><div><b>Free prompt</b><span>'+(many?"Three prompts, used in order. The first makes the room, the next two are edits on it.":"Copy it, paste it into your image tool and attach your references.")+'</span></div><button type="button" class="buy" data-copy="'+p.id+'" data-step="">'+svg("copy",16)+'<b>'+(many?"Copy all":"Copy prompt")+'</b></button></div>'
 +s.map((x,i)=>'<div class="pstep">'+(many?'<div class="psh"><b>'+esc(x[0])+'</b><button type="button" class="cp" data-copy="'+p.id+'" data-step="'+i+'">'+svg("copy",14)+'<b>Copy</b></button></div>':"")+'<p class="ptext" tabindex="0">'+esc(x[1])+'</p></div>').join("")+'</div>'};
const caseBody=p=>{const q=p.pr&&byId(p.pr);
 return '<div class="ctags">'+tagRow(p)+'</div><h2 id="ct">'+esc(p.t)+'</h2>'
 +'<blockquote class="rev"><b>Prime\'s review</b>"'+esc(p.rev)+'"</blockquote>'
 +'<div><span class="lbl">'+(p.price||p.free?"What you get":"What we made")+'</span><ul class="made">'+p.made.map(x=>'<li>'+svg("star",16)+'<span>'+esc(x)+'</span></li>').join("")+'</ul></div>'
 +(p.w?'<p class="with">'+esc(p.w)+'</p>':"")
 +(p.price?'<div class="buyrow"><div><b>Buy this prompt</b><span>Sample price. Checkout moves to Contra soon.</span></div><b>'+p.price+'</b>'+buyBtn(p)+'</div>':"")
 +(p.free?freeBox(p):"")
 +(q?(q.free?'<div class="buyrow" style="background:var(--mint)"><div><b>The prompt is free</b><span>'+esc(q.t)+'</span></div><button type="button" class="buy" data-open="'+q.id+'">Get the prompt</button></div>'
   :'<div class="buyrow"><div><b>The prompt is for sale</b><span>'+esc(q.t)+', '+q.price+'</span></div><button type="button" class="buy" data-open="'+q.id+'">See the prompt</button></div>'):"")
 +'<div class="want"><div><h3>Want something like this?</h3><p>Tell us what you need.</p></div><a class="btn" href="'+esc(cHref(p.c))+'"><span>Contact us</span><i>'+svg("heart",22)+'</i></a></div>'};
const gEnds=()=>{const g=cm.querySelector(".gal"),b=cm.querySelectorAll("[data-g]");if(!g||b.length<2)return;b[0].disabled=g.scrollLeft<4;b[1].disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4};
const openCase=id=>{const p=byId(id);if(!p)return;const col=PANEL[p.c];
 cm.style.setProperty("--cb","var("+(p.cb||col[0])+")");cm.style.setProperty("--cc","var("+(p.cb?"--cream":col[1])+")");
 const mm=p.res||p.m;dlg.querySelector(".cgrid").classList.toggle("wide",!!mm.wide);cm.innerHTML=caseMedia(p);cb.innerHTML=caseBody(p);if(!dlg.open)dlg.showModal();dlg.querySelector(".cgrid").scrollTop=0;history.replaceState(null,"","#p-"+id);const gl=cm.querySelector(".gal");if(gl){gl.addEventListener("scroll",gEnds,{passive:true});gl.querySelectorAll("img").forEach(i=>i.addEventListener("load",gEnds));gEnds()}};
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
 const b=e.target.closest("[data-g]");if(b){const g=dlg.querySelector(".gal");g.scrollBy({left:(+b.dataset.g)*g.clientWidth*.7,behavior:"smooth"})}});
dlg.addEventListener("close",()=>{cm.innerHTML="";if(location.hash.indexOf("#p-")===0)history.replaceState(null,"","#work")});
if(location.hash.indexOf("#p-")===0)openCase(location.hash.slice(3));

/* process */
const STEPS=[["You get in touch.","Prime reads it. Eventually.","Tick the services you want and tell us your budget. It takes two minutes.","03_kibble","--lilac"],["Maya calls you.","Prime listens in and judges your lighting.","One short call to agree the scope, the price and the dates.","01_selfie","--mint"],["We make it.","Prime supervises from a cushion.","Drafts arrive in rounds, with room for your changes.","08_heart_cushion","--peach"],["You get it.","Prime takes the credit.","Final files, ready to post. The prompts too, if you want them.","05_gift_box","--butter"]];
$("steps").innerHTML=STEPS.map((s,i)=>'<article class="step"><div class="top" style="background:var('+s[4]+')"><img src="img/st_'+s[3]+'.png" alt="" loading="lazy"></div><div class="bd"><small>Step '+(i+1)+'</small><h3>'+s[0]+'</h3><p class="pv">'+s[1]+'</p><p class="rl">'+s[2]+'</p></div></article>').join("");
}

if($("f")){

/* the contact form */
const SV=["Website","AI Videos","Brand Identity","Ad Images","Prompts","Blueprint ebook"];
const SC=[["--lp"],["--violet",1],["--lilac"],["--mint"],["--sun"],["--tang"]];
$("chips").innerHTML=SV.map((s,i)=>'<label class="chip" style="--c:var('+SC[i][0]+')'+(SC[i][1]?";--ct:var(--cream)":"")+'"><input type="checkbox" id="sv'+i+'" value="'+s+'"><span>'+s+'</span></label>').join("");
const qp=new URLSearchParams(location.search);
qp.getAll("svc").forEach(s=>{const i=SV.indexOf(s);if(i>-1)$("sv"+i).checked=true});
if(qp.get("note"))$("ms").value=qp.get("note");
/* Prime has an opinion about whatever gets ticked */
const SAY=["A website. Somewhere to be admired.","Videos. I assume I am in them.","A brand identity. I do love a makeover.","Ad images. I am very hard to scroll past.","Prompts. Our exact words. Use them well.","The Blueprint. Maya wrote it. I supervised."];
const pline=$("pline"),psay=$("psay"),say=()=>{const on=SV.map((s,i)=>i).filter(i=>$("sv"+i).checked),n=on.length;
 const t=!n?"Tick something. I will wait. Briefly.":n==1?SAY[on[0]]:n==2?"Two things. Ambitious. I respect it.":n<SV.length?"Somebody came prepared.":"Everything. We are going to get along.";
 if(pline.textContent!==t){pline.textContent=t;psay.classList.remove("in");void psay.offsetWidth;psay.classList.add("in")}};
const burst=el=>{if(still)return;const r=el.getBoundingClientRect();for(let i=0;i<7;i++)add(r.left+r.width*Math.random(),r.top+r.height*Math.random())};
$("chips").addEventListener("change",e=>{const c=e.target,s=c.nextElementSibling;say();if(c.checked){s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop");burst(s)}});
say();
const f=$("f"),msg=$("msg"),MAIL="hello.mayaandprime@gmail.com";
f.addEventListener("submit",async e=>{e.preventDefault();
 const picked=SV.filter((s,i)=>$("sv"+i).checked),nm=$("nm").value.trim(),em=$("em").value.trim();msg.className="";
 if(!picked.length){msg.className="err";msg.textContent="Tick at least one service. Prime refuses to guess.";return}
 if(!nm||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){msg.className="err";msg.textContent="We need your name and a real email address to reply.";return}
 $("svh").value=picked.join(", ");const b=f.querySelector(".send");b.disabled=true;msg.textContent="Sending.";
 try{const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()});
  if(!r.ok)throw new Error("not sent");f.reset();say();msg.className="ok";msg.textContent="Thank you, "+nm+". We have your message, and Maya will reply by email.";
  const g=new Image();g.src="img/hs_05_gift_box.webp";g.alt="";msg.prepend(g);burst(msg);}
 catch(_){const body="Services: "+picked.join(", ")+"\nName: "+nm+"\nEmail: "+em+"\nBudget: "+$("bd").value+"\nTimeline: "+$("tl").value+"\nFound us: "+($("src").value||"Not said")+"\n\n"+$("ms").value.trim();
  msg.className="err";msg.textContent="The form did not send. Your answers are safe.";
  const a=document.createElement("a");a.className="buy";a.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Project enquiry: "+picked.join(", "))+"&body="+encodeURIComponent(body);a.textContent="Send it by email instead";msg.appendChild(a)}
 b.disabled=false});

}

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
