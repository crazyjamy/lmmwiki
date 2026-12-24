// Run with node stellar-3-3/check.mjs. In-memory fixtures only.
import assert from 'node:assert/strict'
import {createState,unlockedStories,mergeCandidates} from '../dustgame/web/dust-engine.mjs'
import {goldProduction,goldInterval} from '../dustgame/web/economy.mjs'
import {ROOMS} from '../dustgame/web/rooms.mjs'
import {DUSTS} from '../dustgame/web/dust-data.mjs'
import {dropDailySparkles} from '../dustgame/web/daily-sparkles.mjs'
const start=1700000000000
function setup(n,mixed=false){
 const s=createState(start);s.roomLevel=25
 assert(ROOMS[24].capacity>=n)
 const base=s.dusts[0]
 s.dusts=Array.from({length:n},(_,i)=>{
  const d={...base,id:mixed?DUSTS[i].id:'crumb',uid:i+1,xp:0,readStories:[],sparkleDropDay:0}
  d.goldRemaining=goldInterval(s,d);d.goldAt=start+d.goldRemaining
  return d
 })
 s.nextUid=n+1
 return s
}
import {collectGold,collectAllGold,upgradeRoom,lockProduction} from '../dustgame/web/economy.mjs'
import {collectDailySparkle} from '../dustgame/web/daily-sparkles.mjs'
import {restore,mergeDust,readStory} from '../dustgame/web/dust-engine.mjs'
import {syncReceiver} from '../dustgame/web/receiver.mjs'
import {depart,collectTrip} from '../dustgame/web/star-trips.mjs'
import {zoneCount} from '../dustgame/web/galaxy-zones.mjs'
const day=86400000
function claim(s,now){
 if(s.fairyOwned)return collectAllGold(s,now).amount
 return s.dusts.reduce((v,d)=>v+(collectGold(s,d.uid,now).amount||0),0)
}
function run(n,visits,mode,moa){
 const s=setup(n,true);s.gold=s.sparkles=0;s.fairyOwned=moa
 let credit=0,last=0,earned=0,used=0,first=0
 for(let i=1;i<=90;i++){
  if(i!==90&&((visits==='weekend'&&![6,0].includes(i%7))||(visits==='weekly'&&i%7)||(visits==='monthly'&&i%30)))continue
  const elapsed=i-last;last=i
  for(let j=0;j<(visits==='triple'?3:1);j++){
   const now=start+i*day+j*300000
   earned+=claim(s,now)
   for(const d of dropDailySparkles(s,now))assert(collectDailySparkle(s,d.uid,now).ok)
   if(!j)credit+=mode==='fixed'?2400*elapsed:mode==='week'?elapsed:mode==='fortnight'?elapsed:0
   while(s.roomLevel<100){
    const price=ROOMS[s.roomLevel].goldCost,period=mode==='week'?7:mode==='fortnight'?14:0
    const discount=mode==='floor'?(s.roomLevel<25+Math.floor(i/7)?price:0):period?Math.floor(price*Math.min(credit,period)/period):Math.min(price,credit)
    if(price-discount>s.gold)break
    if(mode!=='floor')credit-=period?Math.min(credit,period):discount
    used+=discount;s.gold+=discount
    assert(upgradeRoom(s,'gold',s.roomLevel+1,now).ok)
    if(!first)first=i
   }
  }
 }
 return [n,visits,mode,+moa,s.roomLevel,first,earned,used,s.gold,s.sparkles]
}
// Repeated event IDs cannot advance an individual twice.
function experience(d,key){
 const seen=d.experiences??=[]
 if(seen.includes(key)||d.xp>=10)return
 seen.push(key);d.xp=Math.min(10,d.xp+2)
}
for(const spec of DUSTS){
 const s=setup(1),d=s.dusts[0];d.id=spec.id
 assert.equal(mergeCandidates(s,1).length,0)
 for(let i=0;i<5;i++){
  experience(d,i);experience(d,i)
  assert.equal(unlockedStories(d),i+1);assert.equal(d.readStories.length,i)
  assert(readStory(s,1,i).ok)
 }
 assert.equal(d.xp,10);assert(!s.finalObservations?.[d.id])
}
// Compare pricing across the XP boundary and a new Korean date.
const born=createState(start),solo=born.dusts[0]
const one=start+300000,two=one+300000
const old=goldProduction(born,solo,one).amount
lockProduction(born,solo,one);experience(solo,'light')
assert.equal(goldProduction(born,solo,one).amount,old)
const grown=claim(born,two)
assert.equal(grown,old+goldProduction({...born}, {...solo,goldAt:one+goldInterval(born,solo)},two).amount)
const next=setup(3,true);next.fairyOwned=true
assert(collectAllGold(next,one).bonus>0);assert(!collectAllGold(next,two).bonus)
assert(collectAllGold(next,two+day).bonus>0)
const pair=setup(2);pair.dusts[0].xp=3;experience(pair.dusts[0],'a')
assert.equal(pair.dusts[0].xp,5)
assert(mergeDust(pair,1,2,start).ok);assert.equal(pair.dusts[0].xp,6)
const u=setup(50,true)
u.roomLevel=100;u.fairyOwned=true;u.gold=12345;u.sparkles=456
u.dusts.forEach((d,i)=>{d.zone=i%11;d.pricedUnits=71})
assert.equal(zoneCount(u.roomLevel),11)
const now=start+300000
u.dusts.forEach(d=>lockProduction(u,d,now))
const v=restore(JSON.stringify(u),now)
assert.equal(v.gold,12345);assert.equal(v.sparkles,456)
assert.deepEqual(v.dusts.map(d=>[d.zone,d.pricedUnits,d.goldRemaining]),u.dusts.map(d=>[d.zone,d.pricedUnits,d.goldRemaining]))
const all=collectAllGold(v,now);assert(!all.bonus);assert.equal(claim(v,now),0)
assert(v.dusts.every(d=>d.pricedUnits===71))
const a=setup(6,true);a.fairyOwned=true
const full=collectAllGold(structuredClone(a),now)
assert.equal(full.bonus,41)
const part=collectGold(a,1,now)
const b=restore(JSON.stringify(a),now)
assert.equal(part.amount+claim(b,now),full.amount);assert.equal(claim(b,now),0)
const c=setup(1);c.ownedFurniture=['musicbox'];c.decorations=['musicbox']
syncReceiver(c,start);syncReceiver(c,start+120000)
const e=restore(JSON.stringify(c),start+120000)
assert.equal(syncReceiver(e,now,true),1);assert.equal(syncReceiver(e,now,true),0)
assert(depart(e,e.dusts[0],1,null,()=>0,now,0))
const late=e.starTrips.trip.end+day*7
assert(goldProduction(e,e.dusts[0],late).amount>0)
assert.equal(claim(e,late),0);assert.equal(syncReceiver(e,late,true),0)
assert(collectTrip(e,late,()=>0));const after=JSON.stringify(e)
assert(!collectTrip(e,late,()=>0));assert.equal(JSON.stringify(e),after)
assert.equal(claim(e,late),180);assert.equal(claim(e,late),0)
console.log('stars,visits,model,moa,level90,day26,gold,discount,balance,drops')
for(const n of [1,3,6,20,50])for(const visits of ['daily','triple','weekend','weekly','monthly'])for(const mode of ['base','fixed','week','fortnight','floor'])for(const moa of [false,true])console.log(run(n,visits,mode,moa).join(','))
