const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('../2026-12-24-stellar-4-5/model.js','utf8')
const bundle=require(process.env.GAME+'/node_modules/esbuild').buildSync({stdin:{contents:src,resolveDir:process.env.WEB},bundle:true,write:false,format:'cjs',platform:'node'}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports',bundle)(m,m.exports)
const M=m.exports
const scenarios=[
 ['서로 다른 이름',3,4,'달잠','몽실이',0,1],
 ['같은 이름',5,5,'구름이','구름이',0,1],
 ['한쪽만 별명',4,5,'','몽실이',null,1],
 ['같은 이름과 놀이',5,5,'두부','두부',0,0]
]
function income(s){return s.dusts.reduce((n,d)=>n+M.goldProduction(s,d,M.at+300000).amount,0)}
const out=scenarios.map(([label,a,b,n1,n2,p1,p2])=>{
 const s=M.fresh('soot',a,b)
 s.dusts[0].nickname=n1;s.dusts[1].nickname=n2
 const before=structuredClone(s)
 for(const uid of [2,10])M.collectGold(before,uid,M.at)
 const twins=s.dusts.map((d,i)=>({name:d.nickname||'움브라',nickname:d.nickname,lv:M.level(d.xp),zone:d.zone+1,play:i?p2:p1}))
 const results=s.dusts.map(d=>{
 const r=M.merge(s,d.uid),k=r.s.dusts[0]
 assert.equal(k.uid,d.uid);assert.equal(k.nickname,d.nickname);assert.equal(k.zone,d.zone);assert.equal(r.s.dusts.length,1)
 return {gold:r.gold,lv:M.level(k.xp),income:income(r.s),read:k.readStories.map(x=>x+1)}
 })
 assert.deepEqual(results[0],results[1])
 console.log(label,JSON.stringify(results[0]),'두 별 유지 시 5분',income(before))
 return {label,twins,result:results[0],both:income(before)}
})
for(const d of M.DUSTS)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const s=M.fresh(d.id,a,b)
 for(const k of [2,10]){
  const r=M.merge(s,k),kept=s.dusts.find(x=>x.uid===k),after=r.s.dusts[0]
  assert.equal(after.nickname,kept.nickname);assert.equal(after.uid,k)
  assert.equal(M.level(after.xp),Math.max(a,b)+1)
  assert.equal(after.zone,kept.zone)
 }
}
console.log('50종 × 5 × 5 × 양방향 · 일반 합치기 2500회 후 복원 확인')
if(process.argv.includes('--export'))fs.writeFileSync(process.env.WEB+'/../data59.json',JSON.stringify(out))
else assert.ok(fs.readFileSync('merge.html','utf8').includes('const cases='+JSON.stringify(out)))
