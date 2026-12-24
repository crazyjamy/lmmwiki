const assert=require('node:assert/strict'),M=require('./fixture.cjs')
const t=Date.parse('2026-12-24T12:00:00+09:00')
for(const n of [3,20,50])for(const moa of [false,true]){
 const a=M.fresh(n,moa,true,t),s=a.s
 assert.equal(M.receive(a,t).card.id,'crumb:window')
 assert(!M.receive(a,t))
 assert.equal(s.selectedUid,2)
 assert.equal(M.gifts(a,t),n)
 assert.equal(M.gifts(a,t),0)
 const pre=s.sparkles
 assert(M.pet(s,t,2).ok);assert(!M.pet(s,t+1099,3).ok)
 assert.equal(s.sparkles,pre+1)
 assert(M.pet(s,t+1100,3).ok)
 const incoming=n+1
 assert(M.swapStoredDust(s,incoming,2,t+1500).ok)
 assert(!M.send(a,2,t+1500))
 assert(M.swapStoredDust(s,2,incoming,t+1600).ok)
 assert.equal(a.memory[2].play,0)
 assert.equal(a.memory[3].play,1)
 assert(M.send(a,3,t+2000))
 assert(!M.merge(a,2,3,t+2001));assert(!M.receive(a,s.starTrips.trip.end-1))
 assert(M.receive(a,s.starTrips.trip.end));assert.equal(a.owners['soot:window'],2)
 const after=t+200000
 assert(M.merge(a,3,2,after))
 assert.equal(a.archive[0].d.uid,2);assert.equal(a.archive[0].mem.play,0);assert.equal(a.owners['soot:window'],2)
 assert.equal(a.memory[3].play,1);assert.equal(a.memory[2],undefined)
 assert(M.mix(s,{},after,()=>.025).ok);const born=M.finishMix(s,after+1400)
 assert.equal(born.dust.id,'soot');assert(!a.memory[born.dust.uid]);assert.notEqual(born.dust.uid,2)
 console.log(n,moa?'Moa':'individual','PASS double claim, shared cooldown, storage, trip, reverse merge, old sender, new twin')
}
