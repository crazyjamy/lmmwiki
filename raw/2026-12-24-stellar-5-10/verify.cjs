const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/memories.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([[390,844],[320,568],[430,932]].map(async ([width,height])=>{
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 p.setDefaultTimeout(5000)
 await p.goto(url)
 const tap=s=>p.tap(s),select=i=>tap('[data-id="'+i+'"]')
 const shot=async n=>{
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(width===390)await p.screenshot({path:n+'.png'})
 }
 assert.deepEqual(await p.evaluate(()=>{
  const counts=[0,0]
  function visit(path){
   const {live,history}=compute(JSON.parse(JSON.stringify(path)))
   const ids=[...live,...history.map(e=>e.other)].map(d=>d.id)
   if(new Set(ids).size!==4||ids.length!==4)throw Error('중복')
   for(const d of [...live,...history.map(e=>e.other)]){
    const src=seed.find(x=>x.id===d.id)
    if(src.name!==d.name||src.play!==d.play)throw Error('주인 변경')
   }
   if(live.length===1)counts[live[0].lv-5]++
   else for(const a of live)for(const o of live)if(a!==o)visit([...path,[a.id,o.id]])
  }
  visit([]);return counts
 }),[48,96])
 await shot('four')
 await select(10);await select(2);await tap('#cancel')
 await select(10);await select(2);await tap('#swap');await shot('preview');await tap('#confirm')
 const merge=async(k,o)=>{await select(k);await select(o);await tap('#confirm')}
 await merge(11,2);await merge(12,11)
 await p.reload()
 assert.equal(await p.innerText('.note'),'놀이 기록 없음')
 assert.match(await p.innerText('#sky'),/Lv.6/)
 await tap('#album');await shot('archive')
 assert.deepEqual(await p.locator('.record').evaluateAll(x=>x.map(b=>+b.dataset.owner)),[10,2,11])
 for(const n of [10,2,11]){
  await tap('[data-owner="'+n+'"]')
  assert.equal(await p.getAttribute('.star','data-id'),String(n))
  await tap('#again');await tap('#close')
 }
 await tap('#back');await tap('#undo');await tap('#undo')
 await select(11);await select(12);assert.match(await p.innerText('.future'),/한 마리 더/);await shot('choice');await tap('#confirm');await merge(2,11)
 assert.match(await p.innerText('#sky'),/Lv.5/)
 await tap('#compare');await shot('compare');await tap('#back');await tap('#album')
 assert.ok(await p.isDisabled('[data-owner="12"]'))
 p.once('dialog',d=>d.accept());await tap('#reset')
 assert.equal(await p.locator('.star').count(),4)
 assert.deepEqual(errors,[])
 console.log(width,height,'통과 · 선택 교체와 취소, 연속 합치기와 복원, 세 장면, 두 쌍 합치기, 기록 없는 친구, 초기화')
 await p.close()
 }))
 }finally{await b.close()}
})()
