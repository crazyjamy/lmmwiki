// Run with node stellar-3-2/check.mjs. In-memory fixtures only.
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
import {inRoom,storeDust,restore} from '../dustgame/web/dust-engine.mjs'
import {homeCount,roomCapacity,storageCapacity} from '../dustgame/web/rooms.mjs'
import {completeObservation,completeCompanionFarewell,inviteStar} from '../dustgame/web/star-lifecycle.mjs'
import {syncCollection} from '../dustgame/web/collection-book.mjs'
for(const n of [1,3,6,20,50]){
 const s=setup(n,true);syncCollection(s)
 const before=JSON.stringify(s),visible=inRoom(s).slice(0,3)
 const book=new Set(s.collectionBook.discovered)
 for(const d of DUSTS)book.add(d.id)
 assert.equal(book.size,50);assert.equal(JSON.stringify(s),before)
 const gold=total(s,300)
 for(let i=4;i<=n;i++)assert(storeDust(s,i,start).ok)
 console.log(n,visible.length,gold,total(s,300),book.size)
}
const s=setup(1,true)
import {QUESTS,startAdventure,claimAdventure} from '../dustgame/web/adventures.mjs'
const trip=startAdventure(s,1,QUESTS[0].id,start)
assert(trip.ok)
assert(!claimAdventure(s,1,trip.quest.end-1).ok)
assert.equal(homeCount(s),1);assert.equal(inRoom(s).length,0)
assert(!storeDust(s,1,start).ok)
assert.equal(inRoom(s).length,0)
assert(claimAdventure(s,1,trip.quest.end).ok);assert(!claimAdventure(s,1,trip.quest.end).ok);assert.equal(inRoom(s)[0].uid,1)
const pair=setup(2)
pair.dusts[0].nickname='해';pair.dusts[1].nickname='달'
syncCollection(pair);assert.equal(pair.collectionBook.discovered.length,1)
assert(storeDust(pair,2,start).ok);assert.equal(inRoom(pair)[0].nickname,'해')
const a=setup(1),star=a.dusts[0]
const entries=[{section:'growth',available:true,kind:'growth',read:true,key:'g',title:'검사',body:'기억'}]
assert(!completeObservation(a,1,entries,start))
Object.assign(star,{xp:10,readStories:[0,1,2,3,4],nickname:'해'})
assert(completeObservation(a,1,entries,start));assert.equal(homeCount(a),1)
assert(completeCompanionFarewell(a,1,entries,start));assert.equal(homeCount(a),0)
const empty=restore(JSON.stringify(a),start,{allowEmpty:true})
assert.equal(empty.dusts.length,0)
const full=structuredClone(a)
full.dusts=Array.from({length:roomCapacity(full)+storageCapacity(full)-1},(_,i)=>({...star,uid:i+2,stored:i>=roomCapacity(full)-1}))
full.pending={id:DUSTS[1].id}
assert.equal(inviteStar(full,1,start).reason,'space')
assert(full.departedStars[1])
const back=inviteStar(empty,1,start+1000)
assert(back.ok);assert.equal(back.star.uid,1);assert.equal(back.star.nickname,'해')
assert.deepEqual(back.star.readStories,star.readStories);assert(!inviteStar(empty,1,start+1000).ok)
import {THEMES,themeProgress,claimTheme} from '../dustgame/web/collection-book.mjs'
const test=setup(3,true)
for(const k of [3,5,50]){
 test.collectionBook.discovered=DUSTS.slice(0,k).map(d=>d.id)
 console.log(k,THEMES.filter(t=>themeProgress(test,t.id).complete).map(t=>t.name))
}
assert(claimTheme(test,'neighbors').ok);assert(!claimTheme(test,'neighbors').ok)
assert.equal(test.dusts.length,3);assert.equal(unlockedStories(test.dusts[0]),0)
console.log('ok')
