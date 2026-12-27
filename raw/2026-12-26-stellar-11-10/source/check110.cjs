const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{await Promise.all([[320,568],[390,844]].map(async ([width,height])=>{
let p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===320?'reduce':'no-preference'});p.setDefaultTimeout(5000)
let errors=[];p.on('pageerror',e=>{errors.push(e);console.log('ERROR',width,e.message,e.stack?.slice(0,200))});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
await p.goto('file://'+process.cwd()+'/raw/2026-12-26-stellar-11-10/sky.html')
let tap=async sel=>p.locator(sel).first().tap(),get=async()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1'))),snap=async n=>{await p.screenshot({path:'/tmp/h110'+width+n+'.png'})}
async function birth(group,essence,n){
 await tap('#glowTrigger')
 for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
 await tap('#summon');await p.waitForSelector('#welcome');await p.waitForTimeout(750)
 await snap(n)
 console.log(width,n,await p.locator('#modal').innerText())
 const stable=await get()
 await tap('.slot1')
 await p.waitForTimeout(220)
 const after=await get()
 for(const k of ['gold','sparkles','materials','dusts','collectionBook','selectedUid'])assert.deepEqual(after[k],stable[k])
 assert.ok((await p.locator('#welcome').boundingBox()).y<height-40)
}
await p.waitForTimeout(700)
const fresh=await get()
assert.equal(fresh.dusts.length,1)
assert.equal(fresh.dusts[0].xp,0)
await birth('pop','spark','new')
if(await p.locator('[data-detail].fast114').count()){
 await tap('[data-detail].fast114');await p.waitForSelector('.star-profile-body')
}
await p.reload();await p.waitForTimeout(650)
await birth('daily','moon','stored')
await tap('#welcome');await p.waitForTimeout(420);await snap('after')
await p.reload();await p.waitForTimeout(550)
assert.equal((await get()).dusts.find(d=>d.uid===3).stored,true)
async function seed(mode){
 const sample=structuredClone(fresh)
 if(mode!=='first'){
  sample.dusts[0].xp=2;sample.dusts[0].readStories=[0];sample.nextUid=3
 }
 if(mode==='known')sample.collectionBook.discovered.push('pink')
 await p.evaluate(x=>window.demo114.setItem('tiny-dust-club-v1',JSON.stringify(x)),sample)
 await p.reload();await p.waitForTimeout(600)
}
await seed('first');await birth('daily','moon','pair')
await tap('#welcome');await p.waitForTimeout(380)
console.log(width,'first action',await p.locator('#modal').innerText())
await seed('after')
await birth('pop','spark','clue')
assert.equal(await p.locator('[data-detail].fast114').count(),1)
await tap('[data-detail].fast114')
await p.waitForSelector('.star-profile-body')
await p.waitForTimeout(450);await snap('target')
await p.reload();await p.waitForTimeout(650)
await birth('daily','moon','full')
await tap('#welcome');await p.waitForTimeout(450);await snap('storage')
assert.equal((await get()).dusts.at(-1).stored,true)
assert.deepEqual(errors,[])
}))}finally{await b.close()}})()
