import assert from 'node:assert/strict'
import {createState} from '../dustgame/web/dust-engine.mjs'
import {resumeLife} from '../dustgame/web/dust-life.mjs'
import {goldProduction,goldInterval} from '../dustgame/web/economy.mjs'
import {dropDailySparkles,sparkleDay} from '../dustgame/web/daily-sparkles.mjs'
import {startAdventure,claimAdventure} from '../dustgame/web/adventures.mjs'
const start=Date.parse('2026-12-24T12:00:00+09:00')
function build(n=3){
 const s=createState(start);s.roomLevel=25
 s.dusts=['crumb','soot','pink'].slice(0,n).map((id,i)=>{
  const d={...s.dusts[0],uid:i+1,id}
  d.goldRemaining=goldInterval(s,d);d.goldAt=start+d.goldRemaining
  return d
 })
 s.nextUid=n+1;return s
}
const base=build(),seen=new Set()
console.log('gapSeconds,gold,unclaimedDrops,welcome,windowClaimable')
for(const seconds of [30,59,60,300,1800,86400,604800]){
 const s=structuredClone(base),now=start+seconds*1000
 const before=s.gold,welcome=resumeLife(s,now)
 assert.equal(!!welcome,seconds>=60)
 if(welcome)seen.add(welcome.text)
 const gold=s.dusts.reduce((a,d)=>a+goldProduction(s,d,now).amount,0)
 const drops=dropDailySparkles(s,now).length
 assert.equal(dropDailySparkles(s,now).length,0)
 assert.equal(s.gold,before);assert.equal(resumeLife(s,now),null)
 const trip=build(1);assert(startAdventure(trip,1,'window',start).ok)
 const can=claimAdventure(trip,1,now).ok
 assert.equal(can,seconds>=45)
 assert(!claimAdventure(trip,1,now).ok)
 console.log([seconds,gold,drops,!!welcome,can].join(','))
}
assert.equal(seen.size,1)
const midnight=build()
midnight.dusts.forEach(d=>d.sparkleDropDay=sparkleDay(start+43185000))
assert.equal(dropDailySparkles(midnight,start+43215000).length,3)
