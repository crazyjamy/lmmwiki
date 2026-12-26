const P=require('./public.cjs'),M=require('./model.js')(P),assert=require('node:assert/strict')
const r=M.fresh('small'),s=r.s,e=M.lookup('Ori'),q=()=>P.seoulNeeds(s,e,M.day)
assert.equal(q().points,4)
assert.equal(M.open(r,'Ori',4),false)
assert.equal(M.share(r),true)
const t=Date.parse('2026-12-25T23:59:59+09:00')
const go=(day,hour)=>P.departSeoul(s,s.dusts[0],1,'moon','Ori',day,hour,()=>.05,t)
assert.ok(!go('2026-12-24',23)&&!go(M.day,19)&&go(M.day,23))
const end=s.starTrips.trip.end
assert.equal(q().points,4)
assert.ok(P.collectTrip(s,end+10,()=>.05).seoulObservation.credited)
assert.equal(s.monthlySky.entries.Ori.creditDays[4],'2026-12-26')
console.log('Seoul across midnight',q(),M.progress(r,'Ori').sender)
assert.equal(M.progress(r,'Ori').sender,'솔라')
assert.equal(P.completedPostcards(s,M.day).length,1)
assert.ok(s.monthlySky.entries.Ori.finalPending)
assert.ok(M.open(r,'Ori',4))
assert.ok(!s.monthlySky.entries.Ori.finalPending)
assert.equal(r.mem[0].n,0)
const snapshot=()=>JSON.stringify(r.s)
const before=snapshot()
for(let n=0;n<10;n++)assert.ok(M.share(r))
assert.equal(r.mem.length,1);assert.equal(r.mem[0].n,4)
assert.equal(snapshot(),before)
assert.equal(P.markChapterRead(s,e,4,M.day),false)
for(const mode of ['small','farewell','library']){
 const a=M.fresh(mode)
 M.share(a)
 assert.ok(M.change(a,'store'));assert.ok(!M.share(a));assert.ok(M.change(a,'take'))
 if(mode==='farewell'){
  assert.ok(M.change(a,'depart'));assert.ok(!M.share(a));assert.ok(M.change(a,'invite'));assert.ok(M.share(a))
 }else{
  assert.ok(M.change(a,'merge'));assert.ok(!M.share(a));assert.equal(a.mem[0].uid,3)
  a.uid=2;assert.ok(M.share(a));assert.equal(a.mem.length,2)
 }
 P.restore(JSON.stringify(a.s))
 console.log(mode,'bookmarks',a.mem.map(x=>[x.uid,x.name,M.where(a,x.uid)]))
}
const x=M.fresh('small')
assert.ok(M.gain(x)&&M.gain(x)&&M.gain(x)&&!M.gain(x))
assert.equal(P.completedPostcards(x.s,M.day).length,1)
console.log('Seoul at cap',P.seoulNeeds(x.s,e,M.day))
const y=M.fresh('library'),initial=y.s.gold
for(const c of P.editions)for(let i=0;i<5;i++){
 assert.ok(M.open(y,c.id,i));assert.ok(M.share(y));assert.ok(c.episodes[i].every(Boolean))
}
assert.equal(y.mem.length,1)
for(let i=1;i<=50;i++){y.uid=i;assert.ok(M.share(y))}
assert.equal(y.mem.length,50)
assert.equal(P.completedPostcards(y.s,M.day).length,88)
assert.equal(y.s.gold,initial)
console.log('library',P.editions.length,'chapters',P.editions.reduce((n,c)=>n+c.episodes.length,0),'readers',y.mem.length)
