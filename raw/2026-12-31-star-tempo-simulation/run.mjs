import fs from 'node:fs';
const mode=process.argv[2], root='./'+mode+'/';
const E=await import(root+'dust-engine.mjs?v=public-growth35-20261215');
const C=await import(root+'economy.mjs?v=public-growth35-20261215');
const {DUSTS}=await import(root+'dust-data.mjs?v=public-growth35-20261215');
const R=await import(root+'rooms.mjs?v=public-growth35-20261215');
const {convertSky}=await import(root+'one-sky.mjs?v=public-growth35-20261215');
const {dropDailySparkles,collectDailySparkle}=await import(root+'daily-sparkles.mjs?v=public-growth35-20261215');
const F=await import(root+'furniture-quests.mjs?v=public-growth35-20261215');
const T=await import(root+'star-trips.mjs?v=public-growth35-20261215');
const {goldClock}=await import(root+'gold-clock.mjs?v=public-growth35-20261215');
const rows=JSON.parse(fs.readFileSync(new URL('./rows.json',import.meta.url))), map=Object.fromEntries(rows.map(r=>[r.id,r]));
const baseTime=Date.parse('2027-01-04T00:00:00+09:00'),day=86400000,hour=3600000;
const schedules={'1':[20],'3':[8,14,20],'5':[7,10,13,16,20],weekend:[8,14,20]};
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const med=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
const fix=(row,sch,days,two=false)=>{
 let d={goldAt:baseTime+(mode==='base'?row.oldCycle:row.cycle),goldBanked:0,goldRemaining:mode==='base'?row.oldCycle:row.cycle};let interval=d.goldRemaining,amt=mode==='base'?row.oldAmt:mode==='D'?Math.min(row.amount,Math.round(row.oldAmt*1800000/row.oldCycle)):mode==='E'?Math.min(row.amount,Math.round(row.oldAmt*2700000/row.oldCycle)):row.amount;let gold=0,claims=0;
 for(let k=0;k<days;k++){if(sch==='weekend'&&k%7<5)continue;for(let h of schedules[sch])for(let t of (two?[0,600000]:[0])){let now=baseTime+k*day+h*hour+t,c=goldClock(d,interval,now);if(c.cycles){gold+=c.cycles*amt;claims++;d.goldAt=now+c.remaining;d.goldRemaining=c.remaining;}}}return {gold,claims};
};
const fixed=rows.flatMap(r=>Object.keys(schedules).flatMap(s=>[30,90,180].map(n=>({id:r.id,s,n,...fix(r,s,n),two:fix(r,s,n,true).gold}))));
function play(target,sch,seed,withMoa=true){
 let random=rng(seed),s=convertSky(E.createState(baseTime)),obs=0,starts=0,wait=0,blocked=0,firstGrowth=null,firstBirth=null,firstMoa=null,firstExpand=null,firstRare=null,daysNoBirth=0,spent=0,upspent=0,earned=0,travelGold=0,mergeGold=0,picks=0,snap=[],intro=false,stored=0,peak=0,dayObs=0,firstPairStarted=false,slotBlocked=0,recipeBuy=0,recipeFail=0,tripCount=0,spawnNoRoom=0;
 const active=()=>s.dusts.filter(x=>!x.stored);
 function collect(t){let before=s.gold;if(s.fairyOwned){if(C.collectAllGold(s,t).ok)picks++}else for(let d of active())if(C.collectGold(s,d.uid,t).ok)picks++;earned+=s.gold-before}
 function expand(t){while(s.roomLevel<100){let cost=R.ROOMS[s.roomLevel].goldCost;if(!C.upgradeRoom(s,'gold',s.roomLevel+1,t).ok)break;spent+=cost;if(firstExpand===null)firstExpand=(t-baseTime)/day}}
 function quests(t){for(let id of ['lamp','cushion','hourglass','plant','rug'])if(F.furnitureQuest(s,id)?.ready)F.claimFurnitureQuest(s,id,t);}
 function upgrades(t){for(let id of ['lamp','cushion','hourglass'])if(s.decorations.includes(id)){let r=C.upgradeFurniture(s,id,t);if(r.ok){upspent+=r.price;break}}}
 function merge(t){for(let a of [...active()]){let cand;while(s.dusts.includes(a)&&(cand=E.mergeCandidates(s,a.uid)[0])){let before=s.gold,r=E.mergeDust(s,a.uid,cand.uid,t);if(!r.ok)break;earned+=s.gold-before;mergeGold+=s.gold-before;if(firstGrowth===null)firstGrowth=(t-baseTime)/day;for(let j=0;j<E.unlockedStories(a);j++)E.readStory(s,a.uid,j);}}}
 function birthday(t){if(!s.pending||s.pending.end>t)return false;let id=s.pending.id;let r=E.finishMix(s,t);if(!r)return false;obs++;dayObs++;if(firstBirth===null)firstBirth=(t-baseTime)/day;if(map[id].rarity==='희귀'&&firstRare===null)firstRare=(t-baseTime)/day;
   merge(t);if(active().length>target){let d=s.dusts.find(x=>x.uid===r.dust.uid&&!x.stored);if(d){if(E.storeDust(s,d.uid,t).ok)stored++;else spawnNoRoom++}}if(active().length>target)throw Error('target-overflow '+target);return true}
 function selectRecipe(t,force=false){let d=force?DUSTS.find(x=>x.id==='crumb'):DUSTS.find(x=>x.id===active().find(a=>a.xp<10)?.id);if(!d)return {};
 let v={group:d.group,rarity:d.rarity,essence:d.essence},needs=E.mixNeeds(s,v),cost=needs.reduce((z,n)=>z+n.missing*C.materialPrice(n.key,n.id,s),0);
 if(s.sparkles-cost<(s.fairyOwned||force?0:80)){recipeFail++;return {}}
 for(let n of needs)if(n.missing){let r=C.buyMaterial(s,n.key,n.id,n.missing);if(r.ok)recipeBuy+=r.price}
 return v}
 function start(t,k){if(s.pending){blocked++;return false};if(active().length>=target&&s.dusts.filter(x=>x.stored).length>=R.storageCapacity(s)){slotBlocked++;return false};let v={};if(!firstPairStarted&&s.dusts.some(x=>x.id==='crumb'&&x.xp===0)&&starts>=1){v=selectRecipe(t,true);if(v.group)firstPairStarted=true}else if(k%2===1&&starts%2===0){v=selectRecipe(t)}
 let known=new Set(s.collectionBook.discovered),r=E.mix(s,v,t,random);if(!r.ok){slotBlocked++;return false};let q=map[s.pending.id];starts++;let ms=1400;if(mode!=='base'){ms=starts===1?5000:(!intro&&v.group&&q.id==='crumb'&&s.dusts.some(x=>x.id==='crumb'&&x.xp===0)?10000:known.has(q.id)?q.repeat:q.first);if(ms===10000)intro=true;s.pending.end=t+ms}wait+=ms;return true}
 for(let k=0;k<180;k++){
  dayObs=0;if(sch==='weekend'&&k%7<5){daysNoBirth++;if([29,89,179].includes(k))record(k);continue}
  for(let h of schedules[sch]){let t=baseTime+k*day+h*hour,end=t+600000;
   birthday(t);collect(t);expand(t);quests(t);
   dropDailySparkles(s,t);for(let q of [...s.dailySparkles.drops])collectDailySparkle(s,q.uid,t);
   for(let j=0;j<3;j++){let a=active()[j%Math.max(active().length,1)];if(a)E.pet(s,t+j*1200,a.uid)}
   if(withMoa&&!s.fairyOwned&&C.buyFairy(s).ok)firstMoa=(t-baseTime)/day;
   let at=t+5000;
   for(let j=0;j<2;j++){if(!start(at,k))break;if(s.pending.end>end)break;at=s.pending.end;birthday(at);at+=1000}
   // Each session one short designated expedition. Claim within session.
   let a=active()[0];if(a&&T.depart(s,a,1,'moon',random,t+560000,0)){let before=s.gold;if(T.collectTrip(s,t+590000,random)){travelGold+=s.gold-before;tripCount++}}
   birthday(end);collect(end);expand(end);quests(end);upgrades(end);peak=Math.max(peak,active().length);
  }
  if(!dayObs)daysNoBirth++;
  if([29,89,179].includes(k))record(k)
 }
 function record(k){snap.push({day:k+1,lv:s.roomLevel,wallet:s.gold,earned,travelGold,spent,upspent,sparkles:s.sparkles,obs,starts,discovered:s.collectionBook.discovered.length,rare:s.collectionBook.discovered.filter(x=>map[x].rarity==='희귀').length,lv6:s.dusts.filter(x=>x.xp===10).length,active:active().length,stored:s.dusts.filter(x=>x.stored).length,peak,firstBirth,firstGrowth,firstMoa,firstExpand,firstRare,daysNoBirth,blocked,slotBlocked,waitHours:wait/hour,picks,recipeBuy,recipeFail,tripCount,spawnNoRoom,pending:!!s.pending,delta:s.gold-(60+earned+travelGold-spent-upspent)})}
 return snap
}
const dyn=[];for(let n of [3,6,12,30,50])for(let s of Object.keys(schedules))for(let seed of [23,71,139]){try{for(let x of play(n,s,seed))dyn.push({n,s,seed,...x})}catch(e){console.error(mode,n,s,seed,e.stack);process.exit(1)}}
for(let s of ['1','3','5','weekend'])for(let seed of [23,71,139])for(let x of play(12,s,seed,false))dyn.push({n:12,s,seed,noMoa:true,...x});
fs.writeFileSync(new URL('./'+mode+'.json',import.meta.url),JSON.stringify({fixed,dyn}));
console.log(mode,'fixed',fixed.length,'dynamic',dyn.length,'account mismatches',dyn.filter(x=>x.delta!==0).length)
