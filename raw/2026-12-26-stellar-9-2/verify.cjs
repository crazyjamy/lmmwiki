const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'}),errors=[]
try{
for(const [width,height,mode] of [[390,844,''],[320,568,'ready'],[375,667,'paid'],[430,932,'letter']]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4000)
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=a=>p.locator('[data-a="'+a+'"]').first().tap()
 const shot=f=>p.screenshot({path:f+'.png'})
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&area.scrollWidth<=area.clientWidth&&area.scrollHeight<=area.clientHeight+1))
 const status=()=>p.evaluate(()=>({selected:r.s.selectedUid,gold:r.s.gold,stock:r.s.starTrips?.stock[0]||0,history:pub.expeditionHistory(r.s).length,cards:r.s.life.postcards.length,pending:pub.pendingReturns(r.s),uid:r.receipt?.uid??0}))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+'#'+mode)
 const start=await status(),last=mode==='letter'?1:3
 assert.equal(start.selected,last)
 assert.deepEqual(await p.evaluate(()=>[room().map(x=>x.uid),box().map(x=>x.uid),count()]),[[1,3],[2],2])
 await check();await shot(mode||'390')
  await p.clock.install()
  await p.clock.fastForward(30000)
  assert.deepEqual(await status(),start);assert.equal(await p.evaluate(()=>r.page),'home')
  await check()
 if(!mode){
  assert.equal(await p.locator('.arrival,[data-a=history]').count(),0)
  await click('pet');await p.waitForTimeout(350);await shot('hello')
  assert.equal(await p.evaluate(()=>r.s.sparkles),7)
  await click('box');await click('visit:2');await click('wave');await p.reload()
  assert.deepEqual(await status(),start)
  await click('star:1');await p.reload();assert.equal((await status()).selected,1)
  await click('book');await click('birth');await click('visit:4')
  assert.equal(await p.evaluate(()=>find(4).stored),true)
  await click('box');await click('visit:2');await click('choose');await click('out:3');await click('swap')
  await p.reload();assert.equal((await status()).selected,2)
 }else{
  if(mode==='paid'){
   assert.equal(start.history,1);assert.equal(start.pending,0);assert.equal(start.uid,1)
   assert.equal(await p.locator('[data-a=claim]').count(),0)
  }else{
   assert.equal(start.pending,1)
   assert.deepEqual(await p.evaluate(()=>{const s=structuredClone(r.s),d=s.dusts.find(a=>a.uid===s.starTrips.trip.uid);return [pub.goldProduction(s,d).paused,pub.pet(s,Date.now(),d.uid).ok,pub.swapStoredDust(s,2,d.uid).ok,pub.collectGold(s,d.uid).ok]}),[false,false,false,false])
   await click('pet');await p.reload();assert.deepEqual(await status(),start)
   if(mode==='ready'){
    await p.evaluate(()=>{window.restoreWrite=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('저장 실패 모의')}})
    await click('claim');assert.deepEqual(await status(),start)
    await p.evaluate(()=>Storage.prototype.setItem=window.restoreWrite);await p.reload()
   }
   await click('claim');await check();await shot(mode+'-done')
   const after=await status()
   assert.deepEqual(after,{selected:last,history:1,gold:start.gold+5,stock:start.stock+1,pending:0,uid:mode==='letter'?3:1,cards:mode==='letter'?1:0})
   assert.equal(await p.evaluate(()=>receive(r,Date.now())),false)
   if(mode==='letter'){
    await p.locator('summary').first().tap();await shot('postcard')
    assert(await p.evaluate(()=>r.receipt.card.dustId===find(3).id&&r.receipt.uid===3&&find(2).stored))
   }
   await p.reload();assert.deepEqual(await status(),after)
  }
  const saved=await status()
  await click('history');await click('home');await p.reload()
  assert.deepEqual(await status(),saved)
  await click('history');await click('visit:'+saved.uid);await p.reload()
  assert.equal((await status()).selected,saved.uid)
  if(mode==='ready'){
   await click('lab');await click('mode:paid');await p.waitForFunction(()=>mode==='paid')
   await click('lab');await click('mode:ready');await p.waitForFunction(()=>mode==='ready')
   assert.equal((await status()).selected,saved.uid)
  }
 }
 console.log(width,mode||'quiet',JSON.stringify(start),'→',JSON.stringify(await status()),'OK')
 await p.close()
}
assert.deepEqual(errors,[]);console.log('page errors 0')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
