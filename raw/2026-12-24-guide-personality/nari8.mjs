// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState,mix,finishMix} from './web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from './web/player-settings.mjs';

const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[320,'en'],[390,'ko'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({viewport:{width,height:740},deviceScaleFactor:width===375?3:1,locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  // Seed just the matching pair. All unlocks and claims go through game controls.
  const now=Date.now()-3000,state=createState(now);
  mix(state,{},now,()=>0);
  finishMix(state,now+1500);
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:width!==390},state]);

  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  const shot=async name=>{
   if(process.env.SHOTS&&width===375){
    if(name!=='received')await page.waitForTimeout(650);
    await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
   }
  };
  const progress=async expected=>{
   const track=page.locator('.nari-track');
   await track.waitFor();
   assert.ok((await track.innerText()).includes(expected));
   assert.equal(await track.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  await progress('2/4');
  await click('[data-next-goal]');
  await click('[data-confirm-merge]');
  await click('[data-chapter]');
  await click('[data-quest-guide=today]');
  await progress('4/4');
  await page.mouse.move(1,1);
  await page.waitForTimeout(350);
  await shot('ring');
  const ring=page.locator('[data-claim-furniture=rug]');
  assert.equal(await ring.count(),1);
  assert.match(await ring.evaluate(b=>getComputedStyle(b).backgroundImage),/linear-gradient/);
  if(width===390){
   // Block one save and ensure retrying is safe.
   await page.evaluate(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
     if(k==='tiny-dust-club-v1'&&JSON.parse(v).ownedFurniture.includes('rug')){
      Storage.prototype.setItem=write;
      throw new Error('Simulated write failure');
     }
     return write.call(this,k,v);
    };
   });
   await ring.click();
   await page.waitForTimeout(400);
   assert.deepEqual((await read()).ownedFurniture,[]);
   assert.equal((await read()).fairyVisits,undefined);
   assert.equal(await page.locator('.quest-receipt').count(),0);
  }
  if(width===375)await ring.click();else await ring.evaluate(b=>{b.click();b.click()});
  const receipt=page.locator('.quest-receipt');
  await receipt.waitFor();
  assert.match(await receipt.innerText(),/행성 고리|Planet Ring/);
  if(reduced)assert.equal(await receipt.locator('.quest-medal i').count(),0);
  await page.waitForTimeout(400);
  await shot('received');
  const nari=page.locator('#roomQuestGuide [data-fairy=nari]');
  assert.equal(await nari.getAttribute('data-celebrating'),null);
  await receipt.click();
  await click('#modal .close');
  await page.locator('#roomQuestGuide [data-celebrating]').waitFor({state:'attached'});
  const snap=async name=>{
   if(width!==375)return;
   const r=await page.locator('#roomQuestGuide').boundingBox();
   await page.screenshot({path:'/tmp/nari-'+name+'.png',clip:{x:r.x-27,y:r.y-19,width:90,height:96}});
  };
  const box=await page.locator('#roomQuestGuide').boundingBox();
  const head=await nari.evaluate(svg=>svg.querySelector('.guide-head').getAnimations().map(a=>a.animationName));
  assert.deepEqual(head,reduced||width===390?[]:['nari-bow']);
  console.log(width,head);
  const animations=await nari.evaluate(svg=>svg.getAnimations({subtree:true}).filter(a=>a.animationName==='nari-clap').map(a=>a.effect.getKeyframes().map(k=>k.offset)));
  if(width!==320&&width!==390)assert.deepEqual(animations,Array(2).fill([0,.14,.28,.4,.54,.67,.94,1]));

  const sample=()=>nari.evaluate(svg=>{
   const l=svg.querySelector('.nari-left'),r=svg.querySelector('.nari-right'),wink=svg.querySelector('.nari-wink');
   return {hands:getComputedStyle(l).translate,gap:r.getBoundingClientRect().left-l.getBoundingClientRect().right,
    wink:getComputedStyle(wink).opacity,smile:getComputedStyle(svg.querySelector('.fairy-expression')).opacity,
    count:svg.getAnimations({subtree:true}).filter(a=>a.animationName==='nari-clap').length};
  });
  await page.waitForTimeout(700);
  console.log(width,'first',await sample());
  await snap('clap');
  await page.waitForTimeout(230);
  if(width===375)await snap('apart');
  if(!reduced&&width!==390)await page.waitForFunction(()=>{
   const wink=document.querySelector('#roomQuestGuide [data-celebrating] .nari-wink');
   return wink&&getComputedStyle(wink).opacity==='1';
  });
  const second=await sample();
  console.log(width,'second',second);
  await snap('wink');
  assert.equal(second.count,reduced||width===390?0:2);
  assert.equal(second.wink,'1');
  if(reduced||width===390)assert.equal(await nari.locator('.fairy-expression').evaluate(e=>getComputedStyle(e).display),'none');
  if(width===375)await page.screenshot({path:'/tmp/nari-room.png',scale:'css'});
  await page.waitForFunction(()=>!document.querySelector('#roomQuestGuide [data-celebrating]'));
  assert.equal(await nari.getAttribute('data-celebrating'),null);
  assert.deepEqual(await page.locator('#roomQuestGuide').boundingBox(),box);
  await snap('end');
  assert.deepEqual((await read()).ownedFurniture,['rug']);
  assert.equal((await read()).fairyVisits.nari.count,1);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.locator('#beginPlaying, #roomQuestGuide [data-mood]').first().waitFor();
  if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
  await page.locator('#roomQuestGuide [data-mood]').waitFor();
  assert.equal(await nari.getAttribute('data-celebrating'),null);
  assert.deepEqual((await read()).ownedFurniture,['rug']);
  assert.equal((await read()).fairyVisits.nari.count,1);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }
}finally{await browser.close()}
