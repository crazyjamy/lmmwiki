// Run node audit.cjs first. Separate public functions on a disposable state.
const M=require('./fixture.cjs'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const {takeOutDust}=await import(process.env.GAME+'/web/dust-engine.mjs')
 const income=(s,t=300000)=>s.dusts.reduce((v,d)=>v+M.goldProduction(s,d,M.at+t).amount,0)
 const out=[['id','left','right','separate','merged','refilled','refilled1800','separate1800']]
 for(const {id} of M.DUSTS)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 const s=M.fresh(id,a,b),lv1=M.fresh(id,1,1).dusts[0]
 s.dusts.push({...lv1,uid:11,nickname:'',stored:true});s.nextUid=12
 const r=M.merge(s,2)
 for(const k of [2,10])M.collectGold(s,k,M.at)
 const two=income(s),one=income(r.s)
 assert(takeOutDust(r.s,11,M.at).ok)
 out.push([id,a,b,two,one,income(r.s),income(r.s,1800000),income(s,1800000)])
 }
 fs.writeFileSync('refill.csv',out.map(x=>x.join(',')).join('\n')+'\n')
 console.log('lower, equal, higher',[-1,0,1].map(k=>out.slice(1).filter(r=>Math.sign(r[5]-r[3])===k).length))
 console.log('1800s lower, equal, higher',[-1,0,1].map(k=>out.slice(1).filter(r=>Math.sign(r[6]-r[7])===k).length))
 console.log(out.find(r=>r[0]==='soot'&&r[1]===3&&r[2]===4))
})()
