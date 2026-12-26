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
 async function tap(id){
  await p.tap(id)
  if(await ev('document.body.scrollWidth>innerWidth||document.body.scrollHeight>innerHeight||$("sheet").scrollWidth>$("sheet").clientWidth'))overflow.push(id)
 }
 await shot(width)
 await tap('#hero')
 for(const day of [1,30,7])await tap('[data-day="'+day+'"]')
 for(const id of ['journal','more','info']){await tap('#'+id);if(id==='journal')await tap('#reveal');await tap('#back')}
 await tap('#settings')
 for(const n of [1,49,50,19])await tap('[data-key=n][data-val="'+n+'"]')
 for(const policy of ['five','recipe','merge','quiet','free','rotate'])await tap('[data-val="'+policy+'"]')
 await tap('[data-key=skip][data-val="7"]')
 await tap('#back')
 assert.match(await ev('$("stamp").textContent'),/쉬는 날/)
 await tap('[data-day="30"]')
 assert.equal(await ev('runs[0].days[29].visits'),23)
 assert.deepEqual(errors,[])
 assert.deepEqual(overflow,[])
 console.log(width,height,'ok')
 await p.close()
 }
 }finally{await b.close()}
})()
