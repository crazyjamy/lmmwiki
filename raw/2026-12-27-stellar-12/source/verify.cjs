const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=process.argv[2]||'http://127.0.0.1:8213/'
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{await Promise.all([[320,568,'en'],[390,844,'ko'],[1280,900,'en']].map(async ([width,height,lang])=>{
 const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:true,locale:lang})
 p.setDefaultTimeout(18000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort())
 await p.goto(url,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#beginPlaying');await p.tap('#beginPlaying');await p.waitForTimeout(700)
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
 const init=await read()
 init.dusts[0].nickname='Blue & Moon!'
 await p.evaluate(([s,lang])=>{
  const pref=JSON.parse(localStorage.getItem('tiny-dust-settings-v1'))
  pref.language=lang
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify(pref))
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s))
 },[init,lang])
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800)
 const birth=async(group,essence)=>{
  await p.tap('#glowTrigger')
  for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
  await p.tap('#summon');await p.waitForSelector('#welcome');await p.waitForTimeout(600)
 }
 await birth('pop','spark')
 await p.tap('#modal .close');await p.waitForTimeout(550)
 await birth('daily','moon')
 await p.waitForTimeout(1000)
 await p.screenshot({path:'/tmp/st12-'+width+'.png'})
 console.log(width,await p.locator('#modal').innerText())
 await p.tap('[data-guest="1"]')
 await p.waitForTimeout(300)
 const reply=await p.innerText('.welcome-summary [role="status"]')
 assert.ok(reply.includes('Blue & Moon!'),reply)
 if(lang==='en')assert.ok(!/[가-힣]/.test(await p.innerText('#modal')))
 const pos=await p.locator('#welcome').boundingBox()
 assert.ok(pos.y+pos.height<=height,'primary below viewport')
 await p.tap('.welcome-later');await p.waitForTimeout(550)
 const pre=(await read()).dusts
 assert.equal(pre[2].stored,true)
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800)
 assert.deepEqual((await read()).dusts.map(d=>[d.uid,d.stored]),pre.map(d=>[d.uid,d.stored]))
 if(width===390){
  await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1000)
  if(await p.locator('#modal .close').isVisible())await p.tap('#modal .close')
  await p.waitForTimeout(600)
  await birth('daily','moon')
  assert.equal(await p.locator('#modal .dev-toolbar').count(),1)
  await p.tap('#modal [data-dev-scenes]');await p.waitForTimeout(500)
  await p.locator('#practiceMode').evaluate(el=>el.click())
  await p.waitForFunction(()=>!sessionStorage.getItem('dustgame-practice-mode'))
  await p.waitForTimeout(1250)
  assert.deepEqual((await read()).dusts.map(d=>[d.uid,d.stored]),pre.map(d=>[d.uid,d.stored]))
  console.log('DEV PASS')
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS')
 }))}finally{await b.close()}
})()
