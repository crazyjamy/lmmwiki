// 3-37A · dustgame bad59f0의 scripts/로 복사한 뒤 게임 루트에서 node scripts/measure-star-337.mjs 실행.
// 게임 파일은 수정하지 않는다. 분리된 로컬 응답에서만 감정 발광 또는 배경 흐림을 제거한다.
import {chromium} from 'playwright-core';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {resolve,sep} from 'node:path';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const mode='soak';
const browser=await chromium.launch({channel:'chrome'});
const origin='http://127.0.0.1:18952';
const cache=new Map();
async function open(n,width,lang,setting){
 const root=resolve('web');
 const mobile=width<500;
 const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async r=>{
  const url=new URL(r.request().url());
  const path=resolve(root,url.pathname==='/'?'index.html':url.pathname.slice(1));
  if(url.origin!==origin||!path.startsWith(root+sep))return r.abort();
  try{
   if(!cache.has(path))cache.set(path,await readFile(path));
   let body=cache.get(path);
   // Expose read-only lifecycle probes in the intercepted response, never in the game bundle.
   if(setting==='dark'&&path.endsWith('/live-star-motion.mjs'))body=String(body).replace('if(!neighbor&&!reduced&&pose.animate)light=', 'if(false)light=');
   if(path.endsWith('/room-touch.mjs'))body=body+'\nglobalThis.touchBusy=()=>[!!current,pending!=null];';
   if(path.endsWith('/live-star-motion.mjs'))body=body+'\nglobalThis.motionBusy=()=>!!liveMotionKind();globalThis.motionKind=liveMotionKind;';
   await r.fulfill({body,contentType:({mjs:'text/javascript',js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2'})[path.split('.').pop()]||'application/octet-stream'});
  }catch{await r.abort()}
 });
 const s=sceneState(normalizeScene({mode:'denseRewards'}),Date.now());
 s.dusts=s.dusts.slice(0,n);
 s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
 s.roomPositions.dust[1]={x:50,y:-30};
 s.roomPositions.dust[2]={x:37,y:-30};
 s.life.pairs=['1:2'];
 await page.addInitScript(({s,lang,setting})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:setting==='reduced',visualEffects:setting!=='off',language:lang,introSeen:true}));
  window.money=()=>{const {gold,sparkles}=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return [gold,sparkles]};
  window.q=s=>document.querySelector(s);
  window.framesFor=async ms=>{
   const start=performance.now(),intervals=[];let prev=start;
   do{
    await new Promise(requestAnimationFrame);
    const now=performance.now();
    intervals.push(now-prev);prev=now;
   }while(prev-start<ms);
   return intervals;
  };
  window.hit=async (selector,pointer=false)=>{
   const el=q(selector);
   if(!el||el.disabled||el.closest('[inert]')||!el.checkVisibility({visibilityProperty:true}))throw Error('unavailable '+selector);
   // A bare click bypasses the game's pointerdown pause for ambient expressions.
   if(pointer)for(const type of ['pointerdown','pointerup']){
    el.dispatchEvent(new PointerEvent(type,{bubbles:true,isPrimary:true,pointerId:1,pointerType:'mouse',button:0}));
   }
   const start=performance.now();
   el.click();
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   return performance.now()-start;
  };
 },{s,lang,setting});
 await page.goto(origin);
 await page.waitForSelector('.room-dust.selected',{timeout:8000});
 if(await page.locator('#modal .close:visible').count())await page.locator('#modal .close:visible').click();
 await page.waitForTimeout(1000);
 const check=await page.evaluate(()=>[document.querySelectorAll('.room-dust').length,document.documentElement.classList.contains('reduce-motion'),document.documentElement.classList.contains('simple-effects'),document.documentElement.lang]);
 assert.deepEqual(check,[n,setting==='reduced',setting==='off',lang]);
 return {page,errors};
}
function stats(frames){
 const sorted=frames.slice(1).sort((a,b)=>a-b);
 const round=x=>Math.round(x*10)/10;
 return {count:sorted.length,p50:round(sorted[Math.floor(sorted.length*.5)]),p95:round(sorted[Math.floor(sorted.length*.95)]),max:round(sorted.at(-1)),over50:sorted.filter(x=>x>50).length};
}
async function round(page,old){
 const result=await page.evaluate(async ({old,pointer})=>{
  const clicks=[];
  const frames=framesFor(6800);
  clicks.push(await hit('.room-dust.selected',pointer));
  if(!q('#dustPopup .care-dock'))throw Error('missing panel');
  await new Promise(r=>setTimeout(r,2100));
  if(!old&&!q('.touch-invite'))throw Error('missing invite');
  clicks.push(await hit('.room-dust.selected',pointer));
  return {clicks:clicks.map(Math.round),frames:await frames};
 },{old,pointer:mode==='soak'});
 return {clicks:result.clicks,active:stats(result.frames)};
}
try{
 console.log(JSON.stringify({mode,browser:browser.version()}));
const cases=[[9,'normal'],[24,'normal'],[50,'normal'],[50,'clear'],[50,'dark'],[50,'off']];
for(const [n,k] of [...cases,...cases.slice().reverse()]){
 const {page,errors}=await open(n,390,'ko',k);
 if(k==='clear')await page.addStyleTag({content:'.touch-veil{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'});
 const c=await page.context().newCDPSession(page);
 await c.send('Performance.enable');
 const metrics=async()=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
 const idle=stats(await page.evaluate(()=>framesFor(2400)));
 await page.evaluate(()=>{window.lit=false;window.reply=false;window.blur='';const obs=new MutationObserver(()=>{if(q('[id^="room-light-"]'))window.lit=true;if(q('[data-touch-phase="reply"]'))window.reply=true;if(!window.blur&&q('.touch-veil'))window.blur=getComputedStyle(q('.touch-veil')).backdropFilter});obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-touch-phase']})});
 const a=await metrics(),active=await round(page,false),b=await metrics();
 const extra=await page.evaluate(()=>({lit,reply,blur:window.blur}));
 const cpu=Object.fromEntries(['TaskDuration','LayoutDuration','RecalcStyleDuration','ScriptDuration'].map(x=>[x,Math.round(1000*(b[x]-a[x]))]));
 console.log(JSON.stringify({n,k,idle,...active,...extra,cpu,errors}));
 assert.deepEqual(errors,[]);
 assert.equal(extra.reply,true);
 assert.equal(extra.lit,!['dark','off'].includes(k));
 assert.equal(extra.blur,['clear','off'].includes(k)?'none':'blur(2px)');
 await page.close();
}
}finally{await browser.close()}
