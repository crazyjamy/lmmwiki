// Node 24: node scripts/growth-9.mjs ../dustgame > scripts/growth-9.csv
// Public 46 (31789a7). Continue after Lv.100. One row per seed and checkpoint.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const load=name=>import(pathToFileURL(resolve(process.argv[2],'web',name+'.mjs')));
const {createState,restore,mix,finishMix,mergeCandidates,mergeDust,storeDust,takeOutDust,level,unlockedStories}=await load('dust-engine');
const {FAIRY_PRICE,ROOMS,collectGold,collectAllGold,buyFairy,upgradeFurniture,upgradeRoom}=await load('economy');
const {canUpgrade,upgradeCost}=await load('furniture');
const {claimFurnitureQuest}=await load('furniture-quests');
const {roomCapacity,homeCount,storageCapacity,storedCount,hasStorageSpace}=await load('rooms');
const {dropDailySparkles,collectDailySparkle}=await load('daily-sparkles');
const {galaxyStoryProgress}=await load('galaxy-stories');
const {validSky}=await load('personal-sky');
const start=Date.UTC(2026,11,12),step=8*3600000;
assert.equal(FAIRY_PRICE,80);
// Independent one-merge probes. Restore the active count, never modify the main run.
function storedFirstChapters(s,episodes,now){
 if(roomCapacity(s)-homeCount(s)<2)return 0;
 const pairs=new Map();
 for(const d of s.dusts){
  if(!d.stored||episodes.has(d.id+'-0'))continue;
  if(!pairs.has(d.id))pairs.set(d.id,[]);
  pairs.get(d.id).push(d.uid);
 }
 let count=0;
 for(const [id,uids] of pairs){
  if(uids.length<2)continue;
  const [a,b]=uids,copy=structuredClone(s);
  assert(takeOutDust(copy,a,now).ok&&takeOutDust(copy,b,now).ok);
  const merged=mergeDust(copy,a,b,now);
  assert(merged.ok&&merged.dust.id===id&&unlockedStories(merged.dust)===1);
  assert(storeDust(copy,a,now).ok);
  assert.equal(homeCount(copy),homeCount(s));
  assert.equal(storedCount(copy),storedCount(s)-1);
  count++;
 }
 return count;
}
function play(limit,extra,seed){
 let x=seed,now=start,s=createState(start);
 const draw=()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296);
 let observations=0,merges=0,added=0,manual=0,auto=0,blocked=0,prev=0,lastNew=0,peak=0;
 const reached={},episodes=new Set();
 function birth(){
  assert(mix(s,{},now,draw).ok);now+=1400;observations++;
  return finishMix(s,now).dust;
 }
 function fill(){while(homeCount(s)<Math.min(limit,roomCapacity(s)))birth();}
 function combine(a,b){assert(mergeDust(s,a.uid,b.uid,now).ok);merges++;}
 fill();
 for(let t=1;t<=540;t++){
  now=start+t*step;
  if(s.fairyOwned)assert(collectAllGold(s,now).ok);
  else for(const d of s.dusts)collectGold(s,d.uid,now);
  dropDailySparkles(s,now);
  for(const d of [...s.dailySparkles.drops])assert(collectDailySparkle(s,d.uid,now).ok);
  const extraDay=extra&&t%3===0;
  // At true capacity, an extra observation goes directly into storage.
  // With a spare slot the trial uses that visit's single merge opportunity.
  if(extraDay&&limit!==Infinity&&homeCount(s)===limit&&roomCapacity(s)>limit&&hasStorageSpace(s)){
   const d=birth(),partner=mergeCandidates(s,d.uid)[0];added++;
   if(partner)combine(partner,d);
   else {assert(storeDust(s,d.uid,now).ok);manual++;}
  }else{
   const d=s.dusts.find(a=>mergeCandidates(s,a.uid).length);
   if(d)combine(d,mergeCandidates(s,d.uid)[0]);
  }
  if(!s.fairyOwned&&s.sparkles>=FAIRY_PRICE)assert(buyFairy(s).ok);
  for(const id of ['lamp','cushion','hourglass']){
   if(!s.ownedFurniture.includes(id))claimFurnitureQuest(s,id,now);
   while(canUpgrade(s,s.furnitureLevels[id])&&s.gold>=upgradeCost(s,id))assert(upgradeFurniture(s,id,now).ok);
  }
  const next=ROOMS[s.roomLevel];
  if(next&&s.gold>=next.goldCost){
   assert(upgradeRoom(s,'gold',next.level,now).ok);
   reached[s.roomLevel]=t;
   s=restore(JSON.stringify(s),now);
  }
  fill();
  if(extraDay&&limit===Infinity){
   if(hasStorageSpace(s)){assert(birth().stored);added++;auto++;}
   else blocked++;
  }
  if(t%10===0)s=restore(JSON.stringify(s),now);
  assert.equal(homeCount(s),Math.min(limit,roomCapacity(s)));
  assert.equal(storedCount(s),manual+auto);
  assert.equal(s.dusts.length,1+observations-merges);
  assert(s.gold>=0&&s.sparkles>=0&&storedCount(s)<=storageCapacity(s));
  peak=Math.max(peak,storedCount(s)/storageCapacity(s));
  for(const d of s.dusts)for(let i=0;i<unlockedStories(d);i++)episodes.add(d.id+'-'+i);
  if(episodes.size!==prev){lastNew=t;prev=episodes.size;}
  if([90,270,540].includes(t)){
   const active=s.dusts.filter(d=>!d.stored);
   const galaxy=galaxyStoryProgress(s).unlocked;
   const personal=validSky(s,{shape:0,name:'',ids:s.collectionBook.discovered.slice(0,5)});
   assert.equal(galaxy,s.roomLevel);
   assert.equal(personal,Boolean(reached[90]));
   const rows=[limit===Infinity?'full':limit,extra?'extra':'base',seed,t/3,s.roomLevel,roomCapacity(s),active.length,
    s.collectionBook.discovered.length,merges,observations,episodes.size,galaxy,active.filter(d=>level(d.xp)===6).length,
    (active.reduce((v,d)=>v+level(d.xp),0)/active.length).toFixed(3),added,manual,auto,blocked,storedCount(s),
    storageCapacity(s),(peak*100).toFixed(2),Math.ceil(lastNew/3),...[30,50,90,100].map(n=>reached[n]?Math.ceil(reached[n]/3):''),storedFirstChapters(s,episodes,now)];
   console.log(rows.join(','));
  }
 }
}
console.log('limit,mode,seed,day,level,slots,active,kinds,merges,observations,star,galaxy,lv6,meanLv,extraDraws,manual,auto,blocked,stored,storageCap,peakPct,lastStarDay,day30,day50,day90,day100,storedFirstOptions');
for(const extra of [false,true])for(const limit of [12,24,50,Infinity])for(let seed=1;seed<=10;seed++)play(limit,extra,seed);
