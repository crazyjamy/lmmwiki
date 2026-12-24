// Run with node stellar-3-1/check.mjs. In-memory fixtures only.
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
function total(s,sec){return s.dusts.reduce((sum,d)=>sum+goldProduction(s,d,start+sec*1000).amount,0)}
function run(n,mixed){
 const s=setup(n,mixed),trip=setup(n,mixed),stored=setup(n,mixed)
 stored.dusts.slice(3).forEach(d=>d.stored=true)
 trip.starTrips={trip:{uid:1,end:start+90000,duration:90}}
 const v=[30,120,300,604800].map(t=>total(s,t))
 const drops=dropDailySparkles(s,start).length
 assert.equal(drops,n);assert.equal(dropDailySparkles(s,start).length,0)
 assert.equal(unlockedStories(s.dusts[0]),0)
 assert.equal(mergeCandidates(s,1).length,mixed?0:n-1)
 assert.equal(total(stored,300),total(setup(Math.min(3,n),mixed),300))
 console.log([mixed?'catalog':'sola',n,...v,total(trip,300),total(stored,300),drops].join(','))
 return v
}
console.log('case,count,30s,120s,300s,7days,trip90_at300,activeMax3_at300,drops')
for(const mixed of [false,true]){
 const base=run(1,mixed)
 for(const n of [3,6,20,50]){
  const v=run(n,mixed)
  if(!mixed)assert.deepEqual(v,base.map(x=>x*n))
 }
}
import {growCompanion} from '../dustgame/web/star-lifecycle.mjs'
const s=setup(1),d=s.dusts[0]
assert.equal(growCompanion(s,d,3),false)
s.finalObservations={crumb:{kind:'observation'}}
assert.equal(growCompanion(s,d,3),true)
assert.equal(d.xp,1)
for(const n of [1,3,6,20,50]){
 assert.equal(total(setup(n),1800),total(setup(n),604800))
 assert.equal(total(setup(n,true),1800),total(setup(n,true),604800))
}
