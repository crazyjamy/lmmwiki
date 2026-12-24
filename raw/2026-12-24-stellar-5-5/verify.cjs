const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/together.html').href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
for(const [width,height] of [[390,844],[320,568],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 p.setDefaultTimeout(3400)
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 const tap=s=>p.locator(s).first().tap()
 const count=async(s,n)=>assert.equal(await p.locator(s).count(),n)
 const shot=async name=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(width===390)await p.screenshot({path:name+'.png'})}
 await p.goto(url)
 await count('.tile',50);await shot('book')
 assert.ok(await p.evaluate(()=>bio.length===50&&stars.every((s,i)=>bio[i].id===s.id)))
 for(const [i,n] of [50,2,48,1,0].entries()){
  await p.locator('.filters button').nth(i).tap();await count('.tile',n)
 }
 await tap('#album');await tap('.entry');await tap('#next');await count('.journal-postcard',1)
 await tap('#book');await p.locator('.filters button').nth(2).tap()
 await tap('[data-i="49"]');await tap('#set');await p.reload()
 await count('.tile',50);await tap('#goal');await tap('#preview');await tap('.plain')
 await tap('#book');await tap('[data-i="2"]');await tap('#set');await shot('goal')
 await tap('#preview');await tap('#meet');await shot('hello')
 await tap('.game');await tap('.cancel');assert.equal(await p.evaluate(()=>state.pending),null)
 if(width===390){
  await p.locator('.game').last().tap()
  await p.waitForFunction(()=>state.pending==='new2')
  await tap('#return');await p.reload();await tap('#visit')
  await p.waitForSelector('.fx');await p.waitForTimeout(2070);await shot('return')
  assert.equal(await p.innerText('h2'),'로제타')
  await tap('#return');await tap('#visit');await p.waitForTimeout(1600);await count('.fx',0)
  await tap('#book');await tap('[data-i="1"]');await tap('.gold');await tap('.game')
  await p.waitForFunction(()=>state.pending==='night')
  await p.getByText('달이',{exact:true}).first().tap();await p.locator('.game').last().tap()
  await p.waitForFunction(()=>state.pending==='moon')
  assert.deepEqual(await p.evaluate(()=>state.plays),{new2:1,night:0,moon:1})
 }
 await tap('#book');await shot('after')
 await p.locator('.filters button').nth(1).tap();await count('.tile',3)
 await tap('#end');p.once('dialog',d=>d.accept());await tap('#reset')
 await count('.tile',50);await count('#goal',0)
 assert.deepEqual(errors,[])
 console.log(width,height,'통과 · 외부 요청과 페이지 오류 0건')
 await p.close()
}
}finally{await b.close()}
})()
