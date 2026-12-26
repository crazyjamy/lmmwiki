// Run with a game checkout, preview URL, seconds, width, CPU slowdown motion mode ("motion" or "reduce"), star count.
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const [root,url,seconds='300',w='375',cpu='1',mode='motion',stars='1']=process.argv.slice(2);
const {chromium}=createRequire(resolve(root,'package.json'))('playwright-core');
const game=file=>import(pathToFileURL(resolve(root,'web',file)));
const {createState}=await game('dust-engine.mjs'),{PREFS_KEY,defaultPreferences}=await game('player-settings.mjs');
const width=Number(w),mobile=width<600,locale=mobile?'ko':'en';
const browser=await chromium.launch({channel:'chrome'});
try{
 const p=await browser.newPage({viewport:{width,height:812},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?3:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());
 s.roomLevel=30;s.fairyOwned=true;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 for(let uid=2;uid<=Number(stars);uid++)s.dusts.push({...s.dusts[0],uid});
 s.nextUid=s.dusts.length+1;
 await p.addInitScript(([state,key,prefs])=>{
  if(!localStorage.getItem('tiny-dust-club-v1')){
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
   localStorage.setItem(key,JSON.stringify(prefs));
  }
 },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 await p.waitForSelector('#fairyCollect [data-resting]');
 assert.equal(await p.locator('.dust-room .room-dust').count(),Number(stars));
 const client=await p.context().newCDPSession(p);
 await client.send('Emulation.setCPUThrottlingRate',{rate:Number(cpu)});
 console.log(JSON.stringify({width,locale,cpu,mode,seconds,stars,chrome:browser.version(),bundle:await p.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name.split('/').pop()).find(n=>/^game-.*mjs/.test(n)))}));
 const memory=async gc=>{
  if(gc)await client.send('HeapProfiler.collectGarbage');
  const heap=await client.send('Runtime.getHeapUsage');
  console.log(JSON.stringify({elapsed:Math.round((Date.now()-start)/1000),gc,heapMiB:+(heap.usedSize/1048576).toFixed(2),...await client.send('Memory.getDOMCounters'),live:await p.locator('*').count()}));
 };
 const start=Date.now();
 await memory(true);
 await p.evaluate(()=>{
  const guides=[...document.querySelectorAll('.dust-room svg[data-fairy]')];
  if(guides.length!==3)throw Error('missing guide');
  const frames={rest:[],moving:[]},counts={},long=[];
  let last,previous='',hidden=0,changes=0,updates=0;
  const observer=new MutationObserver(()=>updates++);
  for(const svg of guides)observer.observe(svg.querySelector('[data-joint=armL]'),{attributes:true,attributeFilter:['transform']});
  const tasks=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>e.duration)));
  tasks.observe({type:'longtask'});
  const tick=t=>{
   const key=guides.filter(el=>el.dataset.gesture).map(el=>el.dataset.fairy+'-'+el.dataset.gesture).join('+');
   if(key!==previous){
    if(key)counts[key]=(counts[key]||0)+1;
    previous=key;changes++;
   }
   if(document.hidden)hidden++;
   if(last)frames[key?'moving':'rest'].push(t-last);
   last=t;
   token=requestAnimationFrame(tick);
  };
  let token=requestAnimationFrame(tick);
  window.endMeasure=()=>{
   cancelAnimationFrame(token);observer.disconnect();tasks.disconnect();
   const summary=arr=>{
    if(!arr.length)return null;
    arr.sort((a,b)=>a-b);
    const pct=f=>+arr[Math.floor(f*arr.length)].toFixed(1);
    const ms=arr.reduce((a,b)=>a+b,0);
    return {samples:arr.length,seconds:+(ms/1000).toFixed(2),callbacksPerSec:+(1000*arr.length/ms).toFixed(2),p50:pct(.5),p95:pct(.95),p99:pct(.99),max:+arr.at(-1).toFixed(1),over50:arr.filter(n=>n>50.1).length};
   };
   return {rest:summary(frames.rest),moving:summary(frames.moving),counts,changes,hidden,updates,longTasks:long,connected:guides.every(el=>el.isConnected)};
  };
 });
 const end=start+Number(seconds)*1000;
 for(let t=start+30000;t<end;t+=30000){
  await p.waitForTimeout(Math.max(0,t-Date.now()));await memory(false);
 }
 await p.waitForTimeout(Math.max(0,end-Date.now()));
 const result=await p.evaluate(()=>window.endMeasure());
 console.log(JSON.stringify(result));
 await memory(false);await memory(true);
 assert.deepEqual(errors,[]);assert(result.connected);
 assert.equal(!!result.moving,mode!=='reduce');
 console.log('PASS');
}finally{await browser.close()}
