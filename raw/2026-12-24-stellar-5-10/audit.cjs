const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('../2026-12-24-stellar-4-5/model.js','utf8')
const bundle=require(process.env.GAME+'/node_modules/esbuild').buildSync({stdin:{contents:src+"\nexport {goldInterval}",resolveDir:process.env.WEB},bundle:true,write:false,format:'cjs',platform:'node'}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports',bundle)(m,m.exports)
const M=m.exports
const ids=[2,10,11,12],names=['달잠','몽실이','몽실이','새벽이'],moves=[0,1,1,null]
const init=id=>{
 const s=M.fresh(id,3,3)
 s.life.afterwords=[];s.life.pairs=[];s.life.requests={};delete s.starGifts
 s.dusts=ids.map((uid,i)=>({...structuredClone(s.dusts[0]),uid,nickname:names[i],zone:i%2,readStories:[0]}))
 s.nextUid=13
 return M.restore(JSON.stringify(s),M.at)
}
const income=s=>s.dusts.reduce((n,d)=>n+M.goldProduction(s,d,M.at+300000).amount,0)
const levels=s=>s.dusts.map(d=>M.level(d.xp)).sort((a,b)=>b-a).join('')
const routes=[[],[[2,10]],[[2,10],[2,11]],[[2,10],[11,12]],[[2,10],[2,11],[2,12]],[[2,10],[11,12],[2,11]]]
const lines=['id,levels,settled,production300,refilled300'],table={}
for(const {id} of M.DUSTS){
 for(const path of routes){
 let s=init(id)
 const gold=s.gold
 for(const uid of ids)M.collectGold(s,uid,M.at)
 const settled=s.gold-gold
 for(const [k,o] of path){
 const r=M.mergeDust(s,k,o,M.at)
 assert.ok(r.ok);assert.equal(r.gold,0)
 s=M.restore(JSON.stringify(s),M.at)
 assert.equal(s.gold-gold,settled)
 }
 const lv=levels(s),value=income(s)
 const one=M.fresh(id,1,1)
 const fresh=one.dusts[0];fresh.goldRemaining=M.goldInterval(one,fresh);fresh.goldAt=M.at+fresh.goldRemaining
 const fill=value+(4-s.dusts.length)*M.goldProduction(one,one.dusts[0],M.at+300000).amount
 lines.push([id,lv,settled,value,fill].join(','))
 if(id==='soot')table[lv]={value,fill}
 }
}
fs.writeFileSync('gold.csv',lines.join('\n')+'\n')
let leaves=0,steps=0
function run(s,events=[]){
 const live=s.dusts.map(d=>d.uid)
 assert.equal(income(s),table[levels(s)].value)
 if(live.length===1){leaves++;return}
 for(const k of live)for(const o of live)if(k!==o){
 const c=structuredClone(s),r=M.mergeDust(c,k,o,M.at)
 assert.ok(r.ok);steps++
 const n=M.restore(JSON.stringify(c),M.at)
 const d=n.dusts.find(x=>x.uid===k)
 assert.equal(d.nickname,names[ids.indexOf(k)])
 assert.equal(d.zone,ids.indexOf(k)%2)
 assert.ok(!n.dusts.some(x=>x.uid===o))
 assert.equal(r.gold,0)
 run(n,[...events,o])
 }
}
const base=init('soot')
for(const uid of ids)M.collectGold(base,uid,M.at)
run(base)
assert.equal(leaves,144)
console.log('움브라 4마리 · 중간 선택 포함',steps,'회 · 끝까지 합친 경로',leaves,'개')
const groups={}
for(const line of lines.slice(1)){
 const [id,lv,,amount,fill]=line.split(',')
 ;(groups[id]??={})[lv]=[+amount,+fill]
}
for(const lv of Object.keys(table)){
 const count=(j,op)=>Object.values(groups).filter(g=>op(g[lv][j],g['3333'][0])).length
 console.log(lv, '움브라',table[lv], '기준보다 감소/동일/증가 · 빈자리 그대로, 보충',...[0,1].map(j=>[(a,b)=>a<b,(a,b)=>a===b,(a,b)=>a>b].map(op=>count(j,op)).join('/')))
}
console.log('Lv.6과 Lv.5의 5분 생산량 차이',Object.values(groups).filter(g=>g['6'][0]===g['5'][0]).length,'종 동일',Object.values(groups).filter(g=>g['6'][0]>g['5'][0]).length,'종 증가')
if(process.argv.includes('--export'))fs.writeFileSync(process.env.WEB+'/../table10.json',JSON.stringify(table))
else assert.ok(fs.readFileSync('memories.html','utf8').includes('const table='+JSON.stringify(table)))
