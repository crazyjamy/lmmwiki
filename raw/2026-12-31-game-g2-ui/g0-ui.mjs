import assert from 'node:assert/strict';
import {convertSky} from './web/one-sky.mjs';
import fs from 'node:fs';
import {createState,restore,mix,finishMix,getDust,inRoom,storeDust} from './web/dust-engine.mjs';
import {DUSTS} from './web/dust-data.mjs';
import {planWishes,smallWish,personality,finishWishPlay,claimWish,localDay,nearFavorite,lifeScene,FURNITURE_SPOTS} from './web/dust-life.mjs';
import {furnitureLimit,hasFurnitureSpace,placedCount} from './web/furniture-space.mjs';
import {toggleFurniture,FURNITURE} from './web/economy.mjs';
import {moveRoomItem,placeBeside} from './web/room-layout.mjs';
import {propPage} from './web/one-sky.mjs';
import {depart} from './web/star-trips.mjs';
const now=Date.now();
function fixture(n){
 let s=convertSky(createState(now));s.roomLevel=n===12?6:25;let t=now;
 for(let i=1;i<n;i++){assert(mix(s,{},t,()=> (i+.5)/DUSTS.length).ok);t+=1400;assert(finishMix(s,t));}
 return {s,t};
}
import {chromium} from 'playwright-core';
const browser=await chromium.launch({channel:'chrome'});
async function run(n,slot){
 let {s,t}=fixture(n);
 const a=inRoom(s)[0],b=inRoom(s)[1];
 const ar=personality(a.id).favorite.id,br=personality(b.id).favorite.id;
 if(slot){
  const fillers=FURNITURE.map(x=>x.id).filter(x=>![ar,br].includes(x)).slice(0,furnitureLimit(s.roomLevel)-1);
  s.ownedFurniture=[ar,br,...fillers];s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(id=>[id,1]));
  for(const id of fillers)assert(toggleFurniture(s,id,t).ok);
 }else{
  for(const other of inRoom(s).slice(2)){s.oneSky.dust[other.uid]=1;moveRoomItem(s,'dust',other.uid,90,80);}
  s.oneSky.dust[a.uid]=0;s.oneSky.dust[b.uid]=0;moveRoomItem(s,'dust',a.uid,15,15);moveRoomItem(s,'dust',b.uid,70,70);
 }
 assert(planWishes(s,t));assert.equal(smallWish(s,a,t).kind,slot?0:2);
 const p=await browser.newPage({viewport:{width:390,height:844},locale:'ko'});
 p.setDefaultTimeout(9000);
 const key='tiny-dust-club-v1',read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await p.addInitScript(([key,s])=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(s))},[key,s]);
 const click=async q=>p.locator(q).first().click(),pause=ms=>p.waitForTimeout(ms);
 try{
 await p.goto('https://crazyjamy.github.io/dustgame/',{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForSelector('#roomQuestGuide');if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying');await click('#roomQuestGuide');await click('[data-story-section=guide-wishes] summary');
 await click('[data-place-wish="1"]');
 if(slot)await p.waitForSelector('[data-playing-at=rug]');
 await p.waitForSelector('[data-claim-wish="1"]',{state:'attached'});await pause(700);
 let saved=await read();assert(smallWish(saved,saved.dusts[0]).ready);
 console.log(n,slot,'auto ready',ar,br);
 if(slot){
  if(!await p.locator('[data-story-section=guide-wishes][open]').count())await click('[data-story-section=guide-wishes] summary');
  await pause(500);
  assert.match(await p.locator('[data-cozy-place="2"]:visible').first().innerText(),/보관/);
  assert(!saved.decorations.includes(br));
  await click('[data-cozy-place="2"]');await pause(600);
  console.log(n,'full',await p.locator('body').innerText().then(x=>x.slice(0,175)));
  assert(await p.locator('[data-furniture=cushion]').first().isDisabled());
  await click('[data-furniture=rug]');await pause(600);
  await click('nav [data-page=room]');await click('#roomQuestGuide');
  await click('[data-story-section=guide-wishes] summary');
  await click('[data-place-wish="2"]');await p.waitForSelector('[data-playing-at=cushion]');
  await click('[data-claim-wish="2"]');await pause(700);
  assert.equal((await read()).sparkles,saved.sparkles+3);
  console.log(n,'recovered, played and claimed');
 }else{
  assert(moveRoomItem(saved,'dust',2,15,15).ok);
  assert(!smallWish(saved,saved.dusts[0]).ready);
  await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,saved]);
  await p.reload();if(await p.locator('#beginPlaying').isVisible())await click('#beginPlaying');
  await click('#roomQuestGuide');await click('[data-story-section=guide-wishes] summary');
  assert.equal(await p.locator('[data-claim-wish="1"]').count(),0);
  await click('[data-place-wish="1"]');await pause(600);if(!await p.locator('[data-claim-wish="1"]').first().isVisible())await click('[data-story-section=guide-rewards] summary');await click('[data-claim-wish="1"]');await pause(800);
  assert.equal((await read()).sparkles,saved.sparkles+3);
  console.log(n,'friend moved in fixture, UI re-placed and claimed');
 }
 const after=await read();
 await p.reload();await p.waitForSelector('#roomQuestGuide');await pause(600);
 const restored=await read();
 assert.equal(restored.sparkles,after.sparkles);
 assert.deepEqual(restored.roomPositions,after.roomPositions);
 assert(!claimWish(restored,slot?2:1).ok);
 console.log(n,slot,'reload and duplicate check OK');
 }catch(e){console.log(n,slot,e.message,(await p.locator('body').innerText()).slice(-300));throw e}
 finally{await p.close()}
}
try{const r=await Promise.allSettled([12,50].flatMap(n=>[true,false].map(slot=>run(n,slot))));assert(r.every(x=>x.status==='fulfilled'))}finally{await browser.close()}
