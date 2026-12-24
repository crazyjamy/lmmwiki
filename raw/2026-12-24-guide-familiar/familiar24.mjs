import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
import {rememberFairyVisit} from './web/fairy-visits.mjs';
import {depart} from './web/star-trips.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
const cases=[['gold',375,'ko'],['return',390,'en'],['mission',375,'ko'],['welcome',390,'ko'],['reduce',320,'ko'],['simple',1280,'en'],['normal',360,'en']];
for(let i=0;i<cases.length;i+=1)await Promise.all(cases.slice(i,i+1).map(async ([mode,width,locale])=>{
 const reward=['gold','return','mission'].includes(mode);
 const p=await b.newPage({viewport:{width,height:812},deviceScaleFactor:width<400?2:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(20000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const now=Date.now(),s=createState(now-(reward?0:125000));s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;
 s.dusts[0].goldAt=mode==='gold'?now-1000:now+120000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 if(mode==='return')assert(depart(s,s.dusts[1],1,'moon',()=>.9,now-3600000,0));
 const ids=['fairy','keeper','nari'];
 if(mode!=='normal')for(const id of ids)for(let n=reward?2:3;n>=1;n--)rememberFairyVisit(s,id,now-n*86400000);
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 const count=()=>p.locator('[data-familiar]').count();
 const target={gold:'fairy',return:'keeper',mission:'nari'}[mode];
 if(mode==='gold')await p.click('#fairyCollect');
 if(mode==='return'){
  await p.click('#adventureDoor');await p.click('[data-trip-collect]');await p.locator('.trip-return').waitFor();await p.waitForTimeout(850);await p.click('#modal .modal-heading .close');
 }
 if(mode==='mission'){
  await p.click('#roomQuestGuide');await p.click('[data-story-section="guide-rewards"] summary');await p.locator('[data-claim-furniture]').first().click();
  await p.locator('.quest-receipt').click();await p.click('#modal .close');
 }
 if(reward||mode==='welcome'){
  const sel='[data-familiar="'+mode+'"]';
  await p.locator(sel).first().waitFor({state:'attached'});
  assert.equal(await count(),reward?1:3);
  await p.waitForFunction(sel=>{
   const nodes=[...document.querySelectorAll(sel)];
   return nodes.length&&nodes.every(el=>el.hasAttribute('data-beaming')&&getComputedStyle(el.querySelector('.fairy-expression')).display!=='none'&&
    getComputedStyle(el.querySelector('.fairy-pose')).animationName===({fairy:'moa-hello',keeper:'lumi-hello',nari:'nari-hello'})[el.dataset.fairy]);
  },sel);
  for(const id of reward?[target]:ids){
   const el=p.locator(sel+'[data-fairy="'+id+'"]');
   if(id==='nari'&&!reward)assert.deepEqual(await el.locator('.nari-ring').evaluateAll(els=>els.map(e=>getComputedStyle(e).animationName)),['nari-lower','nari-lower']);
   const r=await el.boundingBox();
   await p.screenshot({path:'/tmp/'+run+'-familiar-'+mode+'-'+id+'.png',clip:{x:Math.min(width-108,Math.max(0,r.x+r.width/2-54)),y:r.y+r.height/2-50,width:108,height:100}});
  }
  await p.locator(sel).first().waitFor({state:'detached'});
 }else{
  await p.waitForTimeout(1050);assert.equal(await count(),0);
 }
 const saved=await read();
 if(reward){
  for(const id of ids)assert.equal(saved.fairyVisits[id].count,id===target?3:2);
  await p.reload({waitUntil:'domcontentloaded'});
  if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');
  await p.waitForTimeout(800);assert.equal(await count(),0);
  const again=await read();assert.deepEqual(again.fairyVisits,saved.fairyVisits);
  assert.equal(again.gold,saved.gold);assert.equal(again.adventureCount,saved.adventureCount);assert.deepEqual(again.ownedFurniture,saved.ownedFurniture);
 }else assert.deepEqual(saved.fairyVisits,s.fairyVisits);
 assert.deepEqual(errors,[]);console.log(width,mode,'PASS',JSON.stringify(saved.fairyVisits));await p.close();
}));
}finally{await b.close()}
