/* Start your project page (start-project.html).
   Opens only from the home page calculator, which sends v (videos), i (images), len (seconds per video),
   mode (m = monthly, o = one-off), fast (1 = fast track) and ar (aspect ratio) in the address. Prices come from pricing.js.
   The enquiry goes to /api/enquiry (kind "project"); the worker replies with the project reference. */
(function(){
const $=id=>document.getElementById(id),f=$("sjf");if(!f||!window.MPP)return;
const T0=Date.now(),KEY="mp-start",MAIL="hello.mayaandprime@gmail.com",TSK="0x4AAAAAAG_1miRkkX6DdrAN";
const money=x=>"$"+Number(x).toLocaleString("en-US"),pl=(c,a,b)=>c+" "+(c===1?a:b);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);

/* the plan, read from the address and checked against the calculator's limits */
const q=new URLSearchParams(location.search),cl=(x,hi)=>Math.max(0,Math.min(hi,Math.round(+x||0)));
const P={v:cl(q.get("v"),20),i:cl(q.get("i"),30),len:MPP.LENS.includes(+q.get("len"))?+q.get("len"):15,mode:q.get("mode")==="o"?"o":"m",fast:q.get("fast")==="1",ar:MPP.AR[q.get("ar")]?q.get("ar"):"916"};
if(P.v+P.i===0){location.replace("index.html#content-plan");return}
const Q=MPP.quote(P.v,P.i,P.len,P.mode,P.fast),one=P.mode==="o",per=one?" one-off":" a month",lenTxt=MPP.lenLabel(P.len);
const back=new URLSearchParams({v:P.v,i:P.i,len:P.len,mode:P.mode,fast:P.fast?1:0,ar:P.ar}).toString(),arTxt=MPP.AR[P.ar];
$("sjchg").href="index.html?"+back+"#content-plan";

/* section 3: the estimate, read-only */
const row=(k,v)=>'<div class="spr"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>';
$("sjest").innerHTML='<p class="spkind">'+(one?"One-off order":"Monthly content plan")+'</p>'+
 (P.v?'<div class="spgrp"><h4>AI Videos</h4>'+row("Quantity",pl(P.v,"video","videos")+(one?"":" a month"))+row("Duration",lenTxt+" each")+row("Price",money(Q.pv))+'</div>':"")+
 (P.i?'<div class="spgrp"><h4>AI Images</h4>'+row("Quantity",pl(P.i,"image","images")+(one?"":" a month"))+row("Price",money(Q.pi))+'</div>':"")+
 '<div class="spgrp"><h4>Format</h4>'+row("Aspect ratio",arTxt[0].toUpperCase()+arTxt.slice(1))+'</div>'+
 (P.fast?'<div class="spgrp"><h4>Fast track</h4>'+row("We start as soon as possible","+"+Math.round(MPP.FT*100)+"%, "+money(Q.fx))+'</div>':"")+
 '<div class="sptot"><span>Estimated total</span><b>'+money(Q.total)+'<small>'+(one?"one-off":"/month")+'</small></b></div>';

/* section 2: services. The ones from the estimate are ticked and fixed; the others are optional. */
const FIXED=[P.v?"AI video production":"",P.i?"AI image production":""].filter(Boolean);
const EXTRA=["Virtual influencer content","Advertising creatives","Branding","Website"];
const CC=["--lp","--lilac","--mint","--peach"];
$("sjchips").innerHTML=FIXED.map(s=>'<label class="chip spfix"><input type="checkbox" checked disabled value="'+s+'"><span>'+s+'</span></label>').join("")+
 EXTRA.map((s,k)=>'<label class="chip" style="--c:var('+CC[k]+')"><input type="checkbox" id="sjx'+k+'" value="'+s+'"><span>'+s+'</span></label>').join("");
const extras=()=>EXTRA.filter((s,k)=>$("sjx"+k).checked);

/* delivery date: from tomorrow onwards */
{const d=new Date();d.setDate(d.getDate()+1);$("sjdue").min=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
const dueTxt=()=>{const v=$("sjdue").value;if(!v)return"Not given";const [y,m,d]=v.split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})};

/* answers are kept in this tab, so going back to change the plan loses nothing */
const TXT=["sjn","sje","sjc","sjw","sjd","sjr","sjdue"];
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({t:Object.fromEntries(TXT.map(id=>[id,$(id).value])),x:EXTRA.map((s,k)=>$("sjx"+k).checked),a:$("sjack").checked}))}catch(_){}};
try{const s=JSON.parse(sessionStorage.getItem(KEY)||"null");if(s){TXT.forEach(id=>{if(typeof s.t?.[id]==="string")$(id).value=s.t[id]});(s.x||[]).forEach((c,k)=>{if($("sjx"+k))$("sjx"+k).checked=!!c});$("sjack").checked=!!s.a;if($("sjdue").value&&$("sjdue").value<$("sjdue").min)$("sjdue").value=""}}catch(_){}
f.addEventListener("input",save);f.addEventListener("change",save);

/* checks */
const EM=/^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]{2,}$/,LINK=v=>/^@[\w.]{2,}$/.test(v)||/^(https?:\/\/)?[^\s/@]+\.[^\s/@]{2,}(\/\S*)?$/i.test(v);
const CHECK={
 sjn:v=>v?"":"Please enter your full name.",
 sje:v=>!v?"Please enter your business email.":EM.test(v)?"":"That email address does not look right.",
 sjw:v=>!v||LINK(v)?"":"Add a website (yourbrand.com) or a social handle (@yourbrand).",
 sjd:v=>!v?"Tell us what you would like us to create.":v.length<15?"Add a little more detail, so we can review your brief properly.":"",
};
const mark=id=>{const el=$(id),t=CHECK[id](el.value.trim());$("e-"+id).textContent=t;if(t)el.setAttribute("aria-invalid","true");else el.removeAttribute("aria-invalid");return!t};
const markAck=()=>{const ok=$("sjack").checked;$("e-sjack").textContent=ok?"":"Please tick this box to confirm you understand the estimate.";$("sjack").toggleAttribute("aria-invalid",!ok);return ok};
Object.keys(CHECK).forEach(id=>{$(id).addEventListener("input",()=>{if($(id).getAttribute("aria-invalid"))mark(id)});$(id).addEventListener("blur",()=>{if($(id).value.trim())mark(id)})});
$("sjack").addEventListener("change",()=>{if($("e-sjack").textContent)markAck()});

/* Cloudflare's bot check (Turnstile). People see nothing; a small box shows only if Cloudflare is unsure. */
const human=(()=>{const box=document.createElement("div");box.className="tsbox";f.querySelector(".sendrow").before(box);
 let id=null,tok="";const wait=[];const done=t=>{tok=t;wait.splice(0).forEach(g=>g(t))};
 const go=()=>{id=turnstile.render(box,{sitekey:TSK,action:"project",appearance:"interaction-only",callback:done,"expired-callback":()=>{tok=""}})};
 if(window.turnstile)go();else{(window.__ts=window.__ts||[]).push(go);if(!document.getElementById("tsjs")){window.tsReady=()=>window.__ts.splice(0).forEach(g=>g());const s=document.createElement("script");s.id="tsjs";s.async=true;s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=tsReady";document.head.appendChild(s)}}
 return{token:()=>tok?Promise.resolve(tok):new Promise((ok,no)=>{wait.push(ok);setTimeout(()=>no(new Error("check")),20000)}),reset:()=>{tok="";if(id!==null)try{turnstile.reset(id)}catch(_){}}}})();

/* sending */
const btn=$("sjsend"),msg=$("sjmsg"),LABEL=btn.textContent;let busy=false;
f.addEventListener("submit",async e=>{e.preventDefault();if(busy)return;msg.className="fmsg";msg.textContent="";
 const bad=Object.keys(CHECK).filter(id=>!mark(id)),ack=markAck();
 if(bad.length||!ack){const n=bad.length+(ack?0:1);msg.className="fmsg err";msg.textContent=n===1?"One thing needs a look before this can send.":n+" things need a look before this can send.";(bad.length?$(bad[0]):$("sjack")).focus();return}
 const nm=$("sjn").value.trim(),em=$("sje").value.trim(),co=$("sjc").value.trim(),svc=FIXED.concat(extras());
 const fields=[["Full name",nm],["Business email",em],["Company or brand",co||"Not given"],["Website or social",$("sjw").value.trim()||"Not given"],
  ["Services",svc.join(", ")],["Plan type",one?"One-off order":"Monthly content plan"],
  ...(P.v?[["AI videos",pl(P.v,"video","videos")+(one?"":" a month")+", "+lenTxt+" each ("+money(Q.pv)+")"]]:[]),
  ...(P.i?[["AI images",pl(P.i,"image","images")+(one?"":" a month")+" ("+money(Q.pi)+")"]]:[]),
  ["Aspect ratio",arTxt],
  ["Fast track",P.fast?"YES, +"+Math.round(MPP.FT*100)+"% ("+money(Q.fx)+")":"No"],
  ["Estimated total",money(Q.total)+per],
  ["Project description",$("sjd").value.trim()],["References",$("sjr").value.trim()||"(none)"],["Preferred delivery date",dueTxt()]];
 busy=true;btn.disabled=true;btn.setAttribute("aria-busy","true");btn.classList.add("busy");btn.textContent="Sending";msg.textContent="Sending your enquiry.";
 try{if($("sjhp").value)throw new Error("bot");if(Date.now()-T0<3000)await new Promise(r=>setTimeout(r,3000-(Date.now()-T0)));
  const ts=await human.token();
  const r=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind:"project",who:nm,ts,replyTo:em,t:Date.now()-T0,hp:"",due:$("sjdue").value,fast:P.fast,
   subject:(P.fast?"[FAST TRACK] ":"")+"[Project] "+nm+(co?" ("+co+")":"")+": "+money(Q.total)+per,fields})});
  const j=await r.json().catch(()=>({}));if(!(r.ok&&j.ok===true))throw new Error("not sent");
  try{sessionStorage.removeItem(KEY)}catch(_){}
  if(j.ref){$("sprefv").textContent=j.ref;$("spref").hidden=false}
  f.classList.add("done");$("spmain").hidden=true;$("spdone").hidden=false;$("spdone").scrollIntoView({behavior:"smooth",block:"center"});$("spdone").focus({preventScroll:true});
 }catch(_){human.reset();
  const body=fields.map(([k,v])=>k+": "+v).join("\n");
  msg.className="fmsg err";msg.textContent="Your enquiry did not send. Your answers are still here, so please try again in a moment.";
  const a=document.createElement("a");a.className="buy";a.href="mailto:"+MAIL+"?subject="+encodeURIComponent("[Project] "+nm+": "+money(Q.total)+per)+"&body="+encodeURIComponent(body);a.textContent="Send it by email instead";msg.appendChild(a);
  busy=false;btn.disabled=false;btn.removeAttribute("aria-busy");btn.classList.remove("busy");btn.textContent=LABEL}
});
})();
