const P=require('./public.cjs'),M=require('./model.js')(P),assert=require('node:assert/strict')
function snapshot(r){
 const s=r.s
 const available=[...P.lifeScene(s).values()].filter(({d})=>{const w=P.smallWish(s,d,r.now);return w.ready&&!w.done}).map(({d})=>d.nickname)
 return {ms:r.now-r.start,thanks:available,amount:P.smallWish(s,M.by(s,3),r.now).reward,wallet:s.sparkles,
 first:M.goals(r)[0].action,fox:s.firstSkyGoal||null,clue:s.collectionBook.target,item:M.item(r).ready,returns:s.adventureCount,discovered:s.collectionBook.discovered.length}
}
const data={}
for(const late of [false,true]){
 const r=M.fresh(late),before=JSON.stringify(r.s)
 assert.equal(P.firstJourney(r.s,P.nextGoal(r.s,r.now),r.now),null)
 assert.deepEqual(M.goals(r).slice(0,2).map(x=>x.action),['return','clue'])
 assert.equal(JSON.stringify(r.s),before)
 const k=late?'midnight':'ordinary'
 data[k]=[snapshot(r)]
 r.now+=30000;data[k].push(snapshot(r))
 assert.equal(data[k][1].thanks.length,late?0:2)
 assert.equal(JSON.stringify(r.s),before)
 assert.ok(M.action(r,'trip'));assert.ok(!M.action(r,'trip'))
 assert.equal(P.completedSkyCount(r.s,M.date(r.now)),1)
 assert.ok(!r.s.firstSkyGoal&&M.item(r).ready)
 assert.equal(P.status(r.s,M.sky,M.date(r.now)).sender,'로제타')
 r.now+=270000;data[k].push(snapshot(r))
 assert.ok(M.action(r,'item'));assert.ok(!M.action(r,'item'))
 assert.equal(r.s.collectionBook.target,M.target.id)
}
for(const [name,actions] of Object.entries({thanks:['thanks-3','buy','mix',1400,'birth'],self:['out',20000,'home','buy','mix',1400,'birth'],sky:['trip','item','out',20000,'home','buy','mix',1400,'birth']})){
 const r=M.fresh();data[name]=[]
 for(const a of actions){
  if(typeof a==='number')r.now+=a
  else assert.ok(M.action(r,a),a)
  data[name].push({a,...snapshot(r)})
  if(a==='out'){assert.ok(!M.action(r,'thanks-1'));assert.ok(!M.action(r,'home'))}
  if(a==='thanks-3')assert.ok(!M.action(r,a))
 }
 assert.ok(P.knownDust(r.s,M.target.id))
 r.now=r.start+300000;r.s=P.restore(JSON.stringify(r.s),r.now)
 data[name].push(snapshot(r))
}
let r=M.fresh(true);M.action(r,'move');assert.ok(!M.action(r,'gift'));M.action(r,'window');assert.ok(M.action(r,'gift'))
M.action(r,'trip');assert.ok(M.item(r).ready);r.now+=30000
assert.ok(M.item(r).ready&&!M.action(r,'gift'))
assert.ok(M.action(r,'item'));assert.ok(!M.action(r,'item'))
const empty=P.createState()
assert.ok(P.firstJourney(empty,P.nextGoal(empty)))
data.furniture=P.FURNITURE.map(f=>M.item(r).f.id===f.id?f.name:P.furnitureQuest(r.s,f.id).condition)
assert.equal(data.furniture.length,20)
console.log(JSON.stringify(data,null,2))
