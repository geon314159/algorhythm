
(function(){
const palette=[{"id":"blue"},{"id":"green"},{"id":"purple"},{"id":"red"},{"id":"teal"}];
let last='';try{last=sessionStorage.getItem('algLastVinylTheme')||'';}catch(_){}
let pageTheme=null;
function standardTheme(){return palette.find(t=>t.id==='blue');}
function pick(){const options=palette.filter(t=>t.id!==last);const theme=options[Math.floor(Math.random()*options.length)];last=theme.id;try{sessionStorage.setItem('algLastVinylTheme',last);}catch(_){}return theme;}
function markup(theme){return `<span class="turntable-loader" data-vinyl-color="${theme.id}" aria-hidden="true"><span class="boot-record"></span><svg class="record-arm" viewBox="0 0 120 120" fill="none" aria-hidden="true"><circle cx="101" cy="15" r="8" fill="#4a4d52" stroke="#303338" stroke-width="1.2"/><circle cx="101" cy="15" r="4" fill="#64676c"/><path d="M101 15 L103 54 Q103 62 98 69 L87 81" stroke="#2d3034" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M101 15 L103 54 Q103 62 98 69 L87 81" stroke="#696c71" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 76 L81 85 L86 90 L95 82Z" fill="#292c30" stroke="#66696d" stroke-width=".8"/><path d="M84 89 L81 92" stroke="#55585d" stroke-width="1.3" stroke-linecap="round"/></svg></span>`;}

function spinRecord(record){
 if(!record||record._algCueStarted)return;
 record._algCueStarted=true;
 const arm=record.parentElement?.querySelector('.record-arm');
 const slow=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const boot=record.closest('#bootScreen'),full=!!boot,duration=slow?12000:6000;
 const armDuration=full?(slow?370:540):(slow?250:1100),armDelay=full?(slow?55:80):(slow?80:180);
 const angle=Math.random()*360;
 // CSS fallback uses the same phase as Web Animations; the disc starts immediately.
 record.style.setProperty('--alg-spin-phase',String(-angle/360*duration)+'ms');
 if(full)boot.dataset.spinReadyAt=String(Date.now()+(slow?880:660));
 try{
  if(typeof record.animate==='function'){
   const animation=record.animate([{transform:`rotate(${angle}deg)`},{transform:`rotate(${angle+360}deg)`}],{duration,iterations:Infinity,easing:'linear',fill:'both'});
   animation.id='alg-vinyl-spin';
   record.style.setProperty('animation','none','important');
   record._algSpin=animation;
  }
 }catch(_){record.style.removeProperty('animation');}
 try{
  if(arm&&typeof arm.animate==='function'){
   arm.animate([{transform:'rotate(-30deg)'},{transform:'rotate(0deg)'}],{delay:armDelay,duration:armDuration,easing:'cubic-bezier(.42,0,.28,1)',fill:'both'});
   arm.style.setProperty('animation','none','important');
  }
 }catch(_){if(arm)arm.style.removeProperty('animation');}
}
function spinWithin(root){if(!root)return;if(root.matches?.('.boot-record'))spinRecord(root);root.querySelectorAll?.('.turntable-loader .boot-record').forEach(spinRecord);}
function afterPaint(){return new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;clearTimeout(timer);resolve();};const timer=setTimeout(finish,100);if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(finish));else finish();});}
function showBoot(){const boot=document.getElementById('bootScreen');if(!boot.hidden&&pageTheme){spinWithin(boot);return pageTheme;}pageTheme=pick();boot.dataset.vinylTheme=pageTheme.id;boot.innerHTML='<div class="boot-inner">'+markup(pageTheme)+'</div>';boot.hidden=false;spinWithin(boot);return pageTheme;}
function hideBoot(){const boot=document.getElementById('bootScreen');boot.hidden=true;boot.replaceChildren();delete boot.dataset.vinylTheme;delete boot.dataset.spinReadyAt;pageTheme=null;}
window.algVinyl={pick,standardTheme,markup,showBoot,hideBoot,spinWithin,afterPaint,bootTheme:()=>pageTheme};
const recordObserver=new MutationObserver(records=>{for(const r of records)for(const node of r.addedNodes)if(node.nodeType===1)spinWithin(node);});recordObserver.observe(document.body,{childList:true,subtree:true});
showBoot();
})();


(function(){
  var ready=false, timer;
  function report(message){
    clearTimeout(timer);
    var app=document.getElementById('app');
    var boot=document.getElementById('bootScreen');
    var busy=document.getElementById('busy');
    if(boot)boot.hidden=true;if(busy)busy.hidden=true;
    app.innerHTML='<section class="login"><div class="eyebrow">ALGORHYTHM</div><h1>페이지를 불러오지 못했습니다.</h1><p class="muted" id="startupError"></p><div class="actions"><button type="button" id="retryStartup" class="primary">다시 시도</button><button type="button" id="resetStartup">로그인 세션 초기화</button></div></section>';
    document.getElementById('startupError').textContent=String(message||'페이지 초기화 오류').slice(0,300);
    document.getElementById('retryStartup').onclick=function(){location.reload();};
    document.getElementById('resetStartup').onclick=function(){try{sessionStorage.removeItem('algToken');}catch(e){}location.reload();};
  }
  window.algStartupReady=function(){ready=true;clearTimeout(timer);};
  window.algStartupError=report;
  window.addEventListener('error',function(e){if(!ready&&e.message)report(e.message);});
  window.addEventListener('unhandledrejection',function(e){if(!ready)report(e.reason&&e.reason.message||e.reason);});
  timer=setTimeout(function(){report('초기화 응답이 지연되고 있습니다.');},35000);
})();
