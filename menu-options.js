{
const $=id=>document.getElementById(id),R=document.documentElement,nav=$("nav"),btn=$("mob"),sheet=$("mosh"),bar=$("mobar"),ind=bar.querySelector(".mo-ind");
const NAMES=["The pill grows","Pills drop down","Bottom sheet","Full screen","Bottom bar"];
let v=+new URLSearchParams(location.search).get("m")||1,open=false,closedW=0,wt=0;
if(v<1||v>5)v=1;

const close=instant=>{if(!open)return;open=false;R.classList.remove("mo-open");btn.setAttribute("aria-expanded","false");R.style.overflow="";
 if(v===1){nav.style.width=closedW+"px";clearTimeout(wt);const done=()=>{if(!open)nav.style.width=""};if(instant)done();else wt=setTimeout(done,520)}};
const openM=()=>{if(v===5||open)return;open=true;
 if(v===1){clearTimeout(wt);nav.style.width="";closedW=nav.offsetWidth;nav.style.width=closedW+"px";void nav.offsetWidth;nav.style.width=(innerWidth-24)+"px"}
 if(v===4){const r=btn.getBoundingClientRect();R.style.setProperty("--mx",(r.left+r.width/2)+"px");R.style.setProperty("--my",(r.top+r.height/2)+"px")}
 if(v===3||v===4)R.style.overflow="hidden";
 R.classList.add("mo-open");btn.setAttribute("aria-expanded","true")};
btn.addEventListener("click",()=>open?close():openM());
document.addEventListener("click",e=>{if(!open)return;if(e.target.closest("[data-mo]")){close();return}if(!e.target.closest("#nav,#mosh,#mof"))close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){close();btn.focus()}});
addEventListener("resize",()=>{if(open&&v===1)nav.style.width=(innerWidth-24)+"px"});

/* the sheet follows the thumb and closes when pulled down */
let y0=null;
sheet.addEventListener("pointerdown",e=>{y0=e.clientY;sheet.style.transition="none"});
addEventListener("pointermove",e=>{if(y0==null)return;const d=Math.max(0,e.clientY-y0);sheet.style.transform="translateY("+d+"px)"});
const up=e=>{if(y0==null)return;const d=e.clientY-y0;y0=null;sheet.style.transition="";sheet.style.transform="";if(d>70)close()};
addEventListener("pointerup",up);addEventListener("pointercancel",up);

/* the bar shows where you are */
const SECS=["work","prompts","blueprint"].map(id=>[id,$(id)]);
const spy=()=>{if(v!==5)return;const y=innerHeight*.45;let cur=null;
 for(const [id,el] of SECS)if(el.getBoundingClientRect().top<y)cur=id;
 if($("blueprint").getBoundingClientRect().bottom<y)cur=null;
 bar.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.dataset.s===cur));
 const a=cur&&bar.querySelector('[data-s="'+cur+'"]');
 if(a){ind.style.left=a.offsetLeft+"px";ind.style.width=a.offsetWidth+"px";ind.style.opacity=1}else ind.style.opacity=0};
addEventListener("scroll",spy,{passive:true});addEventListener("resize",spy);

/* the switcher */
const sw=document.querySelectorAll(".mo-switch button");
const setV=n=>{close(true);v=n;for(let i=1;i<=5;i++)R.classList.toggle("mo-"+i,i===v);
 $("moname").textContent=NAMES[v-1];$("monum").textContent="Menu draft "+v+" of 5";sw.forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v===v));
 history.replaceState(null,"","?m="+v+location.hash);spy()};
sw.forEach(b=>b.addEventListener("click",()=>setV(+b.dataset.v)));
setV(v);document.fonts.ready.then(spy);
}
