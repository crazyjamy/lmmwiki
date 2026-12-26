const {chromium}=require(require('path').resolve(process.env.GAME||__dirname+'/../../../dustgame','node_modules/playwright-core'))
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),errors=[]
 try{
 for(const [width,height,motion] of [[320,568,'reduce'],[390,844,'no-preference']]){
 for(const fixture of ['b-first','a-first','a-many','b-many','b-friends']){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:motion})
 p.setDefaultTimeout(4000)
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('request',r=>{if(/^http/.test(r.url()))errors.push(r.url())})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href+'#'+fixture)
 const ev=x=>p.evaluate(x),ok=async x=>assert(await ev(x),x)
 const tap=async a=>p.locator('[data-a="'+a+'"]').first().tap()
 const snap=f=>p.screenshot({path:f+'.png'})
 const check=async()=>ok('area.scrollWidth<=area.clientWidth&&document.documentElement.scrollWidth===innerWidth&&area.scrollHeight<=area.clientHeight+1')
 const mix=async()=>{await tap('mix');await p.waitForFunction(()=>page==='result');await check()}
 const row=u=>p.locator('[data-uid="'+u+'"]')
 const position=async u=>Math.round((await row(u).boundingBox()).y)
 const roundtrip=async u=>{
  await row(u).evaluate(x=>x.scrollIntoView({block:'center'}))
  const y=await position(u)
  await row(u).tap();await ok('page==="detail"&&seen==='+u);await check();await tap('back')
  assert(Math.abs(await position(u)-y)<=1)
 }
 await check()
 if(fixture.endsWith('first')){
  await mix();await ok('run.found&&run.last===2&&!star(2).stored')
  await tap('home');await mix();await ok('!run.found&&run.last===3&&star(3).stored&&star(2).id===star(3).id')
  await snap(fixture+width)
  await tap('story');await ok('page==="story"');await tap('result')
  if(fixture==='b-first'){
   await tap('jump');await ok('seen===3&&page==="detail"&&run.s.selectedUid===2')
   await tap('back');await ok('page==="box"')
   await tap('home');await tap('pet');await p.reload()
   await ok('page==="home"&&run.s.selectedUid===2&&box()[0].uid===3')
   await tap('friends');await roundtrip(3)
  }else await ok('!document.querySelector("[data-a=jump]")')
 }else if(fixture.endsWith('many')){
  await ok('box().length===249');await mix();await ok('box().length===250&&run.found&&run.s.collectionBook.discovered.length===50')
  await tap(fixture==='b-many'?'jump':'plain')
  await ok(fixture==='b-many'?'area.scrollTop>20000&&target(262).classList.contains("mark")':'area.scrollTop===0')
  if(width===390)await snap(fixture)
  for(const u of [13,140,262])await roundtrip(u)
  const before=await ev('JSON.stringify(run.s)')
  await tap('home');await tap('mix');assert.equal(await ev('JSON.stringify(run.s)'),before)
 }else{
  await tap('friends');await roundtrip(51);await roundtrip(24)
  await tap('box');await roundtrip(51);await roundtrip(24)
  const y=await position(24)
  await row(24).tap();await tap('take');await ok('run.s.selectedUid===24&&!star(24).stored')
  await tap('box');assert(Math.abs(await position(25)-y)<=1)
  await row(25).tap()
  const prior=await ev('JSON.stringify(run)')
  await ev("Storage.prototype.setItem=()=>{throw Error('quota')}")
  await tap('take');await ok('page==="detail"&&el("warn").textContent.length>0')
  assert.equal(await ev('JSON.stringify(run)'),prior)
  await p.reload();await ok('star(25).stored&&run.s.selectedUid===24')
 }
 console.log('PASS',width,height,motion,fixture)
 await p.close()
 }}
 assert.deepEqual(errors,[]);console.log('PASS no page errors or external HTTP requests')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
