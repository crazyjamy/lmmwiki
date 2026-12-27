const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{await Promise.all([[320,568],[390,844]].map(async ([width,height])=>{
let p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===320?'reduce':'no-preference'});p.setDefaultTimeout(5000)
let errors=[];p.on('pageerror',e=>{errors.push(e);console.log('ERROR',width,e.message,e.stack?.slice(0,200))});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
await p.goto('file://'+process.cwd()+'/raw/2026-12-26-stellar-11-10/sky.html')
let tap=async sel=>p.locator(sel).first().tap(),get=async()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1'))),snap=async n=>{await p.screenshot({path:'/tmp/h110'+width+n+'.png'})}
await p.waitForTimeout(700)
const base=await get()
const cp=require('child_process')
const ids=JSON.parse(cp.execFileSync(process.execPath,[__dirname+'/economy.cjs'],{env:{...process.env,LIST110:'yes'},encoding:'utf8'}).split('\n')[0])
assert.equal(ids.length,50)
for(const kind of ['leave','49','50','known']){
 const s=structuredClone(base)
 if(kind!=='leave'){
  s.dusts[0].xp=2;s.dusts[0].readStories=[0];s.nextUid=3
  s.collectionBook.discovered=kind==='known'?['crumb','pink']:ids.filter(x=>x!=='pink')
 }
 await p.evaluate(s=>window.demo114.setItem('tiny-dust-club-v1',JSON.stringify(s)),s)
 await p.reload();await p.waitForTimeout(600)
 async function pick(sola){
  await tap('#glowTrigger')
  for(const [k,v] of [['group',sola?'daily':'pop'],['rarity','common'],['essence',sola?'moon':'spark']])await p.selectOption('#pick-'+k,v)
  await tap('#summon');await p.waitForSelector('#welcome')
 }
 if(kind==='leave'){await pick(false);await tap('#welcome');await p.reload();await p.waitForTimeout(600)}
 await pick(kind==='49'||kind==='leave');await p.waitForTimeout(520)
 await snap(kind)
 const badge=await p.locator('.badge114').innerText()
 console.log(width,kind,badge)
 if(kind==='49'){
  assert.ok(badge.includes('49/50'))
  assert.ok((await p.locator('.fast114').innerText()).includes('로제타'))
  await tap('.fast114');await p.waitForSelector('.star-profile-body')
 }else if(kind==='50'){
  assert.ok(badge.includes('50/50'));assert.equal(await p.locator('.fast114').count(),0)
 }else if(kind==='known')assert.ok(badge.includes('다시 만난 별'))
 else {
  await tap('.fast114');await p.waitForTimeout(450)
  assert.equal((await get()).dusts[2].stored,true)
  assert.equal(await p.locator('#modal.hidden').count(),1)
 }
}
assert.deepEqual(errors,[])
}))}finally{await b.close()}})()
