import assert from 'node:assert/strict'
import {createTempoState,restore,level} from './web/dust-engine.mjs'
import {DUSTS} from './web/dust-data.mjs'
import {convertSky} from './web/one-sky.mjs'
import {startClock,goldProduction} from './web/economy.mjs'
import {depart,collectTrip} from './web/star-trips.mjs'
const start=Date.parse('2026-12-31T23:45:00+09:00'),roll=()=>0
console.log('room,minutes,delay,stars,medianLoss,maxLoss,worse,equal,better')
for(const room of [10,30,100])for(const minutes of [15,30,120,480])for(const delay of [0,30,120,480]){
 const scores=[]
 for(const def of DUSTS){
  const s=convertSky(createTempoState(start)),d=s.dusts[0]
  s.roomLevel=room;d.id=def.id;d.xp=8;startClock(s,d,start)
  const end=start+minutes*60000,now=end+delay*60000
  function trial(long){
   const a=structuredClone(s),star=a.dusts[0]
   assert(depart(a,star,level(star.xp),def.essence,roll,start,2))
   if(long)Object.assign(a.starTrips.trip,{duration:minutes*60,end})
   const saved=JSON.stringify(a)
   const early=restore(saved,a.starTrips.trip.end-1)
   assert(!collectTrip(early,a.starTrips.trip.end-1,roll))
   const b=restore(saved,now)
   assert.equal(b.starTrips.trip.end,a.starTrips.trip.end)
   const prod=goldProduction(b,b.dusts[0],now).amount
   assert(collectTrip(b,now,roll))
   const c=restore(JSON.stringify(b),now)
   assert(!collectTrip(c,now,roll))
   assert.equal(c.gold,70);assert.deepEqual(c.starTrips.stock,[0,0,1])
   return prod
  }
  scores.push(trial(false)-trial(true))
 }
 scores.sort((a,b)=>a-b)
 console.log([room,minutes,delay,scores.length,(scores[24]+scores[25])/2,scores.at(-1),scores.filter(x=>x>0).length,scores.filter(x=>!x).length,scores.filter(x=>x<0).length].join(','))
}
