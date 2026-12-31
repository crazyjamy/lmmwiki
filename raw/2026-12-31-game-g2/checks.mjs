import assert from 'node:assert/strict';
import {convertSky} from './public/one-sky.mjs';
import fs from 'node:fs';
import {createState,restore,mix,finishMix,mergeDust,mergeCandidates,getDust,firstSola,inRoom,storeDust,pet,readStory,checkMix,mixNeeds,level} from './public/dust-engine.mjs';
import {nextGoal,firstSteps} from './public/progression.mjs';
import {firstJourney,journeyCard} from './public/nari-journey.mjs';
import {DUSTS} from './public/dust-data.mjs';
import {roomCapacity,hasHomeSpace,hasStorageSpace,ROOMS} from './public/rooms.mjs';
import {buyMaterial,materialPrice,upgradeRoom,upgradeFurniture,collectGold,toggleFurniture} from './public/economy.mjs';
import {furnitureLimit,hasFurnitureSpace,placedCount} from './public/furniture-space.mjs';
import {claimFurnitureQuest} from './public/furniture-quests.mjs';
import {memoryProgress,readRoomMemory} from './public/room-memory.mjs';
import {depart,collectTrip,tripSeconds} from './public/star-trips.mjs';
import {planWishes,smallWish,personality,finishWishPlay,claimWish,localDay,nearFavorite,lifeScene,FURNITURE_SPOTS} from './public/dust-life.mjs';
import {moveRoomItem,placeBeside} from './public/room-layout.mjs';
import {isAway} from './public/adventures.mjs';
const now=Date.now(),src=fs.readFileSync('./public/dust.mjs','utf8');
const rec=d=>({group:d.group,rarity:d.rarity,essence:d.essence});
const first=(s,i,t=now)=>{assert(mix(s,{},t,()=> (i+.5)/DUSTS.length).ok);assert.equal(finishMix(s,t+1399),null);return finishMix(s,t+1400).dust;};
const extract=(name,next)=>src.slice(src.indexOf('function '+name+'('),src.indexOf('\nfunction '+next+'('));
const seatSrc=extract('chooseStorySeat','followGoal').trim();
const prepareSrc=extract('prepareFirstStory','chooseStorySeat').trim();
const route=(s,goal)=>{
 // Execute actual source handler bodies with only DOM/modal boundaries mocked.
 const f=new Function('state','firstSola','isAway','mergeCandidates','hasHomeSpace','hasStorageSpace','inRoom','takeOutDust','storeDust','swapStoredDust','dustName','esc','storyModal','openAdventures','openSurvey','openMerge','openStoryRecipe','followGoal','toast','save','render','level','dustPortrait','copies',prepareSrc+'\n'+seatSrc+'\nreturn prepareFirstStory('+goal.uid+')');
 return f(s,firstSola,isAway,mergeCandidates,hasHomeSpace,hasStorageSpace,inRoom,()=>{throw Error('unexpected takeOut')},storeDust,()=>{},d=>getDust(d.id).name,x=>x,(k,_,title,body)=>({route:'modal',title,body}),()=>({route:'adventure'}),()=>({route:'survey'}),uid=>({route:'merge',uid}),d=>({route:'recipe',id:d.id}),()=>({route:'follow'}),msg=>({route:'toast',msg}),()=>{},()=>{},level,()=>'',id=>s.dusts.filter(d=>d.id===id));
};
const out=[], routes={};let exactNoCost=0,paid=0;let directMerge=0;
for(let i=0;i<DUSTS.length;i++){
 let s=convertSky(createState(now));assert.equal(s.gold,60);assert.equal(s.sparkles,6);assert.equal(roomCapacity(s),2);
 const a=first(s,i);const g=nextGoal(s,now+1400),j=firstJourney(s,g,now+1400);
 assert.equal(inRoom(s).length,2);const z=route(s,g);let recipe=null;
 if(g.action==='duplicate'){
  const manual=structuredClone(s);assert(storeDust(manual,1,now+1400).ok);
  const sel=rec(getDust(a.id)),needs=mixNeeds(manual,sel);
  const price=needs.reduce((sum,x)=>sum+x.missing*materialPrice(x.key,x.id,manual),0);
  recipe={price,needs:needs.filter(x=>x.missing).map(x=>[x.key,x.id,x.missing]),manualGoal:route(manual,nextGoal(manual,now+1400)).route};if(price)paid++;else exactNoCost++;
 }else directMerge++;
 routes[z.route]=(routes[z.route]||0)+1;
 out.push({id:a.id,name:getDust(a.id).name,goal:g.action,uid:g.uid,stage:j.done,route:z.route,wrongMessage:z.body?.includes('모험 중인 별의 자리'),recipe,away:s.dusts.some(x=>isAway(s,x.uid))});
}
console.log('ALL FIRST OBSERVATION',JSON.stringify({count:out.length,routes,directMerge,exactNoCost,paid,minPrice:Math.min(...out.filter(x=>x.recipe?.price>0).map(x=>x.recipe.price)),maxPrice:Math.max(...out.map(x=>x.recipe?.price||0)),wrongBody:out.filter(x=>x.wrongMessage).length,wrongWithoutAway:out.filter(x=>x.wrongMessage&&!x.away).length,examples:out.filter(x=>x.id==='crumb'||x.recipe?.price>0).slice(0,12)},null,2));
fs.writeFileSync('first-observation.json',JSON.stringify(out,null,2));
// Supplemental three branches, event-time calculations only. No browser or actual time measure.
const examples=[0,out.findIndex(x=>x.id!=='crumb'&&x.recipe?.price===0),out.findIndex(x=>x.recipe?.price>0)];
for(const i of examples){
 let s=convertSky(createState(now)),t=now;const log=[];const snap=(label)=>log.push({label,seconds:(t-now)/1000,...{gold:s.gold,sparkles:s.sparkles,galaxy:s.roomLevel,stars:s.dusts.map(d=>[d.uid,d.id,level(d.xp),d.stored]),goal:nextGoal(s,t).action,memory:memoryProgress(s).pieces}});
 snap('start');assert(pet(s,t+1000,1).ok);t+=1500;let a=first(s,i,t);t+=1400;snap('free birth');
 if(a.id==='crumb'){assert(mergeDust(s,1,a.uid,t+1000).ok);t+=1000;}else{
  // Manual storage is an alternate engine path, not verified UI usability.
  assert(storeDust(s,1,t).ok);snap('store Sola manually');
  const sel=rec(getDust(a.id));for(const n of mixNeeds(s,sel)){
   if(!n.missing)continue;let cost=materialPrice(n.key,n.id,s)*n.missing;
   // count minimum repeated pet actions under 1100ms gate, without extra resource grants.
   let taps=0;while(s.sparkles<cost){t+=1100;assert(pet(s,t,a.uid).ok);taps++;}assert(buyMaterial(s,n.key,n.id,n.missing).ok);log.push({label:'buy material',cost,taps});
  }
  assert(mix(s,sel,t).ok);t+=1400;let p=finishMix(s,t).dust;assert.equal(p.id,a.id);assert(mergeDust(s,a.uid,p.uid,t+1000).ok);t+=1000;
 }
 snap('first growth');let d=inRoom(s)[0];assert(readStory(s,d.uid,0).ok);snap('first story');assert(claimFurnitureQuest(s,'rug',t).ok);assert(!claimFurnitureQuest(s,'rug',t).ok);snap('ring');
 assert(depart(s,d,level(d.xp),getDust(d.id).essence,()=>.1,t));const end=s.starTrips.trip.end;assert(!collectTrip(s,end-1,()=>.1));t=end;s=restore(JSON.stringify(s),t);assert(collectTrip(s,t,()=>.1));assert(!collectTrip(s,t,()=>.1));snap('first return (first discovery branch)');
 const restored=restore(JSON.stringify(s),t);assert.equal(restored.adventureCount,1);assert.equal(restored.gold,s.gold);assert.equal(restored.sparkles,s.sparkles);assert.equal(restored.dusts.find(x=>x.uid===d.uid).readStories.length,1);s=restored;
 // resource thresholds at 10 minutes, no accelerated browser and no assumptions about voluntary taps.
 t=now+600000;for(const d of inRoom(s))collectGold(s,d.uid,t);snap('600s engine model');
 console.log('SCENARIO',JSON.stringify({i,first:a.id,log,upgrade2:{gold:ROOMS[1].goldCost,sparkles:ROOMS[1].cost},upgrade3:{gold:ROOMS[2].goldCost,sparkles:ROOMS[2].cost},memory:memoryProgress(s)},null,2));
}
