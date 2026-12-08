
(function(){
// Steel Blue is the original ALGORHYTHM logo / brand color family.
// Alternative LP colors are decorative loading themes, not site-wide brand colors.
const DEFAULT_VINYL_THEME='blue';
const palette=[
 {
  "id": "blue",
  "name": "Steel Blue"
 },
 {
  "id": "green",
  "name": "Sage Green"
 },
 {
  "id": "purple",
  "name": "Dusty Purple"
 },
 {
  "id": "red",
  "name": "Muted Red"
 },
 {
  "id": "teal",
  "name": "Soft Teal"
 },
 {
  "id": "olive",
  "name": "Olive Green",
  "label": "#858F60"
 },
 {
  "id": "lavender",
  "name": "Lavender",
  "label": "#9488B4"
 },
 {
  "id": "rose",
  "name": "Dusty Rose",
  "label": "#A67E94"
 },
 {
  "id": "amber",
  "name": "Amber",
  "label": "#B08B53"
 },
 {
  "id": "navy",
  "name": "Midnight Navy",
  "label": "#647DA6"
 }
];
const activeVinylSvg="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 320\"><defs><radialGradient id=\"disc\"><stop offset=\"0\" stop-color=\"#28333d\" stop-opacity=\"1\"/><stop offset=\".75\" stop-color=\"#202a33\" stop-opacity=\"1\"/><stop offset=\"1\" stop-color=\"#293741\" stop-opacity=\"1\"/></radialGradient><linearGradient id=\"shine\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"#98b5c7\" stop-opacity=\".10\"/><stop offset=\".45\" stop-color=\"#98b5c7\" stop-opacity=\"0\"/><stop offset=\".65\" stop-color=\"#98b5c7\" stop-opacity=\".09\"/><stop offset=\"1\" stop-color=\"#98b5c7\" stop-opacity=\"0\"/></linearGradient></defs><circle cx=\"160\" cy=\"160\" r=\"156\" fill=\"url(#disc)\" stroke=\"#121212\" stroke-width=\"1.4\"/><circle cx=\"160\" cy=\"160\" r=\"65\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".46\" stroke-width=\"1.1\"/><circle cx=\"160\" cy=\"160\" r=\"68.8\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"72.6\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"76.4\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"80.2\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"84\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".46\" stroke-width=\"1.1\"/><circle cx=\"160\" cy=\"160\" r=\"87.8\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"91.6\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"95.4\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"99.19999999999999\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"103\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".46\" stroke-width=\"1.1\"/><circle cx=\"160\" cy=\"160\" r=\"106.8\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"110.6\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"114.4\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"118.19999999999999\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"122\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".46\" stroke-width=\"1.1\"/><circle cx=\"160\" cy=\"160\" r=\"125.8\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"129.6\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"133.39999999999998\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"137.2\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"141\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".46\" stroke-width=\"1.1\"/><circle cx=\"160\" cy=\"160\" r=\"144.8\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"148.6\" fill=\"none\" stroke=\"#8ca2b3\" stroke-opacity=\".25\" stroke-width=\".65\"/><circle cx=\"160\" cy=\"160\" r=\"154\" fill=\"url(#shine)\"/><circle cx=\"160\" cy=\"160\" r=\"53\" fill=\"#41627a\" fill-opacity=\"1\" stroke=\"#90aaba\" stroke-opacity=\".55\" stroke-width=\"1\"/><circle cx=\"160\" cy=\"160\" r=\"47\" fill=\"none\" stroke=\"#92aabb\" stroke-opacity=\".35\" stroke-width=\".8\"/><path d=\"M128 147h64M137 175h46\" stroke=\"#8da6b8\" stroke-opacity=\".65\" stroke-width=\"1\"/><text x=\"160\" y=\"142\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" letter-spacing=\"1.2\" font-family=\"Arial,sans-serif\" fill=\"#d1e3ee\" fill-opacity=\"1\">ALGORHYTHM</text><text x=\"160\" y=\"186\" text-anchor=\"middle\" font-size=\"6.7\" letter-spacing=\"1\" font-family=\"Arial,sans-serif\" fill=\"#d1e3ee\" fill-opacity=\".9\">KAIST CS BAND</text><circle cx=\"160\" cy=\"160\" r=\"3.1\" fill=\"#b7cbd8\" fill-opacity=\"1\"/></svg>";
function blendVinylColor(base,accent,weight){
 return '#'+[1,3,5].map(i=>Math.round(parseInt(base.slice(i,i+2),16)*(1-weight)+parseInt(accent.slice(i,i+2),16)*weight).toString(16).padStart(2,'0')).join('');
}
function vinylArt(theme){
 const label=theme.label;
 let art=activeVinylSvg;
 if(label){
  art=art.replaceAll('#41627a',label)
   .replaceAll('#28333d',blendVinylColor('#28333d',label,.16))
   .replaceAll('#202a33',blendVinylColor('#202a33',label,.10))
   .replaceAll('#293741',blendVinylColor('#293741',label,.18))
   .replaceAll('#8ca2b3',blendVinylColor('#8ca2b3',label,.55))
   .replaceAll('#90aaba',blendVinylColor('#90aaba',label,.35))
   .replaceAll('#d1e3ee','#17212a')
   .replaceAll('#b7cbd8','#17212a');
 }
 return 'data:image/svg+xml,'+encodeURIComponent(art).replace(/'/g,'%27');
}
let last='';try{last=sessionStorage.getItem('algLastVinylTheme')||'';}catch(_){}
let pageTheme=null;
function standardTheme(){return palette.find(t=>t.id===DEFAULT_VINYL_THEME);}
function pick(){const options=palette.filter(t=>t.id!==last);const theme=options[Math.floor(Math.random()*options.length)];last=theme.id;try{sessionStorage.setItem('algLastVinylTheme',last);}catch(_){}return theme;}
function markup(theme){return `<span class="turntable-loader" data-vinyl-color="${theme.id}" aria-hidden="true"><span class="boot-record" style="--alg-active-vinyl:url('${vinylArt(theme)}')"></span><svg class="record-arm" viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false"><circle cx="101" cy="15" r="8" fill="#222c35" stroke="#121212" stroke-width="2"/><circle cx="101" cy="15" r="8" fill="none" stroke="var(--alg-arm-accent,#8ca2b3)" stroke-width="1.1"/><circle cx="101" cy="15" r="5.3" fill="var(--alg-arm-accent,#8ca2b3)" fill-opacity=".27" stroke="var(--alg-arm-accent,#8ca2b3)" stroke-width=".6"/><path class="tonearm-outline" d="M101 15 L103 54 C103.5 63.75 100.5 71 92.5 79 L91.3 80.2" stroke="#121212" stroke-width="3.9" stroke-linecap="round" stroke-linejoin="round"/><path class="tonearm-fill" d="M101 15 L103 54 C103.5 63.75 100.5 71 92.5 79 L91.3 80.2" stroke="var(--alg-arm-accent,#8ca2b3)" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M100.8 20 L102.5 54 C102.925 62.5 100.4 69.6 94.1 76.1" stroke="#e1ebf0" stroke-opacity=".42" stroke-width=".65" stroke-linecap="round"/><path class="stylus-outline" d="M84 87.5 L80 91.5" stroke="#121212" stroke-width="2.1" stroke-linecap="round"/><path class="stylus-fill" d="M84 87.5 L80 91.5" stroke="#c1d2dc" stroke-width="1.1" stroke-linecap="round"/><path class="cartridge-body" d="M90 76.5 L81.5 85 L86.5 90 L95 81.5Z" fill="var(--alg-arm-accent,#8ca2b3)" stroke="#121212" stroke-width=".5" stroke-linejoin="round"/><circle cx="101" cy="15" r="2.5" fill="#28333d" stroke="var(--alg-arm-accent,#8ca2b3)" stroke-width=".7"/></svg></span>`;}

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
function showBoot(){const boot=document.getElementById('bootScreen');if(!boot.hidden&&pageTheme){spinWithin(boot);return pageTheme;}pageTheme=pick();boot.dataset.vinylTheme=pageTheme.id;boot.innerHTML='<div class="boot-inner">'+markup(pageTheme)+'</div>';boot.hidden=false;boot.dataset.shownAt=String(Date.now());spinWithin(boot);return pageTheme;}
function hideBoot(){const boot=document.getElementById('bootScreen');boot.hidden=true;boot.replaceChildren();delete boot.dataset.vinylTheme;delete boot.dataset.spinReadyAt;delete boot.dataset.shownAt;pageTheme=null;}
window.algVinyl={pick,standardTheme,markup,showBoot,hideBoot,spinWithin,afterPaint,bootTheme:()=>pageTheme};
const recordObserver=new MutationObserver(records=>{for(const r of records)for(const node of r.addedNodes)if(node.nodeType===1)spinWithin(node);});recordObserver.observe(document.body,{childList:true,subtree:true});
showBoot();
})();


(function(){
  var ready=false, started=false, failed=false, timer;
  function report(message){
    if(failed)return;
    failed=true;ready=true;clearTimeout(timer);
    var app=document.getElementById('app');
    if(window.algVinyl)window.algVinyl.hideBoot();
    var busy=document.getElementById('busy');if(busy)busy.hidden=true;
    app.innerHTML='<section class="login"><div class="eyebrow">ALGORHYTHM</div><h1>페이지를 불러오지 못했습니다.</h1><p class="muted" id="startupError"></p><div class="actions"><button type="button" id="retryStartup" class="primary">다시 시도</button></div></section>';
    document.getElementById('startupError').textContent=String(message||'페이지 초기화 오류').slice(0,300);
    document.getElementById('retryStartup').onclick=function(){location.reload();};
  }
  window.algStartupBegin=function(){started=true;clearTimeout(timer);};
  window.algStartupReady=function(){ready=true;clearTimeout(timer);};
  window.algStartupError=report;
  // Only fatal app loading errors use this page. Background album/music failures
  // must not replace a workspace whose session is still being restored.
  window.addEventListener('error',function(e){if(!ready&&!started&&e.message)report(e.message);});
  window.addEventListener('unhandledrejection',function(e){if(!ready&&!started)report(e.reason&&e.reason.message||e.reason);});
  timer=setTimeout(function(){if(!started&&!ready)report('초기화 응답이 지연되고 있습니다.');},35000);
})();

/* Start authenticated restore early, only against the configured API. Keep the response in memory. */
(function(){
 if(!window.ALG_API_URL||typeof fetch!=='function'||typeof google!=='undefined'&&google.script&&google.script.run)return;
 let saved='';try{saved=sessionStorage.getItem('algToken')||'';}catch(_){}
 if(!saved)try{const remembered=JSON.parse(localStorage.getItem('algRememberSession')||'null');if(typeof remembered?.token==='string'&&remembered.expiresAt>Date.now())saved=remembered.token;}catch(_){}
 if(!saved)return;
 const route=new URLSearchParams(location.hash.slice(1)),today=new Date(Date.now()+9*3600000).toISOString().slice(0,10),now=today.slice(0,7);
 const shift=n=>new Date(Date.UTC(Number(now.slice(0,4)),Number(now.slice(5,7))-1+n,1)).toISOString().slice(0,7);
 const month=route.get('month')||'',data=route.get('tab')==='booking'?{bookingMonth:/^\d{4}-(0[1-9]|1[0-2])$/.test(month)&&month>=shift(-12)&&month<=shift(1)?month:now}:{};
 const controller=typeof AbortController==='function'?new AbortController():null;
 let timer,used=false;
 const key=JSON.stringify(data);
 const pending=Promise.race([
  fetch(window.ALG_API_URL,{method:'POST',mode:'cors',credentials:'omit',redirect:'follow',cache:'no-store',signal:controller?.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action:'snapshot',token:saved,data})}).then(async response=>{
   if(!response.ok)throw Error('Server HTTP '+response.status);
   const body=await response.json();if(body?.ok!==true)throw Error(typeof body?.error==='string'?body.error:'Invalid API response.');
   return {value:body.result};
  }).catch(error=>({error})),
  new Promise(resolve=>{timer=setTimeout(()=>{resolve({error:Error('서버 응답이 지연되었습니다.')});controller?.abort();},25000);})
 ]).finally(()=>clearTimeout(timer));
 window.algTakeSnapshotPrefetch=(token,payload)=>{
  if(used)return null;used=true;delete window.algTakeSnapshotPrefetch;
  if(token!==saved||JSON.stringify(payload)!==key){controller?.abort();return null;}
  return pending;
 };
})();

/* Guest startup prefetch. No credentials or member data are requested. */
(function(){
 let saved=false;try{const remembered=JSON.parse(localStorage.getItem('algRememberSession')||'null');saved=!!sessionStorage.getItem('algToken')||!!(remembered?.token&&remembered.expiresAt>Date.now());}catch(_){}
 if(saved||!window.ALG_API_URL||typeof fetch!=='function')return;
 if(typeof google!=='undefined'&&google.script&&google.script.run)return;
 const requests=new Map();
 function prefetch(action,data){
  const controller=typeof AbortController==='function'?new AbortController():null;
  let timer;
  const p=Promise.race([fetch(window.ALG_API_URL,{method:'POST',mode:'cors',credentials:'omit',redirect:'follow',cache:'no-store',signal:controller?.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action,token:'',data})}).then(async response=>{if(!response.ok)return null;const body=await response.json();return body?.ok===true?body.result:null;}),new Promise(resolve=>{timer=setTimeout(()=>{resolve(null);controller?.abort();},25000);})]).catch(()=>null).finally(()=>clearTimeout(timer));
  requests.set(action,p);
 }
 prefetch('publicHome',{});
 prefetch('publicBootstrap',{albumOnly:true,compactFirst:matchMedia('(max-width:600px)').matches||navigator.connection?.saveData===true});
 window.algTakePublicPrefetch=action=>{const p=requests.get(action);requests.delete(action);return p||null;};
})();
