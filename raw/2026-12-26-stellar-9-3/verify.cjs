const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'}),errors=[]
try{
for(const [width,height,mode] of [[390,844,''],[320,568,'hint'],[375,667,'quiet'],[430,932,'nap'],[360,740,'ready']]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:mode==='nap'?'reduce':'no-preference'})
 p.setDefaultTimeout(4500)
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=a=>p.locator('[data-a="'+a+'"]').first().tap()
 const shot=f=>p.screenshot({path:f+'.png'})
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&area.scrollWidth<=area.clientWidth&&area.scrollHeight<=area.clientHeight+1))
 const status=()=>p.evaluate(()=>[r.book,goal(),r.s.selectedUid,el('shelf')?.scrollTop??r.scroll])
 // Advance only the proposal's active viewing clock, at one-second intervals.
 const advance=n=>p.evaluate(seconds=>{for(let i=0;i<seconds;i++){stamp=Date.now()-1000;sceneTick()}},n)
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+'#'+mode)
 await check()
 if(!mode)await shot('390')
 if(mode==='hint'){await click('random');await click('backFree')}
 else assert.equal(await p.locator('[data-a=random]').count(),0)
 await click('book');await check()
 await click('random');await click('backFree')
 assert.equal(await p.locator('#shelf button').count(),50)
 await click('pick:rainbow');await click('pin')
 const pinned=await status()
 assert.deepEqual(pinned.slice(0,3),['rainbow','rainbow',3]);assert(pinned[3]>2000)
 await click('recipe');await check();if(!mode)await shot('recipe')
 await click('book');assert.deepEqual(await status(),pinned)
 if(mode==='quiet'){
  await advance(300);assert.deepEqual(await status(),pinned)
  assert.equal(await p.evaluate(()=>r.game||r.past||null),null)
  await click('home');await check();await shot('quiet')
 }else{
  if(mode==='ready'){
   await advance(35);assert.equal(await p.evaluate(()=>r.game||null),null)
   await click('home');await click('claim');await click('home');await click('goal')
   await advance(10);assert.equal(await p.evaluate(()=>r.game||null),null)
   await advance(9)
  }
  if(mode!=='ready')await advance(19)
  assert.deepEqual(await p.evaluate(()=>[playing(),r.game.kind,r.game.ids]),[true,mode==='nap'?'nap':'play',[1,3]])
  assert.deepEqual(await status(),pinned)
  if(!mode)await shot('clue')
  if(mode==='hint')await shot('320-book')
  await p.locator('#sceneLine').tap();await check()
  await p.waitForTimeout(350)
  if(!mode)await shot('play')
  if(mode==='hint')await shot('320')
  if(mode==='nap')await shot('nap')
  if(mode==='ready'){
   await click('box');await click('visit:2');await click('choose');await click('out:3');await click('swap')
   assert.equal(await p.evaluate(()=>r.past||r.game||null),null)
   await advance(19);assert.deepEqual(await p.evaluate(()=>r.game.ids),[1,2])
   await advance(13);assert.deepEqual(await p.evaluate(()=>r.past.ids),[1,2])
   await click('goal');assert.deepEqual(await status(),[pinned[0],pinned[1],2,pinned[3]])
   console.log(mode,'귀환, 중단 뒤 교대와 새 놀이 OK');await p.close();continue
  }
  await advance(13)
  assert.deepEqual(await p.evaluate(()=>r.past.ids),[1,3])
  await click('memory');if(!mode)await shot('memory')
  await click('book');assert.deepEqual(await status(),pinned)
  await advance(87);assert.equal(await p.evaluate(()=>r.game.lead),3)
  await advance(183);assert.deepEqual(await status(),pinned)
  assert.deepEqual(await p.evaluate(()=>[r.past.lead,r.events.filter(z=>z[1].startsWith('완료')).length]),[1,3])
  console.log(mode||'default','300초 이상 완료',await p.evaluate(()=>r.events.filter(z=>z[1].startsWith('완료')).length))
  await click('home')
 }
 await click('goal');assert.deepEqual(await status(),pinned)
 await click('pick:crumb');assert.equal((await status())[1],'rainbow')
 await click('home');await click('goal');assert.deepEqual(await status(),pinned)
 await p.reload();await click('book');assert.deepEqual(await status(),pinned)
 await click('pick:ribbon');await click('recipe');assert.equal(await p.locator('[data-a=make]').count(),0)
 await click('book');await click('home');await click('goal')
 await click('recipe');await click('make');await click('visit:4')
 assert.deepEqual(await p.evaluate(()=>[find(4).id,find(4).stored,r.s.materials.essence.spark,r.s.selectedUid,goal()]),['rainbow',true,0,3,'rainbow'])
 await click('box');await click('book');await click('pin');assert.equal((await status())[1],null);await click('random');await click('birth');await click('visit:5')
 assert.equal(await p.evaluate(()=>all().length),5)
 console.log(width,mode||'default',pinned,'복귀, 조합 및 무료 만남 OK')
 await p.close()
}
assert.deepEqual(errors,[]);console.log('page errors 0')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
