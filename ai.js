/* AI Solutions page: the six-step enquiry form. Sends to /api/enquiry as kind "ai". */
(function(){
const f=document.getElementById("af");if(!f)return;
const $=id=>document.getElementById(id),T0=Date.now(),MAIL="hello.mayaandprime@gmail.com",EM=/^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]+$/;
const steps=[...f.querySelectorAll(".astep")],N=steps.length;let cur=0,pkg="";
const v=id=>($(id).value||"").trim();

/* Cloudflare bot check, the same widget as the other forms */
const box=document.createElement("div");box.className="tsbox";f.querySelector(".anav").before(box);
let wid=null,tok="";const wait=[];
const render=()=>{wid=turnstile.render(box,{sitekey:"0x4AAAAAAG_1miRkkX6DdrAN",action:"aisolutions",appearance:"interaction-only",callback:t=>{tok=t;wait.splice(0).forEach(fn=>fn(t))},"expired-callback":()=>{tok=""}})};
if(window.turnstile)render();else{(window.__ts=window.__ts||[]).push(render);if(!$("tsjs")){window.tsReady=()=>window.__ts.splice(0).forEach(fn=>fn());const s=document.createElement("script");s.id="tsjs";s.async=true;s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=tsReady";document.head.appendChild(s)}}
const token=()=>tok?Promise.resolve(tok):new Promise((ok,no)=>{wait.push(ok);setTimeout(()=>no(new Error("check")),20000)});
const resetTs=()=>{tok="";if(wid!==null)try{turnstile.reset(wid)}catch(_){}};

/* errors */
const err=(id,msg)=>{const e=$("e-"+id),el=$(id);if(e)e.textContent=msg||"";if(el&&el.tagName!=="FIELDSET")el.setAttribute("aria-invalid",msg?"true":"false")};
const helps=()=>[...f.querySelectorAll('input[name="help"]:checked')].map(i=>i.value);
const check=i=>{let bad=null;const need=(id,msg)=>{if(!v(id)){err(id,msg);bad=bad||$(id)}else err(id,"")};
 if(i===0){need("anm","Please enter your name.");need("abn","Please enter your business name.");
  if(!v("aem")){err("aem","Please enter your email address.");bad=bad||$("aem")}else if(!EM.test(v("aem"))){err("aem","Please check your email address. It should look like name@example.com.");bad=bad||$("aem")}else err("aem","")}
 if(i===1)need("ado","Please tell us briefly what your business does.");
 if(i===2){if(!helps().length){$("e-ahelp").textContent="Please choose at least one option. If you are not sure, choose the last one.";bad=f.querySelector('input[name="help"]')}else $("e-ahelp").textContent=""}
 if(bad)bad.focus();return !bad};
f.addEventListener("input",e=>{const id=e.target.id;if(id&&$("e-"+id)&&$("e-"+id).textContent)err(id,"");if(e.target.name==="help")$("e-ahelp").textContent=""});

/* moving between steps */
const show=i=>{cur=i;steps.forEach((s,k)=>s.hidden=k!==i);$("anum").textContent="Step "+(i+1)+" of "+N;$("attl").textContent=steps[i].dataset.title;$("abar").style.width=((i+1)/N*100)+"%";
 $("aback").hidden=i===0;$("anext").hidden=i===N-1;$("asend").hidden=i!==N-1;$("anote").hidden=i!==N-1};
const top=()=>{const y=$("abody").getBoundingClientRect().top+scrollY-110;if(y<scrollY)scrollTo({top:y,behavior:"smooth"})};
$("anext").addEventListener("click",()=>{if(!check(cur))return;show(cur+1);top();const el=steps[cur].querySelector("input,textarea,select");if(el)el.focus({preventScroll:true})});
$("aback").addEventListener("click",()=>{show(cur-1);top()});
f.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"&&cur<N-1){e.preventDefault();$("anext").click()}});
show(0);

/* buttons on the page that name a package pre-fill the form */
let pkgFrom="";
const setPick=p=>{pkg=p;const t=$("apick");t.hidden=false;t.textContent="";const sp=document.createElement("span");sp.textContent="You picked: "+p+". We have noted it, so there is no need to repeat it.";
 const ch=document.createElement("a");ch.href=pkgFrom==="calc"?"#content-plan":"#packages";ch.className="apchg";ch.textContent=pkgFrom==="calc"?"Change your plan":"Change package";
 ch.addEventListener("click",e=>{e.preventDefault();const tg=$(pkgFrom==="calc"?"content-plan":"packages");if(tg)tg.scrollIntoView({behavior:"smooth",block:"start"})});t.append(sp," ",ch)};
window.mpSyncPkg=p=>{if(pkgFrom==="calc"&&pkg!==p)setPick(p)};
const MAP={"One-off content":"Improving my marketing and content.","AI consulting":"Understanding how AI can help my business.","AI Business Audit":"Understanding how AI can help my business.","Done-for-you AI Setup":"Automating repetitive tasks.","Monthly Content":"Improving my marketing and content.","AI automation":"Managing customer enquiries better.","Custom AI solution":"Building a custom AI-powered solution."};
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#enquire"]');if(!a)return;e.preventDefault();
 const p=a.dataset.pkg;if(p){pkgFrom=a.id==="mcgo"?"calc":"card";setPick(p);
  const k=Object.keys(MAP).find(x=>p.indexOf(x)===0),o=k&&f.querySelector('input[name="help"][value="'+MAP[k]+'"]');if(o)o.checked=true}
 $("enquire").scrollIntoView({behavior:"smooth",block:"start"});history.replaceState(null,"","#enquire");
 setTimeout(()=>{const el=steps[cur].querySelector("input,textarea,select");if(el)el.focus({preventScroll:true})},700)});

/* services: tabs on wide screens, accordion on phones */
document.querySelectorAll(".sxt").forEach(b=>b.addEventListener("click",()=>{const it=b.parentElement,wide=matchMedia("(min-width:901px)").matches,open=it.classList.contains("on");
 document.querySelectorAll(".sxi").forEach(x=>{if(x!==it){x.classList.remove("on");x.firstElementChild.setAttribute("aria-expanded","false")}});
 const now=wide?true:!open;it.classList.toggle("on",now);b.setAttribute("aria-expanded",String(now))}));

/* sending */
let busy=false;const msg=$("amsg"),send=$("asend");
f.addEventListener("submit",async e=>{e.preventDefault();if(busy)return;
 for(let i=0;i<N;i++){if(!check(i)){show(i);top();return}}
 busy=true;send.disabled=true;send.textContent="Sending...";msg.className="fmsg";msg.textContent="";
 const nm=v("anm"),bn=v("abn"),em=v("aem"),or=(id,d)=>v(id)||d;
 let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(_){}
 const fields=[["Full name",nm],["Business name",bn],["Email",em],["Website or social",or("aweb","Not given")],["What the business does",v("ado")],["Business stage",or("ast","Not said")],["Help with",helps().join("\n")],["Using AI now",or("aai","Not said")],["Tools and platforms",or("atl","Not given")],["Budget",or("abd","Not said")],["When to start",or("atm","Not said")],["Anything else",or("amo","Not given")],["Package picked",pkg||"None"],["Fast track",/with fast track/.test(pkg)?"YES, wants fast track":"No"],["Device time zone",tz||"Not known"]];
 let ok=false;
 try{const ts=await token();const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"ai",who:nm+", "+bn,ts,subject:(/with fast track/.test(pkg)?"[FAST TRACK] ":"")+"[AI Solutions] AI enquiry from "+nm+", "+bn,replyTo:em,t:Date.now()-T0,hp:$("ahoney").value,fields})});
  const j=await r.json().catch(()=>({}));ok=r.ok&&j.ok===true}catch(_){}finally{resetTs()}
 if(ok){$("abody").innerHTML='<div class="adone"><img src="img/st_09_in_full_bloom.webp" alt="" width="200" height="180"><h3>Your enquiry is on its way.</h3><p>Thank you for telling us about your business. We will review your requirements and get back to you by email with the next steps.</p><a class="btn" href="./"><span>Back to Maya &amp; Prime</span></a></div>';$("abody").scrollIntoView({behavior:"smooth",block:"center"});return}
 busy=false;send.disabled=false;send.textContent="Submit my enquiry";msg.className="fmsg err";
 msg.innerHTML='Something went wrong while submitting your enquiry. Please try again or contact us directly at <a href="mailto:'+MAIL+'">'+MAIL+'</a>.'});
})();
