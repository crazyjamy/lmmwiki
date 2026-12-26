// Node 24: node scripts/story-gap-1226.mjs ../dustgame [cap] > out.csv
// Same model as growth-9.mjs, run on public 91 (de151e4). Adds story gaps, two slower
// observation habits and what Nari suggests. Cap: 12, 24, 50 or full. Omit for all.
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
// Weekly use of the stored pair Nari offers, from day 31.
// Use the first eligible pair in storage order. Never overwrite a collection target.
const {collectionGrowthGoal}=await load('progression');
const {completedSpecies}=await load('star-lifecycle');
const {growthGoals}=await load('nari-growth');
const {nextGoal}=await load('progression');
const {getDust}=await load('dust-engine');
const {materialNeeds}=await load('collection-book');
function play(limit,mode,seed){
 const every={stop:0,weekly:7,again:7,daily:1,pair:1}[mode],extra=every>0,policy=mode==='pair'?'weekly':'';
 const starDays=[0],anyDays=[0],said={};let checks=0;
 // What Nari lists. Tutorial flags are filled on a copy only, so the run is unchanged.
 function suggestions(){
  const c=structuredClone(s);c.adventureCount=1;
  if(!c.ownedFurniture.length)return;
  for(const d of c.dusts)d.readStories=Array.from({length:unlockedStories(d)},(_,i)=>i);
  c.roomGrowth.read=[];c.roomGrowth.claimed=[];
  for(let n=10;n<=c.roomLevel;n+=10){c.roomGrowth.read.push(n);c.roomGrowth.claimed.push(n);}
  checks++;
  for(const a of new Set(growthGoals(c,nextGoal(c,now),t=>t,x=>x,now).map(g=>g.action)))said[a]=(said[a]||0)+1;
 }
 // Same kind as a star already here, by recipe. Materials are granted, not earned.
 function again(){
  const d=s.dusts.filter(d=>!d.stored&&d.xp<10&&!episodes.has(d.id+'-'+unlockedStories(d))).sort((a,b)=>a.xp-b.xp||a.uid-b.uid)[0];
  if(!d)return false;
  for(const n of materialNeeds(s,d.id))s.materials[n.key][n.id]+=n.need;
  const {group,rarity,essence}=getDust(d.id);
  assert(mix(s,{group,rarity,essence},now,draw).ok);now+=60000;observations++;
  const b=finishMix(s,now).dust;assert.equal(b.id,d.id);combine(d,b);return true;
 }
 let used=0,before50=0,firstDay=0;
 function tryStored(t){
  if(!policy||policy==='none'||t<=90||t%3!==1)return;
  const day=Math.ceil(t/3);
  if(policy!=='daily'&&(day-31)%7!==0)return;
  if(s.collectionBook.target||roomCapacity(s)-homeCount(s)<2)return;
  if(policy==='gated'&&!collectionGrowthGoal(s))return;
  const seen=new Map();
  for(const d of s.dusts){
   if(!d.stored||d.xp>=2||completedSpecies(s,d.id)||episodes.has(d.id+'-0'))continue;
   const a=seen.get(d.id);
   if(!a){seen.set(d.id,d);continue;}
   const home=homeCount(s),stored=storedCount(s);
   if(s.collectionBook.discovered.length<50)before50++;
   assert(takeOutDust(s,a.uid,now).ok&&takeOutDust(s,d.uid,now).ok);
   combine(a,d);
   assert.equal(unlockedStories(a),1);
   assert(storeDust(s,a.uid,now).ok);
   assert.equal(homeCount(s),home);
   assert.equal(storedCount(s),stored-1);
   assert.equal(s.dusts.filter(x=>x.uid===a.uid&&x.stored).length,1);
   assert(!s.dusts.some(x=>x.uid===d.uid));
   used++;firstDay||=day;
   return;
  }
 }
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
  const extraDay=extra&&t%(3*every)===0;
  // At true capacity, an extra observation goes directly into storage.
  // With a spare slot the trial uses that visit's single merge opportunity.
  if(extraDay&&limit!==Infinity&&homeCount(s)===limit&&roomCapacity(s)>limit&&hasStorageSpace(s)){
   if(mode==='again'){again();}else{
   const d=birth(),partner=mergeCandidates(s,d.uid)[0];added++;
   if(partner)combine(partner,d);
   else {assert(storeDust(s,d.uid,now).ok);manual++;}
   }
  }else{
   const d=s.dusts.find(a=>mergeCandidates(s,a.uid).length);
   if(d)combine(d,mergeCandidates(s,d.uid)[0]);
   else tryStored(t);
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
  assert.equal(storedCount(s),manual+auto-used);
  assert.equal(s.dusts.length,1+observations-merges);
  assert(s.gold>=0&&s.sparkles>=0&&storedCount(s)<=storageCapacity(s));
  peak=Math.max(peak,storedCount(s)/storageCapacity(s));
  for(const d of s.dusts)for(let i=0;i<unlockedStories(d);i++)episodes.add(d.id+'-'+i);
  const grew=episodes.size!==prev;
  if(grew){lastNew=t;prev=episodes.size;starDays.push(t/3);}
  if(grew||reached[s.roomLevel]===t)anyDays.push(t/3);
  if(t>90&&t%21===0)suggestions();
  if([90,270,540].includes(t)){
   const day=t/3,from={30:0,90:30,180:90}[day];
   // Longest wait inside the period, counting the open wait at its end.
   const gap=days=>{let last=from,max=0;for(const d of [...days.filter(d=>d>from),day]){max=Math.max(max,d-last);last=d;}return max.toFixed(1);};
   console.log([limit===Infinity?'full':limit,mode,seed,day,s.roomLevel,homeCount(s),s.collectionBook.discovered.length,episodes.size,
    gap(starDays),gap(anyDays),storedCount(s),used,observations,checks,s.sparkles,JSON.stringify(said).replaceAll(',',' ').replaceAll('"','')].join(','));
  }
 }
}
const pick=process.argv[3],caps=[12,24,50,Infinity].filter(c=>!pick||String(c===Infinity?'full':c)===pick),seeds=+process.argv[4]||10;
console.log('limit,mode,seed,day,level,active,kinds,star,starGap,anyGap,stored,used,observations,checks,sparkles,nari');
for(const limit of caps)for(const mode of limit===Infinity?['stop']:['stop','weekly','again','daily','pair'])for(let seed=1;seed<=seeds;seed++)play(limit,mode,seed);
