import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[320,'ko','reduce'],[390,'en','simple']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},deviceScaleFactor:width===375?3:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+120000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const ids=['#fairyCollect','#adventureDoor','#roomQuestGuide'];
 await p.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 const centers=async selectors=>p.evaluate(sel=>sel.map(id=>{const r=document.querySelector(id).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}),selectors);
 const [moa,lumi,nari]=await centers(ids);
 const read=()=>p.evaluate(()=>[...document.querySelectorAll('[data-watching]')].map(el=>[el.dataset.fairy,el.dataset.mood,getComputedStyle(el.querySelector('.fairy-eyes')).translate,getComputedStyle(el.querySelector('.fairy-attitude')).rotate]));
 const first='.room-dust.selected',second='.room-dust:not(.selected)';
 const start=async()=>{
  const [star]=await centers([first]);
  await p.mouse.move(...star);await p.mouse.down();await p.mouse.move(star[0]-22,star[1],{steps:3});
  await p.waitForSelector('.moving-item');
 };
 const move=async ([x,y],who,name)=>{
  await p.mouse.move(x,y,{steps:6});await p.waitForTimeout(285);
  if(name){
   const parts=await p.evaluate(who=>[...document.querySelectorAll('.dust-room [data-fairy="'+who+'"] .guide-follow')].map(el=>{
    const style=getComputedStyle(el),m=new DOMMatrix(style.transform);
    return {pose:Array.from("abcdef",k=>el.getCTM()[k]),animation:style.animationName,offset:parseFloat(style.rotate)+Math.atan2(m.b,m.a)*180/Math.PI};
   }),who);
   console.log(width,name,parts.map(p=>[p.animation,p.offset]));
   assert.equal(parts.length,who==='nari'?2:1);
   if(who==='nari')assert.deepEqual(parts[0].pose,parts[1].pose);
   for(const part of parts){
    if(mode==='batch'){assert.equal(part.animation,'guide-settle');assert.ok(part.offset>.1)}
    else assert.equal(part.animation,'none');
   }
  }
  await p.waitForTimeout(235);
  const watched=await read();console.log(width,name,JSON.stringify(watched));
  assert.deepEqual(watched.map(a=>a[0]),mode==='batch'&&who?[who]:[]);
  if(mode==='batch'&&who)assert.notEqual(watched[0][3],'none');
  if(width===375&&name){
   await p.screenshot({path:'/tmp/'+run+'-follow-room-'+name+'.png',scale:'css'});
   const pos=who==='keeper'?lumi:who==='nari'?nari:moa;
   await p.screenshot({path:'/tmp/'+run+'-follow-'+name+'.png',clip:{x:width-175,y:pos[1]-55,width:175,height:110}});
  }
 };
 const cancel=async()=>{
  await p.evaluate(()=>document.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1,bubbles:true})));
  await p.mouse.up();await p.waitForTimeout(500);assert.deepEqual(await read(),[]);
 };
 console.log(width,'centers',moa,lumi,nari,await centers([first,second]));
 await start();
 assert.equal(await p.locator('.moving-item .life-bubble:visible').count(),0);
 await move([moa[0]-78,moa[1]-23],'fairy','moa');
 await move([nari[0]-68,nari[1]],'nari','nari');
 await move([lumi[0]-85,lumi[1]+34],'keeper','lumi');
 await move([30,310],null,null);
 await move([lumi[0]-82,lumi[1]+30],'keeper',null);
 await cancel();
 await p.click('#togglePlacement');await p.waitForTimeout(410);
 await start();await move([moa[0]-77,moa[1]],null,null);await cancel();
 await p.click('#togglePlacement');await p.waitForTimeout(500);
 await start();await p.mouse.move(122,350,{steps:6});await p.mouse.up();
 await p.waitForTimeout(500);assert.deepEqual(await read(),[]);
 await p.waitForSelector('.room-dust.selected.positioned');

 await start();await p.mouse.move(...lumi,{steps:10});await p.mouse.up();
 await p.locator('#modal:not(.hidden)').waitFor();assert.deepEqual(await read(),[]);
 console.log(width,'door',await p.locator('#modalTitle').innerText());
 await p.click('#modal .close');await p.waitForTimeout(480);
 await start();await p.mouse.move(...(await centers([second]))[0],{steps:10});await p.mouse.up();
 await p.locator('.merge-complete').waitFor();
 assert.equal(await p.locator('.room-dust').count(),1);assert.deepEqual(await read(),[]);
 assert.deepEqual(errors,[]);console.log(width,'PASS');
}));
}finally{await b.close()}
