import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const load=name=>import(pathToFileURL(process.env.PUB+'/'+name+'.mjs'))
const {createState,checkMix,mix,finishMix,recipe}=await load('dust-engine')
const {DUSTS:D}=await load('dust-data')
const {syncCollection,setCollectionTarget,knownDust,targetDust,materialNeeds}=await load('collection-book')
const {remainingSpecies}=await load('star-lifecycle')
const {roomCapacity,storageCapacity}=await load('rooms')
const {collectionGrowthGoal}=await load('progression')
const {bundleQuote,buyBundle}=await load('economy-support')
const t=1798160400000
function state(n,c=0){
 const s=createState(t)
 s.roomLevel=n===1?1:25
 for(let i=1;i<=n&&n>1;i++)s.dusts.push({...s.dusts[0],uid:s.nextUid++,id:D[i%n||1].id,stored:i>=50})
 syncCollection(s)
 assert.equal(s.collectionBook.discovered.length,n)
 s.finalObservations=Object.fromEntries(D.slice(0,c).map(d=>[d.id,{}]))
 return s
}
const recipes=D.map(d=>{
 const s=state(1),{group,rarity,essence}=d,v={group,rarity,essence}
 assert.equal(recipe(v).id,d.id)
 const q=bundleQuote(s,v,t),ready=checkMix(s,v).ok,afford=ready||s.sparkles>=q.total
 if(q){
  assert.equal(buyBundle(s,v,JSON.stringify(q),t),afford)
  if(!afford){s.sparkles=q.total;assert.ok(buyBundle(s,v,JSON.stringify(q),t))}
 }
 assert.ok(mix(s,v,t).ok)
 assert.equal(finishMix(s,t+1400).dust.id,d.id)
 return {name:d.name,ready,afford,cost:q?.total??0,needs:materialNeeds(state(1),d.id)}
})
const rows=[[1,0],[19,0],[49,0],[49,25],[49,40],[49,48],[50,0]].map(([n,c])=>{
 const s=state(n,c),pool=remainingSpecies(s),slots=roomCapacity(s)+storageCapacity(s)-s.dusts.length
 let hits=0
 for(let i=0;i<pool.length;i++){
  const a=structuredClone(s),materials=JSON.stringify(a.materials)
  assert.ok(mix(a,{},t,()=>(i+.5)/pool.length).ok)
  assert.ok(!checkMix(a).ok)
  assert.equal(finishMix(a,t+1399),null)
  const {dust}=finishMix(a,t+1400)
  assert.equal(dust.id,pool[i].id)
  assert.equal(JSON.stringify(a.materials),materials)
  hits+=a.collectionBook.discovered.length-n
 }
 assert.equal(hits,50-n)
 return {n,c,slots,pool:pool.length,hits,noNew:[1,5,10,35,70].map(requested=>{
  const tries=Math.min(requested,slots)
  return {requested,tries,p:(1-hits/pool.length)**tries,missTarget:n<50?(1-1/pool.length)**tries:null}
 })}
})
const a=state(1)
for(let i=0;i<21;i++){assert.ok(mix(a,{},t,()=>0).ok);finishMix(a,t+1400)}
assert.ok(!checkMix(a).ok&&!checkMix(a,D[1]).ok)
const b=state(49)
setCollectionTarget(b,D[49].id)
assert.ok(mix(b,D[49],t).ok)
assert.ok(finishMix(b,t+1400).dust.stored)
assert.ok(knownDust(b,targetDust(b).id)&&!collectionGrowthGoal(b)&&checkMix(b).ok)
setCollectionTarget(b,null)
assert.ok(!targetDust(b)&&collectionGrowthGoal(b))
assert.ok(!checkMix(state(50,50)).ok)
const c=state(19)
c.dusts=c.dusts.filter(x=>x.id!==D[3].id)
assert.ok(mix(c,D[3],t).ok&&finishMix(c,t+1400).isNew)
assert.equal(c.collectionBook.discovered.length,19)
const {startAdventure,claimAdventure}=await load('adventures')
const path=state(19),target=D[19]
assert.ok(startAdventure(path,1,'bookshelf',t).ok)
assert.ok(!claimAdventure(path,1,t+19999).ok)
const reward=claimAdventure(path,1,t+20000)
assert.ok(reward.ok)
const offer=bundleQuote(path,target,t+20000)
const trip={sparkles:path.sparkles,leaf:path.materials.essence.leaf,price:offer.total}
assert.ok(buyBundle(path,target,JSON.stringify(offer),t+20000))
assert.ok(mix(path,target,t+20000).ok&&finishMix(path,t+21400).dust.id===target.id)
assert.equal(path.collectionBook.discovered.length,20)
const visits=[1,19,49].map(n=>{
 const s=state(n),checks=[]
 setCollectionTarget(s,D[n].id)
 for(let i=0;i<5;i++){
  const now=t+10000+i*60000
  assert.ok(mix(s,{},now,()=>0).ok)
  assert.ok(finishMix(s,now+1400))
  if(i===0||i===4)checks.push({seconds:i===0?30:300,owned:s.dusts.length,stored:s.dusts.filter(x=>x.stored).length,known:s.collectionBook.discovered.length,target:targetDust(s).name})
 }
 return checks
})
console.log(JSON.stringify({visits,trip,ready:recipes.filter(x=>x.ready).length,affordable:recipes.filter(x=>x.afford).length,full:checkMix(a).message,afterClear:collectionGrowthGoal(b).title,rows,recipes},null,2))
