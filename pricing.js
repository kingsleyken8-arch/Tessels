/* Content prices and plan options, shared by the home page calculator (calc.js) and the Start your project page (start.js).
   Change prices here only. m = monthly plan, o = one-off order. FT = fast track surcharge. */
window.MPP=(function(){const FT=0.2,RATES={m:{v15:180,v30:300,v45:450,min:600,img:50},o:{v15:250,v30:400,v45:600,min:800,img:80}};
 const LENS=[15,30,45,60,120,180,300,480,600];
 /* v videos, i images, len seconds per video, mode "m" or "o", fast true or false */
 const quote=(v,i,len,mode,fast)=>{const R=RATES[mode==="o"?"o":"m"],m=Math.round(len/60),vr=len<=15?R.v15:len<=30?R.v30:len<60?R.v45:m*R.min,pv=v*vr,pi=i*R.img,fx=fast?Math.round((pv+pi)*FT):0;return{pv,pi,fx,total:pv+pi+fx,perVideo:vr,perImage:R.img}};
 const lenLabel=len=>{const m=Math.round(len/60);return len<60?len+" seconds":m+" "+(m===1?"minute":"minutes")};
 /* aspect ratio: no extra cost */
 const AR={"916":"9:16 vertical","169":"16:9 wide","11":"1:1 square"};
 return{FT,RATES,LENS,quote,lenLabel,AR}})();
