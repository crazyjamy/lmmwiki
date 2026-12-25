const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[390,844],[320,568],[430,932]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.setDefaultTimeout(3000)
  await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
  const ev=code=>p.evaluate(code),shot=path=>p.screenshot({path:path+'.png'})
  async function go(...ids){for(const id of ids)await p.tap(id.startsWith('#')?id:'[data-a="'+id+'"]')}
  await shot(width);await go('#read');if(width===390){await p.waitForTimeout(700);await shot('buttons')}
  await go('#return','credit','post');if(width===390)await shot('post')
  await go('#back','#chapters','open-Ori-4')
  assert.ok(await ev('prog().sender==="솔라"&&r.uid===3&&r.mem[0].n===0&&!r.s.monthlySky.entries.Ori.finalPending'))
  await go('#history','manage','change-store','memory-3','recall-3')
  assert.ok(await ev('r.uid===0&&r.n===0'))
  await go('#history','manage','change-take','manage','confirm','change-merge','memory-3')
  if(width===320)await shot('archive')
  await go('recall-3','#pick','who-2','#read');await p.reload()
  assert.ok(await ev('r.mem.length===2&&where(3)==="합친 뒤"&&prog().sender==="솔라"'))
  await go('#config','mode-farewell','#read','#history','manage','change-depart','memory-3','manage','change-invite','memory-3','recall-3')
  assert.ok(await ev('r.uid===3&&where(3)==="하늘"&&r.mem.length===1'))
  await go('#config','mode-library','#pick')
  await p.fill('#search','#50');await go('who-50','#library')
  await p.fill('#search','남십자');await go('book-Cru','open-Cru-4','#read')
  if(width===390)await shot('south')
  assert.ok(await ev('r.mem[0].id==="Cru"&&r.mem[0].uid===50'))
  const audit=await ev(`(()=>{
   let max=0,count=0,x=0,longest='',invalid=[]
   for(const e of pub.editions)for(let i=0;i<5;i++){
    M.open(r,e.id,i);draw()
    if($('lines').innerHTML.includes('NaN')||!$('body').textContent||!$('note').textContent)invalid.push(e.id)
    let diff=document.body.scrollHeight-innerHeight
    if(diff>max){max=diff;longest=e.id+i}
    if(diff>0)count++
    x+=Number(document.body.scrollWidth>innerWidth)
   }
   return {max,count,x,longest,invalid}
  })()`)
  console.log(width,audit,errors);assert.deepEqual(errors,[]);assert.equal(audit.x,0);assert.deepEqual(audit.invalid,[])
  await p.close()
 }
 }finally{await b.close()}
})()
