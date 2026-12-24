const fs=require('fs'),game=process.env.GAME,assert=require('node:assert/strict')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('letters-4-7.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs'),now=1798070400000,rows=['species,route,title,afterword'],ids=new Set()
for(const x of M.DUSTS){
 const a=M.fresh(now,false),s=a.s,d=s.dusts[0];d.id=x.id
 let time=now
 for(const r of M.QUESTS){
 a.route=r.id;assert(M.go(a,2,time,'yes'));assert(!M.go(a,10,time))
 time=s.starTrips.trip.end;assert(!M.claim(a,time-1));assert(M.claim(a,time));assert(!M.claim(a,time))
 const p=a.last.card;assert.equal(p.id,x.id+':'+r.id);assert.equal(a.owners[p.id],2);assert(p.text);ids.add(p.id)
 rows.push([x.id,r.id,JSON.stringify(p.title),!!a.last.scene].join(','))
 }
 assert(M.go(a,2,time,'random',()=>0));assert(M.claim(a,s.starTrips.trip.end,()=>0));assert(!a.last.card);assert.equal(s.life.postcards.length,3)
}
assert.equal(ids.size,150)
for(const [v,target,expected] of [[.29999,null,true],[.3,null,false],[.1,0,false]]){
 const a=M.fresh(now,false);assert(M.go(a,2,now,'random',()=>v,target));assert.equal(!!a.s.starTrips.trip.postcardStop,expected)
}
const a=M.fresh(now);let time=now
for(let i=0;i<2;i++){M.go(a,10,time,'no');time=a.s.starTrips.trip.end;M.claim(a,time);assert.equal(!!a.last.scene,!i);assert(!a.last.card)}
assert.deepEqual(a.owners,{'soot:window':2})
fs.writeFileSync('cases.csv',rows.join('\n')+'\n')
console.log('PASS',ids.size,'cards,',rows.filter(x=>x.endsWith('true')).length,'afterwords; early / double claim, busy, complete, .29999 / .30, chosen, twin repeat')
