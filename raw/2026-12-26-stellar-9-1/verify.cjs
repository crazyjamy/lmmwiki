const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'}),errors=[]
try{
for(const [width,height,mode] of [[390,844,'same'],[320,568,'new'],[430,932,'before'],[375,667,'']]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4000)
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=a=>p.locator('[data-a="'+a+'"]').first().tap()
 const shot=f=>p.screenshot({path:f+'.png'})
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&area.scrollWidth<=area.clientWidth))
 const state=()=>p.evaluate(()=>[count(),r.s.selectedUid,all().map(d=>[d.uid,d.id,d.stored,pub.goldProduction(r.s,d).paused])])
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+'#'+mode)
 await check()
 if(mode==='new')await shot('small')
 if(mode!=='before'){
 assert.deepEqual(await state(),[1,1,[[1,'crumb',false,false]]])
 await click('star:1');await p.waitForTimeout(220);assert(await p.evaluate(()=>!!r.memory[1]))
 await click('birth');await p.reload();await click('visit:2')
 await click('pet')
 }
 await click('birth');await p.waitForSelector('[data-a="visit:3"]')
 const start=await state()
 assert.equal(start[2].length,3);assert.equal(start[1],2)
 if(mode)assert.equal(start[0],mode==='new'?3:2)
 assert.deepEqual(start[2].map(x=>x.slice(2)),[[false,false],[false,false],[true,true]])
 await check();if(mode==='same')await shot('same');if(mode==='new')await shot('320')
 if(mode==='before'){await click('home');await click('box')}
 await click('visit:3');await click('wave');await p.waitForTimeout(350)
 if(mode==='same')await shot('wave')
 assert.deepEqual(await state(),start)
 await click('choose');await click('out:2');if(mode==='same')await shot('swap')
 await click('detail');assert.deepEqual(await state(),start)
 await click('box');await click('book')
 assert.equal(await p.locator('.grid button').count(),50)
 await p.locator('.grid button').nth(36).tap()
 const scroll=await p.evaluate(()=>[r.book,area.scrollTop]);assert(scroll[1]>0)
 await click('box');await click('book');assert.deepEqual(await p.evaluate(()=>[r.book,area.scrollTop]),scroll)
 await click('pick:'+start[2][2][1]);await click('visit:3');await click('choose');await click('out:2');await click('swap')
 await p.reload()
 const end=await state()
 assert.deepEqual(end,[start[0],3,start[2].map(([uid,id])=>[uid,id,uid===2,uid===2])])
 assert(await p.evaluate(()=>r.memory[3].includes('마주')));await check();if(width===430)await shot('430')
 await click('box');await click('visit:2');await click('choose');await click('out:3');await click('swap');assert.deepEqual(await state(),start)
 if(mode==='same'){
 await p.clock.install();await p.clock.fastForward(65000)
 await click('gold');assert(await p.evaluate(()=>r.s.gold>60))
 await click('lab');await click('mode:new');await p.waitForFunction(()=>mode==='new')
 assert.equal((await state())[2].length,1)
 await click('lab');await click('mode:same');await p.waitForFunction(()=>mode==='same')
 assert.deepEqual(await state(),start)
 }
 console.log(width,mode||'free',JSON.stringify(start),'→',JSON.stringify(end),'OK')
 await p.close()
}
assert.deepEqual(errors,[]);console.log('page errors 0')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
