import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
const zone=hour=>{
 let offset=(hour-new Date().getUTCHours()+24)%24;
 if(offset>12)offset-=24;
 return offset?'Etc/GMT'+(offset>0?'-':'+')+Math.abs(offset):'UTC';
};
const cases=[[375,'ko','fairy',7],[390,'ko','nari',22],[1280,'en','keeper',23],[360,'en','day',14],[320,'ko','reduce',7],[380,'en','simple',22]];
await Promise.all(cases.map(async ([width,locale,mode,hour])=>{
 const p=await b.newPage({viewport:{width,height:812},deviceScaleFactor:['fairy','nari','keeper'].includes(mode)?3:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 const c=await p.context().newCDPSession(p);
 await c.send('Emulation.setTimezoneOverride',{timezoneId:zone(hour)});
 p.setDefaultTimeout(19500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const now=Date.now(),s=createState(now);
 s.fairyOwned=mode!=='keeper';s.roomLevel=mode==='nari'?1:30;
 s.dusts[0].goldAt=mode==='nari'?now-1000:now+120000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 if(['fairy','nari'].includes(mode))s.adventures=[{uid:2,route:'bookshelf',start:now-30000,end:now-10000}];
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const status=()=>p.evaluate(()=>[new Date().getHours(),...[...document.querySelectorAll('.dust-room svg[data-fairy]')].map(s=>[s.dataset.fairy,s.dataset.mood,s.dataset.routine,s.dataset.greeting])]);
 const routine=p.locator('.dust-room [data-routine]');
 await p.waitForTimeout(8600);
 console.log(width,mode,JSON.stringify(await status()));
 if(['day','reduce','simple'].includes(mode)){
  assert.equal(await routine.count(),0);
  await p.waitForTimeout(6600);assert.equal(await routine.count(),0);
 }else{
  await routine.waitFor();
  assert.equal(await routine.count(),1);
  assert.equal(await routine.getAttribute('data-fairy'),mode);
  const pose=hour===7?'stretch':'yawn';
  assert.equal(await routine.getAttribute('data-routine'),pose);
  assert.equal(await routine.evaluate(el=>getComputedStyle(el).overflow),'visible');
  const node=routine.locator('.fairy-pose');
  assert.equal(await node.evaluate(el=>getComputedStyle(el).animationName),'guide-'+pose);
  await p.waitForTimeout(540);
  await p.mouse.move(2,2);
  const r=await routine.boundingBox(),x=Math.min(width-122,Math.max(0,r.x+r.width/2-61));
  await p.screenshot({path:'/tmp/'+run+'-day-'+mode+'.png',clip:{x,y:r.y+r.height/2-52,width:122,height:104}});
  if(mode==='fairy'){
   const star=await p.locator('.room-dust.selected').boundingBox();
   await p.mouse.move(star.x+star.width/2,star.y+star.height/2);await p.mouse.down();
   assert.equal(await routine.count(),0);
   await p.mouse.move(250,590,{steps:6});await p.waitForSelector('[data-watching]');await p.mouse.up();
  }else if(mode==='keeper'){

   await c.send('Emulation.setTimezoneOverride',{timezoneId:zone(0)});
   await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
   await p.waitForTimeout(700);assert.equal(await routine.count(),0);
   await c.send('Emulation.setTimezoneOverride',{timezoneId:zone(7)});
   await p.waitForTimeout(8300);
   console.log('resume',JSON.stringify(await status()));assert.equal(await routine.count(),0);
  }else{
   await p.waitForTimeout(2200);assert.equal(await routine.count(),0);
   await p.click('#adventureDoor');await p.locator('#modal:not(.hidden)').waitFor();
  }
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS');
}));
}finally{await b.close()}
