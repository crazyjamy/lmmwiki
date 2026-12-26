const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),errors=[]
 try{
 for(const [width,height,path] of [[390,844,'copy'],[390,844,'final'],[320,568,'both'],[430,932,'full'],[375,667,'random']]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(5000)
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const tap=a=>p.locator('[data-a="'+a+'"]').first().tap()
 const snap=f=>p.screenshot({path:f+'.png'})
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&area.scrollWidth<=area.clientWidth&&area.scrollHeight<=area.clientHeight+1))
 const state=()=>p.evaluate(()=>[count(),all().length,grown(),room().length,box().length,r.s.selectedUid,pub.remainingSpecies(r.s).length])
 const data=()=>p.evaluate(()=>JSON.stringify([r.s,r.memory,r.album]))
 const recipe=async()=>{await tap('goal');await tap('make')}
 const meet=async()=>{await tap('random');await tap('birth')}
 const result=async uid=>{await p.locator('[data-a="visit:'+uid+'"]').first().waitFor();await check();assert.equal(await p.evaluate(()=>r.page),'result')}
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+(['full','random'].includes(path)?'#'+path:''))
 await check()
 if(path==='full'){
  const before=await data()
  assert.deepEqual(await state(),[49,76,0,6,70,3,50])
  for(const action of [recipe,meet]){await action();assert.equal(await p.evaluate(()=>r.page),'blocked');assert.equal(await data(),before);await tap('home')}
  console.log('full 6+70, 두 경로 모두 차감 없음 OK');await p.close();continue
 }
 assert.deepEqual(await state(),[49,49,0,6,43,3,50])
 const base=await p.evaluate(()=>r.s.materials)
 if(path==='copy')await snap('390')
 if(path==='random'){
  await meet();await result(50);await p.reload()
  const id=await p.evaluate(()=>find(50).id)
  assert.equal((await state())[0],id==='rainbow'?50:49)
  assert.deepEqual(await p.evaluate(()=>r.s.materials),base)
  console.log('random',id,await state(),'OK');await p.close();continue
 }
 if(path!=='final'){
  await meet();await p.reload();await result(50)
  assert.deepEqual(await state(),[49,50,0,6,44,3,50])
  assert.equal(await p.evaluate(()=>find(50).id),'pink')
  assert.equal(await p.locator('.orbit .lit').count(),49)
  assert.deepEqual(await p.evaluate(()=>r.s.materials),base)
  if(path==='copy')await snap('copy')
  await tap('visit:50');await tap('wave');await tap('choose');await tap('out:1');await tap('swap')
  assert.deepEqual(await state(),[49,50,0,6,44,50,50])
  await check()
  const before=await data()
  await tap('pairs');await tap('home');assert.equal(await data(),before)
  await tap('pairs');await tap('preview:3');await tap('reverse')
  if(path==='copy')await snap('preview')
  assert.deepEqual(await p.evaluate(()=>[r.keep,r.other]),[3,50])
  await tap('cancel');await p.reload();assert.equal(await data(),before)
  if(path==='copy'){
   await tap('pairs');await tap('preview:3');await tap('reverse');await tap('merge');await p.reload()
   assert.deepEqual(await state(),[49,49,0,5,44,3,50]);assert.equal(await p.evaluate(()=>pub.level(find(3).xp)),4)
   assert.equal(await p.evaluate(()=>!!find(50)),false)
   console.log('copy 취소 전후 동일, 별도 실행 #3 Lv.4 OK');await p.close();continue
  }
 }
 const uid=path==='both'?51:50
 await tap('goal');if(path==='final')await snap('recipe')
 await tap('book');assert.equal(await p.locator('#shelf button').count(),50)
 assert.deepEqual(await p.evaluate(()=>r.s.materials),base)
 await tap('recipe');await tap('make');await p.reload();await result(uid)
 assert.equal(await p.locator('.orbit .lit').count(),50)
 assert.deepEqual(await state(),[50,uid,0,6,uid-6,uid===50?3:50,50])
 const cost=structuredClone(base);cost.group.dream--;cost.rarity.rare--;cost.essence.spark-=5
 assert.deepEqual(await p.evaluate(()=>r.s.materials),cost)
 assert.equal(await p.evaluate(()=>pub.finishMix(r.s)),null)
 await p.waitForTimeout(1500);await snap(path==='both'?'320':'final')
 await tap('visit:'+uid);await tap('wave');await tap('box');await tap('book');await tap('visit:'+uid)
 assert.equal(await p.evaluate(()=>r.seen),uid)
 await tap('choose');await tap('out:4');await tap('swap');await tap('album');await tap('visit:'+uid);await p.reload()
 assert.equal((await state())[5],uid)
 await meet();await result(uid+1)
 assert.deepEqual((await state()).slice(0,3),[50,uid+1,0])
 await tap('home');await tap('album');assert.equal(await p.evaluate(()=>r.album.uid),uid)
 await tap('book');await tap('pick:rainbow');await tap('recipe');assert.equal(await p.locator('[data-a=make]').count(),0)
 assert.deepEqual(await p.evaluate(()=>r.s.materials),cost)
 if(path==='final'){
   await tap('book');await tap('home');await tap('album');await snap('album')
   // Force a second Prism only in this test to verify the first one's identity.
   await p.evaluate(()=>{const n=structuredClone(r);if(!pub.mix(n.s,{},Date.now(),()=>.999).ok)throw Error("추가 만남 실패");n.page="wait";commit(n)})
   await result(52);await tap('visit:52');await tap('choose');await tap('out:1');await tap('swap')
   await tap('pairs');await tap('preview:50');await tap('merge');await p.reload()
   assert.deepEqual(await p.evaluate(()=>[r.album.uid,!!find(50),find(52).id,count(),grown()]),[50,false,'rainbow',50,0])
   await tap('album');assert.equal(await p.locator('[data-a^="visit:"]').count(),0)
   assert.match(await p.locator('section').innerText(),/따로 만날 수는 없어요/)
   console.log('기념 기록 #50 유지 · #52로 대체하지 않음 OK')
  }
  console.log(path,'프리즘성 #'+uid,'검사 종료 상태',await state(),'OK')
 await p.close()
 }
 assert.deepEqual(errors,[]);console.log('page errors 0')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
