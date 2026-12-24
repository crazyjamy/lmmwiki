const fs=require('fs'),game=process.env.GAME,assert=require('node:assert/strict')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('sky-4-6.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs')
const rows=[['id','name','region','opened','read','cards']]
for(const b of M.editions){
 const s={}
 for(let i=0;i<5;i++){
 assert.equal(M.markChapterRead(s,b,i,M.day),false)
 assert.equal(M.creditReturn(s,'솔라',M.day,'crumb',b.id).opened,true)
 assert.equal(M.completedPostcards(s,M.day).length,Number(i===4))
 assert(M.markChapterRead(s,b,i,M.day));assert(!M.markChapterRead(s,b,i,M.day))
 }
 const snap=JSON.stringify(s);assert.equal(M.creditReturn(s,'밤이',M.day,'soot',b.id),null);assert.equal(JSON.stringify(s),snap)
 rows.push([b.id,b.name,M.isSeoulFigure(b.name)?'Seoul':'distant',M.status(s,b,M.day).opened,s.monthlySky.entries[b.id].read.length,M.completedPostcards(s,M.day).length])
}
assert.equal(rows.length,89)
fs.writeFileSync('chapters.csv',rows.map(a=>a.join(',')).join('\n')+'\n')
const s=M.fresh()
assert.equal(s.mem.length,0);assert.equal(M.remember(s,'Ori',1,2),false)
assert(!M.card(s,'Cas'))
for(const k of M.ids){
 const old=JSON.stringify(s)
 assert(!M.open(s,k,4));assert.equal(JSON.stringify(s),old)
 while(M.progress(s,k).opened<5)assert(M.gain(s,k))
 assert(!M.gain(s,k))
 assert(M.progress(s,k).cardReady)
 assert.equal(s.game.monthlySky.entries[k].finalPending,true)
 for(let n=0;n<5;n++){
 assert(M.open(s,k,n))
 const before=JSON.stringify(s.game)
 for(const uid of [2,10,11]){assert(M.remember(s,k,n,uid));assert(!M.remember(s,k,n,uid))}
 assert.equal(JSON.stringify(s.game),before)
 }
 assert(!s.game.monthlySky.entries[k].finalPending);assert(M.card(s,k))
}
assert.equal(s.mem.length,45)
assert.equal(M.completedPostcards(s.game,M.day).length,3)
assert.equal(s.game.nightSky.events.length,10)
assert.equal(s.game.nightSky.counts['오리온자리'],5)
const ev=s.game.nightSky.events[0]
assert.equal(M.creditSeoulReturn(s.game,{skyTarget:'Ori',seoulObservation:ev},'솔라',M.day,'crumb'),null)
for(const id of [2,10]){
 const x=structuredClone(s)
 assert(M.after(x,id));assert(!M.after(x,12-id));assert.deepEqual(x.mem,s.mem);assert.deepEqual(x.game,s.game)
 const y=M.fresh();assert(M.after(y,id));assert(!M.remember(y,'Ori',0,12-id));assert(M.remember(y,'Ori',0,id))
}
console.log('OK 88 stories, 440 credits, locked and repeated read, 88 sixth credits blocked; 3 samples, 45 memories, duplicate guards, 3 cards, 10 Seoul events, 2 merge directions')
