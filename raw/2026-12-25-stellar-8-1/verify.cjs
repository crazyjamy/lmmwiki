const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[390,844],[320,568],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 p.setDefaultTimeout(2500)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const tap=id=>p.tap('#'+id),ev=code=>p.evaluate(code),shot=path=>p.screenshot({path:path+'.png'})
 await shot(width)
 const choose=async n=>{await tap('options');await tap('n'+n);assert.equal(await ev('unseen().length'),50-n);assert.ok(await ev('document.body.scrollHeight<=innerHeight&&document.body.scrollWidth<=innerWidth'))}
 const pick=async()=>{await tap('clue');await tap('manual');for(const k of ['group','rarity','essence'])await p.selectOption('#'+k,await ev('goalStar().'+k))}
 await choose(19);await tap('clue');await tap('pin');await p.reload()
 assert.ok(await ev('s.collectionBook.target===D[19].id'))
 await pick();assert.ok(await ev('el("start").disabled'));if(width===390)await shot('short')
 if(width===390){
  const begin=Date.now()
  await tap('send');await p.reload();await shot('trip')
  await p.waitForFunction('!el("trip").disabled',null,{timeout:24000})
  await tap('trip');await shot('return');await tap('start');await tap('start')
  await p.waitForFunction('run.fresh===1')
  assert.ok(await ev('s.sparkles===5&&s.dusts.at(-1).id===D[19].id&&unseen().length===30'))
  console.log('trip to discovery ms',Date.now()-begin)
  await shot('found')
 }else await tap('closeSheet')
 await tap('options');await tap('hard');assert.ok(await ev('unseen().length===1&&goalStar().id===D[19].id'));await pick();assert.ok(await ev('el("start").disabled'));await tap('closeSheet')
 await choose(49);await tap('info');if(width===390)await shot('week');await tap('closeSheet')
 await ev('Math.random=()=>.001')
 await tap('free');assert.ok(await ev('s.pending&&el("free").disabled'));await p.reload()
 await p.waitForFunction('run.tries===1');assert.equal(await ev('run.fresh'),0)
 if(width===320)await shot('again')
 await tap('clue');await tap('pin');await pick();await tap('start')
 await p.waitForFunction('run.tries===2')
 assert.ok(await ev('!goalStar()&&!s.collectionBook.target&&run.fresh===1&&s.dusts.at(-1).stored'))
 if(width===390)await shot('complete')
 await tap('clue');await tap('closeSheet');await choose(50);await tap('info');await tap('closeSheet')
 await choose(1);await tap('portrait');await pick();await tap('start');await p.waitForFunction('run.fresh===1')
 assert.equal(await ev('s.dusts.length'),2)
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
