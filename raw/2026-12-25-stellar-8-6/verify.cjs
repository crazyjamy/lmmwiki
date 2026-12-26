const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[390,844],[320,568],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[],overflow=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(2000)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const ev=js=>p.evaluate(js),shot=path=>p.screenshot({path:path+'.png'})
 async function go(...ids){for(const id of ids){
  await p.tap(id.startsWith('#')?id:'[data-act="'+id+'"]')
  if(await ev('document.body.scrollWidth>innerWidth||document.body.scrollHeight>innerHeight||$("sheet").scrollWidth>$("sheet").clientWidth'))overflow.push(id)
 }}
 await shot(width);await go('receive')
 if(width===390)await shot('return')
 const before=await ev('JSON.stringify(r.s)')
 await go('echo');if(width===390)await shot('echo')
 await go('#back','#album');if(width===390)await shot('album')
 await go('#back','#history','entry-1','#back')
 assert.equal(await ev('JSON.stringify(r.s)'),before)
 await go('send','random-3','wait','receive')
 assert.ok(await ev('!r.log[0].echo&&!r.log[0].card'))
 await go('#settings','mode-mixed','switch-2','receive');await p.reload()
 assert.ok(await ev('r.authors["soot:window"].uid===2&&queue().length===1'))
 if(width===320)await shot('one')
 await go('switch-3','midnight','receive')
 assert.ok(await ev('!r.log[0].card&&r.log[0].sky==="도마뱀자리"'))
 await go('#settings','mode-seoul','midnight','receive','#sky')
 if(width===390)await shot('sky')
 assert.ok(await ev('pub.completedPostcards(r.s,M.day(r.now))[0].sender==="달이"'))
 console.log(width,errors,overflow)
 assert.deepEqual(errors,[]);assert.deepEqual(overflow,[])
 await p.close()
 }
 }finally{await b.close()}
})()
