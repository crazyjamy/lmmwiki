const fs=require('fs'),game=process.env.GAME,assert=require('node:assert/strict')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('home-4-10.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs'),time=Date.parse('2026-12-24T12:00:00+09:00')
for(const n of [3,20,50])for(const moa of [false,true])for(const pending of [true,false]){
 const a=M.fresh(n,moa,pending,time),s=a.s
 assert.equal(M.inRoom(s).length,n-pending)
 assert.equal(M.gifts(a,time),n-pending);assert.equal(M.gifts(a,time),0)
 assert.equal(M.collectAllGold(s,time).ok,moa);assert(!M.collectAllGold(s,time).ok)
 if(!moa){assert(M.collectGold(s,2,time).ok);assert(!M.collectGold(s,2,time).ok)}
 if(pending){assert(M.receive(a,time));assert.equal(a.owners['crumb:window'],1)}
 assert(!M.receive(a,time));assert.equal(s.selectedUid,2)
 assert(M.merge(a,2,3,time));assert(!M.merge(a,2,3,time))
 assert.equal(a.archive[0].mem.play,1);assert.equal(a.memory[2].play,0)
 assert.equal(s.life.postcards.length,2);assert.equal(M.unlockedStories(s.dusts.find(x=>x.uid===2)),5)
}
console.log('PASS 12 fixtures, single payouts and returns, separated memories, growth story')
