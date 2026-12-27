const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome'});try{await Promise.all([[320,568],[390,844]].map(async ([width,height])=>{
let p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,locale:'ko-KR',reducedMotion:width===320?'reduce':'no-preference'});p.setDefaultTimeout(5000)
let errors=[];p.on('pageerror',e=>{errors.push(e);console.log('ERROR',width,e.message,e.stack?.slice(0,200))});p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
await p.goto('file://'+process.cwd()+'/raw/2026-12-26-stellar-11-9/sky.html')
let tap=async sel=>p.locator(sel).first().tap(),get=async()=>p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1'))),snap=async n=>{await p.screenshot({path:'/tmp/h119'+width+n+'.png'})}
await p.waitForTimeout(650)
await tap('#glowTrigger');for(const [k,v] of [['group','daily'],['rarity','common'],['essence','moon']])await p.selectOption('#pick-'+k,v)
await tap('#summon');await p.waitForSelector('#welcome');await snap('offer')
await tap('#learn117');await p.waitForTimeout(1040);await snap('lead')
await tap('#adventureDoor');await tap('[data-trip-start]')
await p.waitForTimeout(550);let s=await get(),t=s.starTrips.trip
console.log(width,t);assert.equal(t.uid,3)
// Test fixture only. Force one postcard and one trip without a postcard.
async function finish(stop){
 await p.evaluate(stop=>{
  const store=window.demo114,key='tiny-dust-club-v1',s=JSON.parse(store.getItem(key))
  s.starTrips.trip.postcardStop=stop
  s.starTrips.trip.end=Date.now()-100
  store.setItem(key,JSON.stringify(s))
 },stop)
 await p.reload();await p.waitForTimeout(650)
 await tap('#adventureDoor');await tap('[data-trip-collect]');await p.waitForTimeout(700)
}
await finish(width===390?'bookshelf':null)
let first=await get(),m=first.dusts[0].first119
assert.equal(m.from.uid,3);assert.equal(m.home.uid,1)
assert.deepEqual(first.dusts[1].first119,m)
if(width===390){
 assert.deepEqual(first.life.postcards[0].scene119,m)
 await p.waitForTimeout(2000);assert.equal(await p.locator('.memory119').count(),0);await snap('letter')
}else assert.equal(first.life.postcards.length,0)
async function profile(uid){
 await p.reload();await p.waitForTimeout(600)
 await p.locator('.room-dust[data-dust="'+uid+'"] .dust-hit-area').first().evaluate(el=>el.click())
 await tap('[data-detail-uid="'+uid+'"]')
 await p.waitForTimeout(500)
 await p.locator('.memory119').scrollIntoViewIfNeeded()
 await snap('profile')
 assert.ok(await p.locator('.memory119').evaluate(e=>e.scrollWidth<=e.clientWidth))
 if(width===390){
  let before=await get()
  await tap('.memory119')
  assert.equal(await p.locator('.pose119').evaluateAll(els=>els.filter(e=>e.getAnimations().length).length),2)
  assert.deepEqual((await get()).dusts,before.dusts)
 }else assert.equal(await p.locator('button.memory119').count(),0)
}
await profile(1)
await p.reload();await p.waitForTimeout(650)
await tap('#adventureDoor');await tap('[data-trip-start]');await p.waitForTimeout(600)
await finish(null)
let again=await get()
assert.equal(again.adventureCount,first.adventureCount+1)
for(const d of again.dusts)assert.deepEqual(d.first119,m)
assert.deepEqual(again.life.postcards,first.life.postcards)
await profile(3)
await p.reload();await p.waitForTimeout(600)
const keeper=width===320?1:3,other=4-keeper
await p.locator('.room-dust[data-dust="'+keeper+'"] .dust-hit-area').first().evaluate(el=>el.click())
await tap('[data-open-merge="'+keeper+'"]')
await tap('[data-merge-preview="'+keeper+':'+other+'"]')
await p.waitForTimeout(400);await snap('mergemem')
await tap('[data-confirm-merge="'+keeper+':'+other+'"]')
await p.waitForTimeout(750)
await profile(keeper)
const merged=await get()
assert.equal(merged.meet115.length,0);assert.equal(merged.dusts.length,1)
assert.deepEqual(merged.dusts[0].first119,m)
if(width===390){
 await p.reload();await p.waitForTimeout(650)
 await tap('[data-page="collection"]')
 await tap('#collection-tab-postcards')
 await tap('[data-postcard]')
 await p.waitForSelector('.memory119');await p.locator('.memory119').scrollIntoViewIfNeeded();await p.waitForTimeout(500);await snap('album')
 await tap('.memory119')
 assert.equal(await p.locator('.pose119').evaluateAll(els=>els.filter(e=>e.getAnimations().length).length),2)
}
await p.evaluate(()=>{
 const store=window.demo114,key='tiny-dust-club-v1',s=JSON.parse(store.getItem(key))
 for(const d of s.dusts)delete d.first119
 for(const c of s.life.postcards)delete c.scene119
 store.setItem(key,JSON.stringify(s))
})
await p.reload();await p.waitForTimeout(650)
await p.locator('.room-dust[data-dust="'+keeper+'"] .dust-hit-area').first().evaluate(el=>el.click())
await tap('[data-detail-uid="'+keeper+'"]')
await p.waitForSelector('.star-profile-body')
assert.equal(await p.locator('.memory119').count(),0)
if(width===390){
 await p.reload();await p.waitForTimeout(650)
 await tap('[data-page="collection"]');await tap('#collection-tab-postcards');await tap('[data-postcard]')
 await p.waitForTimeout(500)
 assert.equal(await p.locator('.memory119').count(),0)
}
assert.deepEqual(errors,[]);console.log(width,'PASS')
}))}finally{await b.close()}})()
