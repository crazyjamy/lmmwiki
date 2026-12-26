const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href)
 for(const a of ['book','pick:rainbow','pin'])await p.locator('[data-a="'+a+'"]').tap()
 const state=()=>p.evaluate(()=>[goal(),r.book,el('shelf').scrollTop,r.s.selectedUid])
 const before=await state()
 await p.waitForFunction(()=>playing(),null,{timeout:35000})
 assert.deepEqual(await state(),before)
 await p.locator('#sceneLine').tap()
 await p.waitForFunction(()=>r.past&&!playing(),null,{timeout:22000})
 await p.locator('[data-a="goal"]').tap()
 assert.deepEqual(await state(),before)
 assert.deepEqual(errors,[])
 console.log('실시간 자동 관찰',before,await p.evaluate(()=>r.events))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
