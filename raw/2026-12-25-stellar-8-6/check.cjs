const P=require('./public.cjs'),M=require('./model.js')(P),assert=require('node:assert/strict')
const reload=r=>{const copy=JSON.parse(JSON.stringify(r));copy.s=P.restore(JSON.stringify(copy.s),copy.now);return copy}
for(const first of [2,3]){
 let r=M.fresh('mixed')
 assert.equal(P.pendingReturns(r.s,r.now),2)
 assert.ok(!M.send(r,1))
 const got=M.collect(r,first)
 assert.equal(got.card,'soot:window')
 assert.ok(!M.collect(r,first))
 r=reload(r)
 assert.equal(P.pendingReturns(r.s,r.now),1)
 const next=M.collect(r,5-first)
 assert.ok(!next.card&&next.loot.length)
 assert.equal(r.authors[got.card].uid,first)
 assert.equal(r.s.life.postcards.length,2)
 assert.equal(r.s.adventureCount,2)
 assert.equal(P.pendingReturns(r.s,r.now),0)
 console.log('first',first,got.name,got.card,'second',next.name,'card',!!next.card,'returns',r.s.adventureCount)
}
for(const mode of ['pair','seoul'])for(const delay of [0,30000]){
 const r=M.fresh(mode)
 r.now+=delay
 const x=M.collect(r,3)
 assert.equal(x.sky,mode==='seoul'?'오리온자리':delay?'도마뱀자리':'토끼자리')
 assert.equal(x.card,undefined)
 assert.ok(x.echo)
 if(mode==='seoul')assert.equal(P.completedPostcards(r.s,M.day(r.now))[0].sender,'달이')
 console.log(mode,delay,x.sky,x.loot.map(l=>l.amount),x.echo.title)
}
const r=M.fresh()
assert.ok(!r.authors['crumb:window'])
M.by(r,2).nickname='달이'
assert.equal(r.authors['soot:window'].name,'밤이')
const first=M.collect(r,3)
assert.ok(first.echo&&!first.card)
for(let i=0;i<32;i++){
 const chosen=i%2===0
 assert.ok(M.send(r,3,chosen?'chosen':'random'))
 assert.ok(!M.collect(r,3))
 r.now=r.s.starTrips.trip.end
 const got=M.collect(r,3)
 assert.ok(!got.card&&!got.echo)
 if(chosen)assert.ok(!got.sky)
 assert.equal(M.collect(r,3),false)
}
assert.equal(P.expeditionHistory(r.s).length,30)
assert.equal(r.log.length,30)
assert.ok(!r.log.some(e=>e.uid===2))
assert.equal(reload(r).authors['soot:window'].uid,2)
console.log('total',r.s.adventureCount,'history',r.log.length,'original name',r.authors['soot:window'].name)
