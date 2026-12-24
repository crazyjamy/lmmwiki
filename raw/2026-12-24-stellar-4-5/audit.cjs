// Run in an empty directory containing merge-4-5.html.
const fs=require('fs'),assert=require('node:assert/strict')
const game=process.env.GAME
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('merge-4-5.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const M=require('./fixture.cjs')
const out=[['id','left','right','kept','level','settled','sparkles','separate300','merged300','separate1800','merged1800']]
const income=(s,ms=300000)=>s.dusts.reduce((v,d)=>v+M.goldProduction(s,d,M.at+ms).amount,0)
for(const {id} of M.DUSTS)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const src=M.fresh(id,a,b),baseline=structuredClone(src)
 for(const uid of [2,10])M.collectGold(baseline,uid,M.at)
 const inc=income(baseline)
 for(const k of [2,10]){
 const r=M.merge(src,k),s=r.s,d=s.dusts[0]
 assert.equal(s.dusts.length,1);assert.equal(d.uid,k);assert.equal(d.nickname,src.dusts.find(x=>x.uid===k).nickname)
 assert.equal(s.zones.current,d.zone);assert.deepEqual(s.roomPositions.dust[k],src.roomPositions.dust[k])
 assert.ok(!s.roomPositions.dust[12-k])
 assert.equal(M.level(d.xp),Math.max(a,b)+1)
 assert.equal(s.gold,baseline.gold);assert.equal(s.gold,src.gold+r.gold);assert.equal(s.sparkles,src.sparkles+r.sparks)
 assert.deepEqual(d.readStories,[...new Set(src.dusts.flatMap(x=>x.readStories))].sort())
 if(a>=2&&b>=2)assert.deepEqual(s.life.afterwords,[{...src.life.afterwords[1],uid:k}])
 assert.equal(s.life.requests[k],src.life.requests[10]);assert.deepEqual(s.life.pairs,['2:10'])
 if(b>=3){assert.equal(M.giftStatus(s,k,M.at).done,true);assert.equal(s.starGifts.individuals[12-k],undefined)}
 const snap=JSON.stringify(s);assert.equal(M.mergeDust(s,k,12-k,M.at).ok,false);assert.equal(snap,JSON.stringify(s))
 out.push([id,a,b,k,M.level(d.xp),r.gold,r.sparks,inc,income(s),income(baseline,1800000),income(s,1800000)])
 }
}
for(const k of [2,10])for(const type of ['stored','away','max','other']){
 const s=M.fresh(),d=s.dusts.find(d=>d.uid===k)
 if(type==='stored')d.stored=true
 if(type==='away')s.adventures.push({uid:k})
 if(type==='max')d.xp=10
 if(type==='other')d.id='crumb'
 const before=JSON.stringify(s)
 for(const id of [2,10])assert.equal(M.mergeDust(s,id,12-id,M.at).ok,false)
 assert.equal(JSON.stringify(s),before)
}
const sola=M.fresh('crumb',1,1);sola.dusts[0].uid=1;assert.deepEqual(M.firstSolaPair(sola,10),[1,10])
fs.writeFileSync('growth.csv',out.map(row=>row.join(',')).join('\n')+'\n')
const a=out.slice(1).filter(x=>x[3]===2)
console.log('merge',out.length-1,'blocked',16,'first Sola OK')
console.log('income differences for 1250 pairs',[-1,0,1].map(n=>a.filter(r=>Math.sign(r[8]-r[7])===n).length))
console.log('1800 seconds',[-1,0,1].map(n=>a.filter(r=>Math.sign(r[10]-r[9])===n).length))
console.log('soot',a.filter(x=>x[0]==='soot'&&x[1]===3&&x[2]===4))
