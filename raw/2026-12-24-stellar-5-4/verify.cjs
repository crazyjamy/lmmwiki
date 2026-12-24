const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/album.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [v,width,height] of [[1,390,844],[2,320,568],[3,360,640],[4,820,1024]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:v===3?'reduce':'no-preference'})
  const err=[]
  p.setDefaultTimeout(2500)
  p.on('pageerror',e=>{console.log(e.message);err.push(e.message)})
  p.on('request',r=>{if(/^https?:/.test(r.url()))err.push(r.url())})
  const shot=name=>p.screenshot({path:name+'.png'})
  const check=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.clock.install()
  await p.goto(url+'#'+v)
  if(v===1)await shot('letter')
  assert.equal(await p.locator('.journal-postcard').count(),1)
  assert.equal(await p.locator('#next').count(),v%2)
  await check()
  if(v===2)await shot('plain')
  assert.equal(await p.locator('.postcard-about').count(),0)
  assert.ok(await p.evaluate(()=>{
   const a=cards[0],same={...cards[2],base:a.base}
   return !partner(a,[a])&&!partner(a,[same])&&!partner(a,[cards[1]])&&partner(a,[same,cards[2]])===cards[2]
  }))
  if(v%2)await p.tap('#next')
  else{
   await p.tap('#album')
   assert.equal(await p.locator('.entry').count(),4)
   await p.locator('.entry').nth(v===2?2:0).tap()
  }
  assert.ok(await p.evaluate(()=>events.filter(x=>['목록','이어 읽기'].includes(x.type)).length===1))
  if(v===1)await shot('other')
  await p.tap('#book');await check()
  assert.equal(await p.locator('.tile').count(),50)
  if(v===1)await shot('book')
  await p.locator('.tile').nth(2).tap()
  assert.match(await p.innerText('.box'),/로제타/)
  if(v===1)await shot('hint')
  await p.locator('.wide').first().tap()
  await p.locator('.tile').last().tap()
  await p.locator('.wide').last().tap()
  await check()
  if(v===4)await p.clock.fastForward(301000)
  else await p.tap('#end')
  await p.fill('textarea','<b>관찰</b>')
  await p.tap('.gold')
  assert.match(await p.innerText('pre:first-child'),/서로 다른 엽서 2장[\s\S]*로제타[\s\S]*2종[\s\S]*<b>관찰<\/b>/)
  await p.tap('.gold')
  assert.equal(await p.locator('#next').count(),1-v%2)
  assert.equal(await p.evaluate(()=>events.length),1)
  await p.tap('#end');await p.tap('.gold')
  assert.match(await p.innerText('pre:first-child'),/미발견 단서　없음/)
  assert.deepEqual(err,[])
  console.log(v,width,height,'통과 · 외부 요청과 페이지 오류 0건')
  await p.close()
 }
 }finally{await b.close()}
})()
