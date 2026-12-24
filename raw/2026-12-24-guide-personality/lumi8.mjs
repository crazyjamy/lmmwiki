import {chromium} from 'playwright-core';
import {depart} from './web/star-trips.mjs';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[320,'ko','reduce'],[390,'en','simple'],[360,'ko','dismiss'],[350,'ko','failed']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},deviceScaleFactor:width===375?3:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;const t=Date.now()-30000;assert(depart(s,s.dusts[1],1,'moon',()=>.9,Date.now()-3600000,0));
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const door=p.locator('#adventureDoor');
 const lumi=door.locator('[data-fairy=keeper]');
 const snap=name=>p.screenshot({path:'/tmp/'+run+'-lumi-'+width+'-'+name+'.png',clip:{x:width-116,y:36,width:116,height:120}});
 await door.locator('[data-mood=joy]').waitFor();
 const box=await door.boundingBox();
 const before=await p.locator('#gold').innerText();
 assert.equal(await lumi.getAttribute('data-homecoming'),null);
 if(width===375)await snap('before');
 await door.click();
 await p.locator('[data-trip-collect]').waitFor();
 const close=()=>p.locator('#modal .modal-heading .close').click();
 if(mode==='dismiss'){
  await close();await p.waitForTimeout(700);
  assert.equal(await lumi.getAttribute('data-homecoming'),null);
  assert.equal(await p.locator('#gold').innerText(),before);
  console.log(width,'dismiss PASS');return;
 }
 if(mode==='failed'){
  await p.evaluate(()=>{
   const original=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){
    if(k==='tiny-dust-club-v1'){window.failCount=(window.failCount||0)+1;throw new DOMException('QA','QuotaExceededError')}
    return original.call(this,k,v);
   };
  });
  await p.click('[data-trip-collect]');
  await p.waitForFunction(()=>window.failCount>0);
  await p.waitForTimeout(350);
  if(await p.locator('#modal .modal-heading .close').isVisible())await close();
  await p.waitForTimeout(950);
  assert.equal(await lumi.getAttribute('data-homecoming'),null);
  assert.equal(await p.locator('#gold').innerText(),before);
  assert(await p.evaluate(()=>!!JSON.parse(localStorage.getItem('tiny-dust-club-v1')).starTrips.trip));
  console.log(width,'failed save PASS');return;
 }
 await p.click('[data-trip-collect]');
 await p.locator('.trip-return').waitFor();
 await p.waitForTimeout(850);
 assert.equal(await lumi.getAttribute('data-homecoming'),null);
 await close();
 await door.locator('[data-homecoming]').waitFor();
 await p.waitForTimeout(950);
 const peak=await lumi.evaluate(e=>({
  head:e.querySelector('.guide-head').getAnimations().map(a=>a.animationName),
  mood:e.dataset.mood,shade:getComputedStyle(e.querySelector('.lumi-light')).stopColor,
  left:getComputedStyle(e.querySelector('.lumi-left')).translate,
  right:getComputedStyle(e.querySelector('.lumi-right')).translate,
  anim:e.getAnimations({subtree:true}).filter(a=>a.animationName==='lumi-beacon').length,
  gold:document.querySelector('#gold').textContent
 }));
 console.log(run,width,mode,JSON.stringify(peak));
 if(width===375)await snap('welcome');
 await p.screenshot({path:'/tmp/'+run+'-lumi-'+width+'.png',scale:'css'});
 assert.deepEqual(peak.head,mode==='batch'?['lumi-cheer']:[]);assert.equal(peak.mood,'joy');assert.equal(peak.anim,mode==='batch'?1:0);
 assert.notEqual(peak.shade,'rgb(119, 221, 255)');
 assert.notEqual(peak.gold,before);
 assert(parseFloat(peak.left)>3&&parseFloat(peak.right)<-3);
 await p.waitForTimeout(2250);
 assert.equal(await lumi.getAttribute('data-homecoming'),null);
 assert.deepEqual(await door.boundingBox(),box);
 if(width===375){
  await snap('after');
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForTimeout(1400);
  console.log('reload',await p.title(),(await p.locator('body').innerText()).slice(-240),errors);
  await p.screenshot({path:'/tmp/lu-reload.png',scale:'css'});
  if(await p.locator('#beginPlaying').isVisible())await p.click('#beginPlaying');
  await door.locator('[data-mood]').waitFor();
  assert.equal(await p.locator('#gold').innerText(),peak.gold);
  assert.equal(await lumi.getAttribute('data-homecoming'),null);
  await door.click();await p.waitForTimeout(400);
  assert.equal(await p.locator('[data-trip-collect]').count(),0);
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS');
}));
}finally{await b.close()}
