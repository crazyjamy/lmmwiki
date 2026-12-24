const fs=require('fs'),game=process.env.GAME,assert=require('node:assert/strict')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('nari-4-8.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs'),rows=['id,name,gate,condition']
for(const f of M.FURNITURE){
 const a=M.fresh(true),s=a.s;M.receive(a);s.ownedFurniture=s.ownedFurniture.filter(id=>id!==f.id)
 const gate=M.unlockGalaxy[f.id];s.roomLevel=gate-1;s.collectionBook.discovered=Array(20).fill('sample');s.adventureCount=10;s.roomMemory.claimed=true
 const q=()=>M.furnitureQuest(s,f.id)
 assert(!q().ready);s.roomLevel=gate;assert(q().ready,f.id);rows.push([f.id,f.name,gate,q().condition].join(','))
 assert(M.claimFurnitureQuest(s,f.id,a.now).ok);assert(!M.claimFurnitureQuest(s,f.id,a.now).ok)
}
fs.writeFileSync('missions.csv',rows.join('\n')+'\n')
for(const card of [false,true]){
 const a=M.fresh(card),s=a.s;assert(!M.ready(a).length);assert(M.receive(a));assert(!M.receive(a));assert.equal(s.adventureCount,6)
 assert.equal(s.life.postcards.length,4+Number(card));assert.equal(M.furnitureQuest(s,'postbox').ready,card);assert(M.furnitureQuest(s,'blanket').ready)
 M.tick(a);assert(M.furnitureQuest(s,'blanket').ready)
}
const a=M.fresh(),s=a.s,mid=Date.parse('2026-12-25T00:00:00+09:00')
assert(!M.claimWish(s,12,a.now).ok);assert(!M.claimWish(s,10,a.now).ok);assert(M.place(a,10))
const before=s.sparkles,r=M.claimWish(s,10,mid-1);assert(r.ok);assert(!M.claimWish(s,10,mid-1).ok);assert.equal(s.sparkles,before+r.amount)
assert(!M.smallWish(s,s.dusts[1],mid).done);assert(!M.claimWish(s,2,mid).ok)
assert.equal(Object.keys(s.life.requests).length,1)
for(let i=0;i<7;i++){M.tick(a);M.wishes(a)}
assert.equal(s.sparkles,before+r.amount);assert.equal(Object.keys(s.life.requests).length,1)
const b=M.fresh();b.s.adventureCount=0
for(const [now,step] of [[b.s.starTrips.trip.end-1,1],[b.s.starTrips.trip.end,2]]){
 assert.equal(M.firstJourney(b.s,M.nextGoal(b.s,now),now).done,step)
}
console.log('PASS',rows.length-1,'gates, claims, duplicate prevention; both return cases, midnight, week, first trip')
