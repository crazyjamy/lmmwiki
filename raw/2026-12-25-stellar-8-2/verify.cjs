const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.setDefaultTimeout(2500)
  await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
  const tap=sel=>p.tap(sel),go=id=>tap('[data-do="'+id+'"]'),ev=js=>p.evaluate(js),shot=path=>p.screenshot({path:path+'.png'})
  await shot(width);await tap('[data-hi="2"]');assert.ok((await ev('document.getElementById("status").textContent')).includes('솔라'));await tap('[data-fav="2"]');assert.equal(await ev('fav'),2);await tap('[data-fav="3"]')
  await go('stay');await go('choose');await go(2)
  if(width===390)await shot('review')
  await go('choose');await go(3);await go('commit')
  assert.ok(await ev('out.result.dust.uid===3&&fav===3'))
  await go('record');if(width===390)await shot('record');await tap('#back')
  await go('reset');await tap('#settings');await tap('#storage');await tap('#pod');await tap('[data-lv="25"]');await tap('#back')
  await go('choose');await go(2)
  if(width===320)await shot('swap')
  await tap('#more');if(width===390)await shot('income');await tap('#back')
  await go('commit')
  assert.ok(await ev('out.s.selectedUid===1&&fav===3&&!by(out.s,3)&&out.result.dust.xp===10'))
  if(width===390)await shot('end')
  const issues=await ev(`(()=>{
   const issues=[]
   for(lv of [1,5,25])for(stored of [false,true])for(pod of [false,true]){
    reset()
    for(const k of base.ids.slice(0,lv===1?1:2)){
     for(phase of ['start','stay','choose','review','done']){
      keep=k
      if(phase==='done')out=combine(base,k)
      draw()
      if(document.body.scrollHeight>innerHeight||document.body.scrollWidth>innerWidth||$('sky').getBoundingClientRect().height<$('sky').scrollHeight-1)issues.push([lv,stored,pod,k,phase,document.body.scrollHeight])
     }
    }
   }
   return issues
  })()`)
  console.log(width,JSON.stringify(issues),errors);assert.deepEqual(issues,[])
  assert.deepEqual(errors,[])
  await p.close()
 }
 }finally{await b.close()}
})()
