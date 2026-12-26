const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),errors=[]
 try{
 for(const [width,height,mode] of [[390,844,''],[320,568,'ready'],[375,667,'close'],[430,932,'paid'],[360,740,'empty'],[393,852,'before']]){
  const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:mode==='paid'?'reduce':'no-preference',timezoneId:'America/Los_Angeles'})
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.setDefaultTimeout(3500)
  await p.clock.install({time:new Date('2026-12-26T12:00:00+09:00')})
  await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+'#'+mode)
  const tap=a=>p.locator('[data-a="'+a+'"]').first().tap()
  const shot=f=>p.screenshot({path:f+'.png'})
  const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&area.scrollWidth<=area.clientWidth&&area.scrollHeight<=area.clientHeight+1))
  const status=()=>p.evaluate(()=>[r.s.selectedUid,goal(),box().map(x=>x.uid),r.s.gold,r.s.sparkles,pub.pendingReturns(r.s),r.s.starTrips?.stock?.[0]||0,pub.expeditionHistory(r.s).length,r.s.life.journal.filter(e=>e.kind==='offline').length,r.past?.ended??null])
  const skip=async()=>{await tap('lab');await tap('skip')}
  const start=await status()
  await check()
  assert.deepEqual(start.slice(0,3),[3,'rainbow',[2]])
  assert.equal(start[8],mode==='before'?0:1)
  assert.equal(start[5],mode==='ready'?1:0)
  assert.equal(start[7],mode==='paid'?1:0)
  if(mode==='before'){
   await tap('box');await tap('visit:2');await tap('choose');await tap('out:3');await tap('swap')
   await tap('pet')
   const memory=await p.evaluate(()=>r.memory[2]);assert(memory)
   await skip();await p.reload()
   assert.deepEqual((await status()).slice(0,3),[2,'rainbow',[3]])
   assert.deepEqual(await p.evaluate(()=>[r.memory[2],r.entry!=null,r.past??null]),[memory,true,null])
   await shot('chosen');console.log(mode,'직접 #2 교대·인사 → 7일 이동 → 재접속 OK')
   await p.close();continue
  }
  const cap=await p.evaluate(()=>all().map(d=>{const g=pub.goldProduction(r.s,d,gameNow());return [g.paused,g.cycles,g.maxCycles,g.amount]}))
  for(const i of [0,2]){assert.equal(cap[i][0],false);assert.equal(cap[i][1],cap[i][2])}
  assert.equal(cap[1][0],true)
  assert.deepEqual(await p.evaluate(()=>[r.returned-r.left,pub.localDay(r.returned)-r.beforeWish.day,r.game,r.s.life.journal.find(x=>x.id===r.entry).starUids]),[604800000,7,null,mode==='ready'?[3]:[1,3]])
  await shot(mode||'390')
  await tap('diary');await check()
  if(!mode||mode==='close')await shot(mode?'story':'journal')
  await tap('past');assert.equal(await p.evaluate(()=>area.innerText.includes('아직 함께 마친 놀이가 없어요.')),mode==='empty')
  if(!mode)await shot('past')
  if(mode==='ready'){
   await tap('visit:1');assert.deepEqual(await status(),start)
   await tap('diary');await tap('past')
  }
  await tap('wish');assert(await p.evaluate(()=>area.innerText.includes('2026.12.26')&&!area.innerText.includes('2026.12.19')))
  if(mode==='close'){
   await shot('wish')
   const a=await p.locator('[data-a^="thanks:"]').getAttribute('data-a')
   await tap(a);const after=await status();assert(after[4]>start[4])
   await p.reload();await tap('diary');await tap('wish');assert.equal(await p.locator('[data-a^="thanks:"]').count(),0)
   await p.clock.fastForward(43201000)
   assert(await p.evaluate(()=>area.innerText.includes('2026.12.27')))
   assert.deepEqual(await status(),after)
  }
  await tap('home');await tap('goal');assert(await p.evaluate(()=>r.book==='rainbow'&&el('shelf').scrollTop>2000))
  await tap('home');await p.reload()
  if(mode!=='close')assert.deepEqual(await status(),start)
  if(mode==='ready'){
   await p.clock.fastForward(30000);assert.deepEqual(await status(),start)
   assert.equal(await p.evaluate(()=>pub.collectGold(structuredClone(r.s),1,gameNow()).ok),false)
   await p.evaluate(()=>{window.writer=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('저장 실패 모의')}})
   await tap('claim');assert.deepEqual(await status(),start)
   await p.evaluate(()=>Storage.prototype.setItem=window.writer);await p.reload()
   await tap('claim');await shot('received')
   assert.equal(await p.evaluate(()=>receive(r,gameNow())),false)
   assert.deepEqual((await status()).slice(0,8),[3,'rainbow',[2],65,6,0,1,1])
   await p.reload();await tap('history');await tap('home')
  }
  if(mode==='paid'||mode==='ready'){
   assert.equal(await p.locator('[data-a=claim]').count(),0)
   assert.deepEqual((await status()).slice(0,8),[3,'rainbow',[2],65,6,0,1,1])
  }
  if(!mode){
   await p.clock.fastForward(30000);assert.deepEqual(await status(),start)
   const threshold=await p.evaluate(()=>[59999,60000].map(ms=>{const s=structuredClone(r.s),t=gameNow();s.life.lastSeen=t-ms;return !!pub.resumeLife(s,t)}))
   assert.deepEqual(threshold,[false,true])
   await tap('gold');await p.reload();assert.equal((await status())[3],60+cap[2][3])
   assert(await p.locator('#collect').isDisabled())
   await tap('lab');await tap('mode:ready');await p.waitForFunction(()=>mode==='ready')
   await tap('lab');await tap('mode:');await p.waitForFunction(()=>mode==='')
   assert.equal((await status())[3],60+cap[2][3]);console.log('59,999ms·60,000ms 경계, 골드 및 장면 분리 OK')
  }
  if(!mode){
   await tap('box');await tap('visit:2');await tap('choose');await tap('out:3');await tap('swap')
   await tap('diary');await tap('past');await shot('find')
   await tap('visit:3');assert.deepEqual(await p.evaluate(()=>[r.page,r.seen,r.s.selectedUid]),['detail',3,2])
   await tap('box');await tap('home')
  }
  const prev=await status();await skip();await p.reload()
  const end=await status();assert.deepEqual(end.slice(0,8),prev.slice(0,8));assert.equal(end[8],2);assert.equal(end[9],start[9])
  assert.equal(await p.evaluate(()=>r.game),null)
  console.log(width,mode||'quiet',JSON.stringify(cap),'→',JSON.stringify(end),'OK')
  await p.close()
 }
 assert.deepEqual(errors,[]);console.log('page errors 0')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
