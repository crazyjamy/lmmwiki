const fs=require('fs'),game=process.env.GAME,assert=require('node:assert/strict')
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:fs.readFileSync('model.js','utf8'),resolveDir:game+'/web'},bundle:true,write:false,format:'iife',globalName:'M',minify:true}).outputFiles[0].text
assert(fs.readFileSync('return-4-9.html','utf8').includes(bundle))
fs.writeFileSync('fixture.cjs',bundle+';module.exports=M')
const m=require('./fixture.cjs'),{start,day}=m,goal=m.ROOMS[25],rows=[],sensitivity=[],claims=[]
assert.deepEqual(m.recipe,[27,41,62])
for(const n of [1,3,6,20,50]){
 for(const moa of [false,true])for(const gear of [false,true]){
 for(const mode of ['watch','solo','wallet','short','one','spread','many','trip']){
 for(const [gap,count] of [[30000,1],[300000,1],[1800000,1],[day,1],[7*day,1],[day,7]]){
 const r=m.run(n,gap,mode,moa,gear,count)
 assert.equal(r.gold,r.income+r.trip+r.second)
 assert.equal(r.spark,r.care+r.receiver+r.wishes+r.gifts)
 assert.equal(r.stock,mode==='trip'?count:0);assert.equal(r.essence,gear?r.stock:0)
 if(mode==='watch')assert.equal(r.totalSpark+r.totalGold,0)
 if(mode==='wallet'&&gap>=day)assert.equal(r.gifts,n)
 const {story,...fields}=r;rows.push({n,moa,gear,mode,gapSeconds:gap/1000,count,...fields})
 }
 }
 const s=m.setup(n,moa,gear)
 let days=0
 while(s.gold<goal.goldCost&&days<200){m.payout(s,start+day*(++days))}
 assert.equal(days,Math.ceil(goal.goldCost/m.run(n,day,'wallet',moa,gear).gold))
 assert(m.upgradeRoom(s,'gold',26,start+day*days).ok)
 if(n===3&&!moa)assert.equal(days,68)
 }
 for(const xp of [0,8])for(const same of [false,true]){
 const a=m.setup(n,false,false,25,xp,same),gold=m.payout(a,start+day)
 sensitivity.push({n,level:1+xp/2,allSola:same,gold,days:Math.ceil(goal.goldCost/gold)})
 }
}
for(const lv of [2,5,10,25,50,75,99])for(const n of [1,3,6,20,50].filter(n=>n<=lv*2)){
 const a=m.setup(n,false,false,lv),gold=m.payout(a,start+day),price=m.ROOMS[lv].goldCost
 claims.push({lv,n,gold,price,days:Math.ceil(price/gold)})
}
function csv(file,data){fs.writeFileSync(file+'.csv',[Object.keys(data[0]),...data.map(Object.values)].map(row=>row.join(',')).join('\n')+'\n')}
csv('sessions',rows);csv('composition',sensitivity);csv('growth',claims)
const a=m.setup(50);for(let i=4;i<=50;i++)assert(m.storeDust(a,i,start).ok)
assert.equal(m.payout(a,start+day),480);assert.equal(m.dropDailySparkles(a,start+day).length,3)
assert.equal(m.dropDailySparkles(a,start+day*7).length,0)
const b=m.setup(6);assert(m.pet(b,start,1).ok);assert(!m.pet(b,start+1099,2).ok);assert(m.pet(b,start+1100,2).ok)
const c=m.setup(6);assert.equal(m.payout(c,start+day),1017);assert.equal(m.payout(c,start+day),0)
const d=m.setup(2,false,false,25,0,true);assert(m.mergeDust(d,1,2,start).ok);assert.equal(m.unlockedStories(d.dusts[0]),1)
const e=structuredClone(d);assert(m.mix(e,{},start,()=>0).ok);assert(!m.finishMix(e,start+1399));assert(m.finishMix(e,start+1400))
console.log('merge: 2 Sola / merged / merged + random Sola',360,m.payout(d,start+day),m.payout(e,start+day))
const f=m.setup(50);assert(m.mix(f,{},start,()=>0).ok);assert(m.finishMix(f,start+1400).dust.stored)
const g=m.setup(6,true);assert.equal(m.collectAllGold(g,start+day).amount,1271);assert.equal(m.collectAllGold(g,start+day).amount,0)
console.log('PASS sessions',rows.length,'composition',sensitivity.length,'growth',claims.length,'storage 47, cap, day rollover, merge, birth, cooldown, Moa')
// Counterfactuals are kept outside the public calculation and never awarded.
const probes=[]
for(const n of [1,3,6,20,50]){
 const daily=m.run(n,day,'wallet').gold
 for(const gap of [1,7]){
 const visits=gap===1?7:1
 const base=daily*visits
 const floor=visits*Math.max(daily,1017)
 const time=base+700*7
 const limited=base+Math.min(gap-1,2)*Math.min(1017,daily)*visits
 probes.push({n,gapDays:gap,base,minimum1017:floor,fixed700PerDay:time,extraTwoDays:limited})
 }
}
csv('probes',probes)
const h=m.setup(2,false,false,25,0,true);assert.equal(m.payout(h,start+day),360)
for(const gear of [false,true]){
 const sessions=['one','spread','many'].map(k=>m.run(6,day,k,false,gear,7))
 assert.deepEqual(sessions.map(x=>x.totalGold),[8281,8281,8281])
 assert.deepEqual(sessions.map(x=>x.totalSpark),gear?[155,190,259]:[99,99,168])
}
console.log('PASS probes',probes.length,'and fixed-input comparisons')
