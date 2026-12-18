// Node 24. node scripts/resume-107.mjs ../dustgame > scripts/resume-107.csv
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
const root=resolve(process.argv[2],'web')
assert.equal(JSON.parse(readFileSync(resolve(root,'VERSION.json'))).build,'1.13.81-523ee6b3-public.47')
const load=n=>import(pathToFileURL(resolve(root,n+'.mjs')))
const {createState}=await load('dust-engine')
const {DUSTS}=await load('dust-data')
const {startClock,collectGold,goldInterval}=await load('economy')
const {canVisit,depart,collectTrip,journal,destinations}=await load('star-trips')
const now=Date.UTC(2026,11,18,3)
console.log('galaxy,setup,phase,id,rarity,route,duration,gross,instantLoss,instantNet,loss5m,loss30m,loss8h,net8h,lossFastThenIdle,proposed5m,proposed30m,proposed8h')
for(const room of [1,50,100])for(const setup of room===100?['none','production','trip','both']:['none'])
for(const phase of [0,0.5])for(const star of DUSTS)for(let i=0;i<3;i++){
 if(!canVisit(destinations[i],5,star.essence))continue
 const s=createState(now),d=s.dusts[0];s.roomLevel=room;d.id=star.id;d.xp=8
 const j=journal(s)
 if(['production','both'].includes(setup))s.decorations.push('lamp','cushion','hourglass')
 if(['trip','both'].includes(setup)){
  s.decorations.push('windchime')
  j.crafted[i]=j.blueprints[i]=j.placed[i]=true;j.levels[i]=10
 }
 s.ownedFurniture=[...s.decorations];s.furnitureLevels=Object.fromEntries(s.decorations.map(k=>[k,10]))
 startClock(s,d,now-Math.floor(phase*goldInterval(s,d)))
 const home=structuredClone(s)
 assert(depart(s,d,5,star.essence,()=>0.1,now,i))
 const duration=j.trip.end-now
 function compare(claim,collect=claim){
  const a=structuredClone(home),b=structuredClone(s)
  assert(!collectTrip(b,now+duration-1))
  assert(collectTrip(b,now+claim,()=>0.1));assert(!collectTrip(b,now+claim))
  assert.equal(journal(b).stock[i],1)
  const gross=b.gold-a.gold
  const loss=(collectGold(a,1,now+collect).amount||0)-(collectGold(b,1,now+collect).amount||0)
  assert.equal(b.gold-a.gold,gross-loss)
  return {gross,loss}
 }
 const {gross,loss}=compare(duration),m5=compare(300000),m30=compare(1800000),h8=compare(28800000),early=compare(duration,28800000)
 assert.equal(m30.loss,h8.loss);assert.equal(early.loss,0)
 // Static equipment, no intermediate spending or growth. Simulate a production clock
 // that resumes at end, while the reward itself is still collected at claim.
 function deferred(wait){
  const b=structuredClone(s),old=b.gold
  assert.equal(journal(b).stock[i],0)
  assert(collectTrip(b,now+wait,()=>.1));assert(!collectTrip(b,now+wait))
  assert.equal(b.gold-old,gross);assert.equal(journal(b).stock[i],1)
  b.dusts[0].goldAt-=wait-duration
  const paid=collectGold(b,1,now+wait).amount||0
  const baseline=collectGold(structuredClone(home),1,now+wait).amount||0
  assert.equal(baseline-paid,compare(duration,wait).loss)
  return baseline-paid
 }
 console.log([room,setup,phase,star.id,star.rarity,i,duration/1000,gross,loss,gross-loss,m5.loss,m30.loss,h8.loss,gross-h8.loss,early.loss,deferred(300000),deferred(1800000),deferred(28800000)].join(','))
}
