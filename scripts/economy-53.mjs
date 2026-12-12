// Run from the wiki with Node 22+: node scripts/economy-53.mjs /path/to/dustgame
// Reference revision d5269b4. Each JSON line is one simulated save.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const load=name=>import(pathToFileURL(resolve(process.argv[2],'web',name+'.mjs')));
const {createState,mix,finishMix,restore,getDust,level,pet,storeDust,mergeCandidates,mergeDust}=await load('dust-engine');
const {FAIRY_PRICE,ROOMS,collectGold,upgradeRoom,upgradeFurniture,buyFairy,collectAllGold}=await load('economy');
const {canUpgrade,upgradeCost}=await load('furniture');
const {claimFurnitureQuest}=await load('furniture-quests');
const {roomCapacity,homeCount}=await load('rooms');
const {depart,collectTrip}=await load('star-trips');
const {dropDailySparkles,collectDailySparkle}=await load('daily-sparkles');
const {changeLook}=await load('galaxy-looks');
const rng=n=>()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
const start=Date.UTC(2026,11,12,0);
const cases={
 cluster:{cluster:true},stars24:{limit:24},stars50:{limit:50},
 care:{fairy:true,care:5},merge:{fairy:true,merge:true}, mix12:{limit:12,merge:true,fairy:true},
 once:{rate:1},often:{rate:6}, full:{},half:{fraction:.5},small:{limit:12},slow:{add:1},bare:{bare:true},
 light:{look:'rose'},sky:{look:'lilac'},trip:{trip:true},instant:{same:true},
 fairy:{fairy:true},hybrid:{fairy:true,hybrid:true},daily:{rate:1,fairy:true,hybrid:true},
 frequent:{rate:6,fairy:true,hybrid:true},smallHybrid:{limit:12,fairy:true,hybrid:true}
};
export function run(name,seed,o=cases[name],observe=()=>{}){
 const rate=o.rate||3,draw=rng(seed),journey=rng(seed+1000);
 let s=createState(start),now=start,earned=0,spent=0,earnedS=0,spentS=0,clicks=0;
 const result={name,seed,rate,levels:{},thresholds:{},snap:{},alt:[]};
 function fill(){
  const goal=Math.min(o.limit||200,Math.max(2,roomCapacity(s)*(o.fraction||1)),homeCount(s)+(o.add||200));
  while(homeCount(s)<goal){
   assert(mix(s,{},now,draw).ok);now+=1400;assert(finishMix(s,now));
  }
 }
 function send(){const d=s.dusts[0];assert(depart(s,d,level(d.xp),getDust(d.id).essence,journey,now));}
 fill();if(o.trip)send();
 for(let turn=1;turn<=365*rate;turn++){
  // A cluster has the same number of collections but only ten minutes between first and last.
  now=start+(o.cluster?Math.floor(turn/3)*86400000+(turn%3)*300000:turn*(86400000/rate));
  const g=s.gold,b=s.sparkles;
  if(o.trip)assert(collectTrip(s,now,journey));
  if(s.fairyOwned){assert(collectAllGold(s,now).ok);clicks++;}
  else for(const d of s.dusts)if(collectGold(s,d.uid,now).ok)clicks++;
  if(o.instant){send();now=s.starTrips.trip.end;assert(collectTrip(s,now,journey));}
  dropDailySparkles(s,now);
  for(const d of [...s.dailySparkles.drops])assert(collectDailySparkle(s,d.uid,now).ok);
  for(let i=0;i<(o.care||0);i++){
   now+=1200;assert(pet(s,now,s.dusts[i%s.dusts.length].uid).ok);
  }
  // Extra observation uses one free space. Keep the resident count fixed.
  if(o.extra&&turn<=90*rate&&turn%rate===0&&homeCount(s)===o.limit&&roomCapacity(s)>o.limit){
   assert(mix(s,{},now,draw).ok);now+=1400;
   const newcomer=finishMix(s,now).dust;
   const partner=mergeCandidates(s,newcomer.uid)[0];
   if(partner)assert(mergeDust(s,partner.uid,newcomer.uid,now).ok);
   else assert(storeDust(s,newcomer.uid,now).ok);
   assert.equal(homeCount(s),o.limit);
  }else if(o.merge){
   const d=s.dusts.find(d=>mergeCandidates(s,d.uid).length);
   if(d){
    const donor=mergeCandidates(s,d.uid)[0];
    assert(mergeDust(s,d.uid,donor.uid,now).ok);
    result.merges=(result.merges||0)+1;
   }
  }
  earned+=s.gold-g;earnedS+=s.sparkles-b;
  const gold=s.gold,sparkles=s.sparkles;
  for(const cost of [60,80,120])if(s.sparkles>=cost&&!result.thresholds[cost])
   result.thresholds[cost]={turn,clicks,lv:s.roomLevel};
  if(o.fairy&&!s.fairyOwned&&s.sparkles>=FAIRY_PRICE){assert(buyFairy(s).ok);result.fairy=turn;result.beforeFairy=clicks;}
  const items=o.bare?[]:['lamp','cushion','hourglass'];
  if(o.hybrid)items.push('musicbox');
  for(const id of items){
   if(!s.ownedFurniture.includes(id))claimFurnitureQuest(s,id,now);
   if(s.ownedFurniture.includes(id))assert(s.decorations.includes(id));
   while(canUpgrade(s,s.furnitureLevels[id])&&s.gold>=upgradeCost(s,id))assert(upgradeFurniture(s,id,now).ok);
  }
  if(o.look&&s.roomLevel>=10&&!result.bought&&changeLook(s,o.look==='rose'?'light':'sky',o.look,true))result.bought=turn;
  const next=ROOMS[s.roomLevel];
  const pay=s.gold>=next.goldCost?'gold':o.hybrid&&s.sparkles>=next.cost?'sparkles':null;
  if(s.roomLevel===10&&!result.first10)result.first10={g:s.gold,turn,clicks};
  if(pay){
   if(pay==='sparkles')result.alt.push(next.level);
   assert(upgradeRoom(s,pay,next.level,now).ok);
   result.levels[s.roomLevel]=turn;
   s=restore(JSON.stringify(s),now);
  }
  spent+=gold-s.gold;spentS+=sparkles-s.sparkles;
  assert.equal(s.gold,60+earned-spent);assert.equal(s.sparkles,6+earnedS-spentS);
  assert(s.gold>=0&&s.sparkles>=0);
  if(s.roomLevel<100)fill();
  if(o.merge&&turn%10===0)s=restore(JSON.stringify(s),now);
  if([7,30,90,180,365].includes(turn/rate)||s.roomLevel===100){
   result.snap[turn]={lv:s.roomLevel,n:homeCount(s),g:s.gold,b:s.sparkles,clicks,earned,spent,earnedS,spentS};
  }
  observe(s,turn);
  if(s.roomLevel===100)break;
  if(o.trip)send();
 }
 return result;
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)for(const key of Object.keys(cases))for(let seed=1;seed<=5;seed++){
 const result=run(key,seed);
 console.log(JSON.stringify(result));
}
