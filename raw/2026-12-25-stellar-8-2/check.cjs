const P=require('./public.cjs'),{setup,t,combine,refill,income,by}=require('./model.js')(P),assert=require('node:assert/strict')
const rows=[]
for(const lv of [1,5,25])for(const stored of [false,true])for(const pod of [false,true]){
 const base=setup(lv,stored,pod),{s,ids:[a,b]}=base
 assert.equal(P.mergeCandidates(s,a).length,Number(!stored))
 const x=combine(base,a),d=by(x.s,a)
 assert.equal(x.s.selectedUid,x.swap?1:a)
 assert.equal(x.s.dusts.length,s.dusts.length-1)
 assert.equal(by(x.s,b),undefined)
 assert.equal(d.nickname,by(s,a).nickname)
 assert.equal(P.level(d.xp),lv===1?2:lv===5?5:6)
 const before=P.restore(JSON.stringify(s),t),after=P.restore(JSON.stringify(x.s),t)
 assert.equal(after.dusts.length,before.dusts.length-1)
 const fresh=refill(x.s),free=refill(x.s,true)
 assert.equal(fresh.baby.id,d.id);assert.ok(fresh.baby.uid>s.dusts.length)
 assert.equal(fresh.baby.nickname,'')
 const quote=structuredClone(x.s),recipe=P.DUSTS.find(z=>z.id===d.id)
 for(const k of ['group','rarity','essence'])quote.materials[k][recipe[k]]=0
 const cost=P.bundleQuote(quote,recipe,t).total
 const incomeOf=v=>[income(v),income(v,7)]
 const row={lv,stored,pod,keep:incomeOf(s),merged:incomeOf(x.s),same:incomeOf(fresh.s),freeSola:incomeOf(free.s),refillStored:fresh.baby.stored,cost,selected:x.s.selectedUid,settledAt5:combine(base,a,t+300000).result.gold}
 if(lv>1){
  const y=combine(base,b)
  assert.deepEqual(y.s.life.pairs,['1:3','2:3','3:4'])
  assert.deepEqual(x.s.life.pairs,['1:2','2:3','2:4'])
  assert.deepEqual(after.life.pairs,x.s.life.pairs)
  assert.deepEqual(d.readStories,[0,1]);assert.ok(after.life.memories.includes('2'))
  assert.ok(after.starGifts.individuals[2]&&!after.starGifts.individuals[3])
  assert.equal(by(y.s,b).nickname,'달이')
  assert.deepEqual(incomeOf(y.s),row.merged)
  assert.equal(P.mergeCandidates(x.s,a).length,0)
  if(lv===25){
   assert.equal(P.mergeCandidates(fresh.s,a).length,0)
   assert.equal(P.farewellStatus(after,by(after,a)),'locked')
   for(const i of [2,3,4])assert.ok(P.readStory(after,a,i).ok)
   assert.equal(P.farewellStatus(after,by(after,a)),'ready')
   assert.ok(P.checkMix(after,recipe).ok)
  }
  const exhausted=structuredClone(quote)
  let now=t
  const trip=id=>{
   const r=P.startAdventure(exhausted,1,id,now)
   if(!r.ok)return false
   now=r.quest.end;assert.ok(P.claimAdventure(exhausted,1,now).ok)
   return true
  }
  for(let i=0;i<3;i++)assert.ok(trip('bookshelf'))
  row.after60=[exhausted.sparkles,P.bundleQuote(exhausted,recipe,now).total]
  if(!trip('window')){
   while(exhausted.sparkles<18&&now<t+300000)assert.ok(trip('bookshelf'))
   const q=P.bundleQuote(exhausted,recipe,now)
   assert.ok(P.buyBundle(exhausted,recipe,JSON.stringify(q),now))
  }
  assert.ok(P.mix(exhausted,recipe,now).ok)
  assert.ok(P.finishMix(exhausted,now+1400))
  row.refillMs=now+1400-t
  row.spare=exhausted.sparkles
  row.memory=x.s.life.memories;row.pairs=x.s.life.pairs
 }else assert.throws(()=>combine(base,b),/starter/)
 if(!stored){
  const amounts=P.DUSTS.map((d,i)=>{
   const r=refill(x.s,true,i)
   assert.equal(r.baby.id,d.id)
   return income(r.s,7)
  })
  row.random={min:Math.min(...amounts),max:Math.max(...amounts),mean:amounts.reduce((a,b)=>a+b,0)/50,below:amounts.filter(n=>n<row.keep[1]).length,equal:amounts.filter(n=>n===row.keep[1]).length,amounts}
 }
 rows.push(row)
}
console.log(JSON.stringify(rows,null,2))
