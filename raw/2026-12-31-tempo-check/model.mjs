import fs from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const load=file=>import(pathToFileURL(process.argv[2]+'/web/'+file+'.mjs'));
const {DUSTS,RARITIES}=await load('dust-data'),{CHARACTERS}=await load('dust-character');
const {createState,mix,finishMix,restore,mergeDust,level,mixPool,mixNeeds,readStory,mergeCandidates}=await load('dust-engine');
const {convertSky}=await load('one-sky'),{goldAmount,baseGoldInterval,goldInterval,FAIRY_PRICE}=await load('economy'),{goldClock,rescaleGoldClock}=await load('gold-clock'),{ROOMS}=await load('rooms');
const {sampleRoomExpression}=await load('room-expression'),{idleGiftFace}=await load('gift-face-tween'),{nextGoal}=await load('progression');
const rows=fs.readFileSync('../../wiki/star-tempo-proposal.md','utf8').split('## 50종 설정표')[1].split('## 탄생 규칙')[0].split('\n').filter(x=>/^\| \d+ \|/.test(x)).map(x=>x.split('|').map(c=>c.trim()));
assert.equal(rows.length,50);
const seconds=x=>parseFloat(x)*(x.includes('시간')?3600:x.includes('분')?60:1);
const sum=a=>a.reduce((s,v)=>s+v,0);
const csv=(file,a)=>fs.writeFileSync(file,[Object.keys(a[0]),...a.map(r=>Object.values(r))].map(row=>row.map(x=>typeof x==='number'?+x.toFixed(5):JSON.stringify(x)).join(',')).join('\n')+'\n');
const table=rows.map((r,i)=>{
 const d=DUSTS[i],c=CHARACTERS[d.id],s=convertSky(createState(0)),old=baseGoldInterval(d)/1000,g=goldAmount(s,{id:d.id,xp:0});
 const [first,repeat]=r[4].split('/').map(seconds),period=seconds(r[5]),amount=+r[6];
 assert.equal(r[2],d.name+' · `'+d.id+'`');assert.equal(r[3],RARITIES.find(x=>x.id===d.rarity).name);
 assert.equal(r[7],old+'초/'+g);assert.equal(amount,Math.round(g*period/old));
 assert(first<=10800&&repeat<=3600&&period<=10800&&first>=60&&repeat>=30&&period>=60);
 assert(c.face&&c.motion&&r[9]&&r[10]);
 for(let rank=3;rank<=6;rank++)for(const t of [0,.25,.5,.75,1]){
  const a=sampleRoomExpression(idleGiftFace(d,rank),'happy',t,d.id,rank);
  assert(!JSON.stringify(a).includes('null'));
 }
 const t0=1700000000000, game=convertSky(createState(t0));
 game.dusts[0].id=d.id;
 for(let j=1;j<=5;j++){
  const t=t0+j*15000000;
  assert(mix(game,{},t,()=>(i+.5)/50).ok);
  const end=t+1000*repeat;
  game.pending.end=end;
  const re=restore(JSON.stringify(game),t+1);
  assert.equal(re.pending.end,end);assert.equal(re.pending.id,d.id);
  assert(!mix(re,{},t+2).ok);assert(!finishMix(re,end-1));assert(finishMix(re,end));assert(!finishMix(re,end));
  assert(mergeDust(re,1,j+1,end).ok);assert.equal(level(re.dusts[0].xp),j+1);
  readStory(re,1,j-1);Object.assign(game,re);
 }
 assert.equal(game.dusts[0].readStories.length,5);
 const full=mixNeeds(s,d),pool=mixPool(s,{group:d.group,essence:d.essence});
 const off=(p,v,h)=>Math.floor(Math.min(Math.floor(h*3600/p),Math.max(1,Math.floor(1800/p)))*v);
 const born=first+5*repeat;
 return {id:d.id,name:d.name,rarity:d.rarity,first,repeat,L2:first+repeat,L6:born,full6:full.map(x=>x.need*6).join('/'),groupEssencePool:pool.length,old,g,period,amount,exact:g*period/old,deltaPct:(amount*old/g/period-1)*100,oldCap:off(old,g,24),A:off(period,amount,24),B:Math.floor(10800/period)*amount,face:c.face,motion:c.motion,spark:r[9],gold:r[10]};
});
csv('stars.csv',table);
for(const key of ['first','repeat','L2','L6','oldCap','A','B']){const a=table.map(d=>d[key]).sort((a,b)=>a-b);console.log(key,a[0],(a[24]+a[25])/2,a[49],sum(a))}
console.log('long',table.filter(d=>d.period>1800).length,'over12',table.filter(d=>d.amount>12).length,'>=240',table.filter(d=>d.amount>=240).length,'>=660',table.filter(d=>d.amount>=660).length);
console.log('hour',sum(table.map(d=>3600*d.g/d.old)),sum(table.map(d=>3600*d.amount/d.period)));
// Reuse the game's clock, 30-minute checkpoint, income, room prices and recipes.
// For a 3-hour bank scale time by 1/6 and keep intervals in floating-point ms.
const {materialPrice}=await load('economy'),{depart}=await load('star-trips');
const modes=['old','A','Acarry','B','Bcarry','D','E','Ecarry'];
function proposed(d,mode){
 const limit=mode==='D'?1800:mode.startsWith('E')?2700:Infinity;
 const raw=d.g*Math.min(limit,d.period)/d.old;
 return mode.endsWith('carry')?raw:Math.round(raw);
}
const cap=(p,seconds,limit)=>Math.min(Math.floor(seconds/p),Math.max(1,Math.floor(limit/p)));
const windows=[];
for(const seconds of [600,1800,3600,10800,86400,604800])for(const mode of modes){
 const totals=table.map(d=>Math.floor(cap(mode==='old'?d.old:d.period,seconds,mode.startsWith('B')?10800:1800)*(mode==='old'?d.g:proposed(d,mode))));
 windows.push({seconds,mode,received:sum(totals),zero:totals.filter(x=>!x).length,min:Math.min(...totals),max:Math.max(...totals)});
}
csv('windows.csv',windows);
const ordered=table.slice().sort((a,b)=>a.period-b.period);
const snapshots=[];
const sizes=[3,6,12,30,50],patterns=[1,3,5,'weekend'];
const cache=new Map();
function rates(d,lv,boost,mode){
 const k=[d.id,lv,boost,mode].join(':');
 if(!cache.has(k)){
  const s={roomLevel:lv,decorations:boost?['lamp','cushion','hourglass']:[],ownedFurniture:['lamp','cushion','hourglass'],furnitureLevels:{lamp:1,cushion:1,hourglass:1}};
  const base=goldAmount(s,{id:d.id,xp:0}),interval=goldInterval(s,d);
  const p=mode==='old'?interval:Math.round(interval*d.period/d.old);
  const units=mode==='old'?base:(proposed(d,mode))*base/d.g;
  cache.set(k,[p,Math.round(units*100)]);
 }
 return cache.get(k);
}
function simulate(n,pattern,group,mode,boost,moa){
 const lv0=Math.ceil(n/2);
 let lv=lv0,wallet=60,gross=0,bonus=0,spent=0,first=0,firstWeek=0;
 const goals={[lv0]:0},list=Array.from({length:n},(_,i)=>group==='mixed'?table[Math.floor(i*50/n)]:group==='short'?ordered[i%4]:ordered[49-i%3]);
 const stars=list.map(d=>({d,left:0,carry:0}));
 const f=mode.startsWith('B')?6:1;
 for(let day=1;day<=180;day++){
  const sessions=pattern==='weekend'?([6,0].includes(day%7)?1:0):pattern;
  for(let j=0;j<sessions;j++){
   const now=Math.round((day-1+(j+1)/sessions)*86400000);
   let income=0;
   for(const [i,x] of stars.entries()){
    const [p,u]=rates(x.d,lv,boost,mode);
    const elapsed=now-(x.at||0)-(i===0?20000:0);
    const clock=goldClock({goldAt:(x.left||p)/f},p/f,elapsed/f);
    const units=clock.cycles*u+x.carry;
    income+=Math.floor(units/100);x.carry=units%100;
    x.left=clock.remaining*f;x.at=now;
   }
   const extra=moa&&j===0&&lv<100?Math.floor(income/4):0;
   wallet+=income+extra;gross+=income+extra;bonus+=extra;
   while(lv<100&&wallet>=ROOMS[lv].goldCost){
    const cost=ROOMS[lv].goldCost;wallet-=cost;spent+=cost;lv++;goals[lv]=day;
    first||=day;
   }
  }
  if(day===7)firstWeek=gross;
  if([1,7,30,90,180].includes(day)){
   assert.equal(wallet+spent,gross+60);
   snapshots.push({n,pattern,group,mode,boost,moa,day,lv0,lv,gross,bonus,spent,wallet,first:first||'-',...Object.fromEntries([2,3,5,10,25,30,50,90,100].map(x=>['L'+x,x<lv0?'prior':goals[x]??'-']))});
  }
 }
}
for(const n of sizes)for(const p of patterns)for(const group of ['short','mixed','long'])for(const mode of modes)for(const boost of [false,true])for(const moa of [false,true])simulate(n,p,group,mode,boost,moa);
csv('economy.csv',snapshots);
// Separate sensitivity analysis for targeted recipes. One slot, no queued starts.
const growth=[];
for(const pattern of patterns)for(const d of table)for(const fast of [false,true]){
 let pending=0,met=0,story=0,mature=0;
 for(let day=1;day<=180;day++){
  const sessions=pattern==='weekend'?([6,0].includes(day%7)?1:0):pattern;
  for(let j=0;j<sessions&&met<6;j++){
   let t=86400*(day-1+j/sessions),end=t+600;
   while(met<6){
    if(!pending)pending=t+(fast?1.4:met?d.repeat:d.first);
    if(pending>end)break;
    t=Math.max(t,pending);pending=0;met++;
    if(met===2)story=day;
    if(met===6)mature=day;
    t+=3;if(t>=end)break;
   }
  }
  if([1,7,30,90,180].includes(day))growth.push({pattern,id:d.id,mode:fast?'old':'proposal',day,met,story,mature});
 }
}
csv('growth.csv',growth);
const costs=[];
for(const n of sizes)for(const pattern of patterns)for(const wishes of [0,.5,1])for(const moa of [true,false])for(const id of ['crumb','soot','star']){
 const d=DUSTS.find(d=>d.id===id),s=createState(0);
 let cash=6,hired=0,bought=0,used=0,stock=0;
 for(let day=1;day<=180;day++){
  if(pattern!=='weekend'||day%7===6||day%7===0){
   cash+=(day===1?0:n)+3*Math.floor(n*wishes);
   if(moa&&!hired&&cash>=FAIRY_PRICE){cash-=FAIRY_PRICE;hired=day}
   if(!moa||hired)while(stock<6){
    const needs=mixNeeds(s,d),price=sum(needs.map(x=>x.missing*materialPrice(x.key,x.id,s)));
    if(price>cash)break;
    cash-=price;used+=price;stock++;for(const x of needs)s.materials[x.key][x.id]=Math.max(0,x.have-x.need);
    if(stock===6)bought=day;
   }
  }
  if([30,90,180].includes(day))costs.push({n,pattern,wishes,moa,id,day,hired,stock,bought,used,cash});
 }
}
csv('budgets.csv',costs);
const {checkMix}=await load('dust-engine'),{hasStorageSpace,hasHomeSpace}=await load('rooms');
const checks=[];
for(const [i,d] of table.entries()){
 const now=1700000000000,s=convertSky(createState(now));
 assert(mix(s,{},now,()=>(i+.5)/50).ok);
 s.pending.end=now+d.first*1000;
 const r=restore(JSON.stringify(s),now+10800000);assert.equal(finishMix(r,now+10800000).dust.id,d.id);assert(!finishMix(r,now+10800000));
 const test=convertSky(createState(now)),a=test.dusts[0];
 a.goldBanked=1;a.pricedCycles=1;a.pricedUnits=100*d.amount;a.id=d.id;
 let rejected=false;try{restore(JSON.stringify(test),now)}catch(e){assert.match(e.message,/invalid earned production/);rejected=true}
 assert.equal(rejected,d.amount>12);
 let drift=0;
 for(const ratio of [.1,.25,.5,.9]){
  const x={goldBanked:2,goldAt:now+d.old*1000*ratio,pricedCycles:2,pricedUnits:201};
  rescaleGoldClock(x,d.old*1000,d.period*1000,now,false);
  rescaleGoldClock(x,d.period*1000,d.old*1000,now,false);
  assert.equal(x.pricedUnits,201);assert.equal(x.goldBanked,2);
  drift=Math.max(drift,Math.abs(x.goldAt-now-d.old*1000*ratio));
 }
 const t=convertSky(createState(now));assert(mix(t,{},now,()=>(i+.5)/50).ok);t.pending.end=now+5000;
 const entry=finishMix(t,now+5000);assert.equal(entry.dust.id,d.id);
 const goal=nextGoal(t,now+5000);
 checks.push({id:d.id,rejected,drift,goal:goal.action,uid:goal.uid,initialSeconds:i?15:5});
}
csv('checks.csv',checks);
const full=convertSky(createState(1700000000000));
assert(mix(full,{},1700000000000).ok);
while(hasHomeSpace(full)||hasStorageSpace(full))full.dusts.push({...full.dusts[0],uid:full.nextUid++,stored:!hasHomeSpace(full)});
const count=full.dusts.length;
const result=finishMix(full,1700000001400);
console.log('synthetic full-at-completion',count,full.dusts.length,!!result);
// New game exceptions are only substituted in these copies of memory.
const {storeDust}=await load('dust-engine'),{firstJourney,journeyCard}=await load('nari-journey');
const onboarding=[];
for(const [i,d] of table.entries()){
 const now=1700000000000,s=convertSky(createState(now));
 assert(mix(s,{},now,()=>(i+.5)/50).ok);s.pending.end=now+5000;
 const pendingLabel=(s,t)=>{const g=nextGoal(s,t);return journeyCard(s,firstJourney(s,g,t),g,k=>k,String).includes('disabled')};
 assert(pendingLabel(s,now));assert(!finishMix(s,now+4999));finishMix(s,now+5000);
 const goal=nextGoal(s,now+5000);
 if(i&&goal.uid!==1){onboarding.push({id:d.id,result:'blocked'});continue}
 if(i){
  assert(storeDust(s,2,now+5000).ok);
  assert(mix(s,DUSTS[0],now+5000).ok);s.pending.end=now+15000;
  const copy=restore(JSON.stringify(s),now+8000);assert.deepEqual(copy.materials,s.materials);assert(pendingLabel(copy,now+8000));
  assert(!finishMix(copy,now+14999));assert(finishMix(copy,now+15000));Object.assign(s,copy);
 }
 assert.equal(nextGoal(s,now+15000).action,'merge');
 assert(mergeDust(s,1,i?3:2,now+15000).ok);
 assert.equal(s.dusts[0].xp,2);assert.equal(s.sparkles,6);
 onboarding.push({id:d.id,result:'ok'});
}
console.log('onboarding',onboarding.filter(x=>x.result==='ok').length);
const byLevel=[];
for(const d of table)for(let rank=1;rank<=6;rank++)for(const lv of [1,10,25,100])for(const boosted of [false,true]){
 const s={roomLevel:lv,decorations:boosted?['lamp','cushion','hourglass']:[],ownedFurniture:['lamp','cushion','hourglass'],furnitureLevels:{lamp:1,cushion:1,hourglass:1}};
 const star={id:d.id,xp:2*(rank-1)},v=goldAmount(s,star),p=goldInterval(s,star)/1000,period=Math.round(1000*p*d.period/d.old)/1000;
 const fixed=Math.round(100*d.amount*v/d.g)/100,carry=Math.round(100*v*d.period/d.old)/100;
 byLevel.push({id:d.id,rank,lv,boosted,p,v,period,fixed,carry,fixedDelta:100*(fixed*p/period/v-1),carryDelta:100*(carry*p/period/v-1)});
}
csv('levels.csv',byLevel);
console.log('max absolute hourly %',...['fixedDelta','carryDelta'].map(k=>Math.max(...byLevel.map(r=>Math.abs(r[k])))));
