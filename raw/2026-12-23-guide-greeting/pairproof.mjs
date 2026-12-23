import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from './web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[360,'ko','absent'],[390,'ko','nari'],[380,'ko','claim'],[320,'ko','reduce'],[390,'en','simple']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},deviceScaleFactor:width===375||mode==='nari'?3:1,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=mode!=='absent';s.roomLevel=mode==='nari'?1:30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+120000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const read=()=>p.evaluate(()=>[...document.querySelectorAll('.dust-room svg[data-fairy]')].map(s=>[s.dataset.fairy,s.dataset.mood,s.dataset.greeting,s.closest('button').dataset.badge]));
 const wave=p.locator('[data-greeting="wave"]');
 if(mode==='nari'){
  await wave.waitFor();
  console.log(width,mode,await read());
  await p.locator('#roomQuestGuide [data-greeting="reply"]').waitFor({timeout:48000});
  await p.waitForTimeout(1350);
  const pose=p.locator('#roomQuestGuide .fairy-pose');
  assert.equal(await pose.evaluate(el=>getComputedStyle(el).animationName),'guide-bounce');
  const r=await p.locator('#roomQuestGuide').boundingBox();
  await p.screenshot({path:'/tmp/'+run+'-pair-nari.png',clip:{x:width-130,y:r.y-18,width:130,height:105}});
  console.log('Nari second exchange',await read());
 }else if(mode==='claim'){
  await wave.waitFor();await p.waitForTimeout(280);
  await p.click('#roomQuestGuide');
  assert.equal(await p.locator('[data-greeting]').count(),0);
  await p.click('[data-story-section="guide-rewards"] summary');
  const claim=p.locator('[data-claim-furniture]').first();
  await claim.waitFor();
  const id=await claim.getAttribute('data-claim-furniture');
  await claim.click();
  await p.waitForFunction(id=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).ownedFurniture.includes(id),id);
  console.log('saved reward',id);
 }else if(mode!=='batch'){
  await p.waitForTimeout(8900);
  console.log(width,mode,await read());
  assert.equal(await p.locator('[data-greeting]').count(),0);
 }else{
  try{await wave.waitFor()}catch(e){console.log(width,await read());throw e}
  console.log(width,mode,await read());
  const reply=p.locator('[data-greeting="reply"]');
  assert.equal(await reply.count(),1);assert.equal(await reply.getAttribute('data-fairy'),'keeper');
  await p.waitForTimeout(340);
  const anim=await wave.locator('.moa-right').evaluate(el=>getComputedStyle(el).animationName);
  assert.equal(anim,'guide-wave');
  if(width===375){
   const shot=async(sel,name)=>{
    const r=await p.locator(sel).boundingBox();
    await p.screenshot({path:'/tmp/'+run+'-pair-'+name+'.png',clip:{x:width-130,y:r.y-18,width:130,height:105}});
   };
   await shot('#fairyCollect','moa');
   await p.waitForTimeout(760);
   await shot('#adventureDoor','lumi');
   const eyes=await reply.locator('.fairy-eyes').evaluate(el=>[getComputedStyle(el).animationName,getComputedStyle(el).opacity]);
   console.log(width,eyes);assert.deepEqual(eyes,['guide-open','0']);
   const r=await p.locator('.room-dust.selected').boundingBox();
   await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();
   assert.equal(await p.locator('[data-greeting]').count(),0);
   await p.mouse.move(245,594,{steps:5});
   await p.waitForSelector('[data-watching]');
   await p.mouse.up();
  }else{
   await p.waitForTimeout(2200);
   assert.equal(await p.locator('[data-greeting]').count(),0);
  }
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS');
}));
}finally{await b.close()}
