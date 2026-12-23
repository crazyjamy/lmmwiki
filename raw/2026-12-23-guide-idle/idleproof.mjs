import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[320,'ko','reduce'],[390,'en','simple']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;const t=Date.now()-30000;s.adventures=[{uid:2,route:'bookshelf',start:t,end:t+20000}];
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const ids=['#fairyCollect','#adventureDoor','#roomQuestGuide'];
 await p.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 const sample=()=>p.evaluate(ids=>ids.map(id=>{
  const btn=document.querySelector(id),svg=btn.querySelector('[data-fairy]');
  const r=btn.getBoundingClientRect(),v=svg.querySelector('.fairy-attitude');
  const animations=svg.getAnimations({subtree:true});
  const breath=animations.find(a=>a.animationName==='guide-breath');
  return {id:svg.dataset.fairy,box:[r.x,r.y,r.width,r.height],scale:getComputedStyle(v).scale,
    duration:breath?.effect.getTiming().duration,phase:breath?.playState,
    effects:[...new Set(animations.map(a=>a.animationName).filter(a=>['guide-breath','guide-look','moa-ember','lumi-hand','lumi-sway','nari-roll'].includes(a)))]};
 }),ids);
 const start=await sample();
 await p.waitForTimeout(1250);
 const end=await sample();
 console.log(run,width,JSON.stringify(end));
 assert.deepEqual(start.map(x=>x.box),end.map(x=>x.box));
 if(mode==='batch'){
  assert.deepEqual(end.map(x=>x.duration),[3700,4800,3200]);
  for(let i=0;i<3;i++){
   assert.notEqual(start[i].scale,end[i].scale);
   assert(end[i].effects.includes(['moa-ember','lumi-sway','nari-roll'][i]));
   assert(end[i].effects.includes('guide-look'));
  }
 }else assert(end.every(x=>!x.effects.length));
 await p.screenshot({path:'/tmp/'+run+'-idle-'+width+'.png'});
 await p.click('#adventureDoor');
 await p.locator('#modal:not(.hidden)').waitFor();
 if(mode==='batch'){console.log('modal',width,(await sample()).map(x=>x.phase));assert((await sample()).every(x=>x.phase==='paused'));}
 await p.click('#modal .modal-heading .close');
 await p.click('#fairyCollect');
 await p.locator('#fairyCollect [data-mood=proud]').waitFor();
 assert.equal((await sample())[0].effects.length,0);
 await p.waitForTimeout(3100);
 await p.locator('#fairyCollect [data-resting]').waitFor();
 if(mode==='batch')assert.equal((await sample())[0].phase,'running');
 assert.deepEqual(errors,[]);
 console.log(width,'PASS');
}));
}finally{await b.close()}
