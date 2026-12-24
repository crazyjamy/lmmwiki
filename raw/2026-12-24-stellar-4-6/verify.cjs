const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/sky-4-6.html').href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
console.log(b.version())
for(const [width,height,reducedMotion] of [[320,568,'reduce'],[390,844,'no-preference'],[360,740,'no-preference'],[820,900,'no-preference']]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion})
 p.setDefaultTimeout(6000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push('network')})
 const tap=s=>p.locator(s).tap(),tab=i=>p.locator('nav button').nth(i).tap(),game=()=>p.evaluate(()=>JSON.stringify(state.game)),count=()=>p.evaluate(()=>state.mem.length)
 const capture=async n=>{if([320,390].includes(width))await p.screenshot({path:width+'-'+n+'.png'})}
 const size=async()=>assert.deepEqual(await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]),[width,height])
 await p.goto(url);await size()
 await p.evaluate(()=>localStorage.setItem('tiny-dust-club-v1','unmodified'))
 const start=await game()
 await capture('library')
 assert(await p.isDisabled('[data-n="1"]'))
 await tap('[data-n="0"]');await capture('story');await tap('#alone');assert.equal(await count(),0)
 for(const uid of [10,2,11,10]){
 await tap('[data-n="0"]');await tap('#body [data-pal="'+uid+'"]')
 assert.equal(await game(),start);await size()
 if(uid===10){await p.waitForTimeout(1000);await capture('echo')}
 await tap('#return')
 }
 assert.equal(await count(),3)
 await p.reload();await tab(1);await p.locator('#display .echo').waitFor()
 assert.match(await p.innerText('#display'),/밤이/)
 await tab(2);await tap('#merge');await tap('#cancel')
 assert.equal(await p.evaluate(()=>state.gone),0)
 for(const k of [2,10]){
 await tap('#merge');await tap('#body [data-pal="'+k+'"]')
 await p.selectOption('#filter',String(12-k));assert.equal(await p.locator('[data-entry]').count(),1)
 await tap('[data-entry="0"]');await tap('#replay');await capture('archive');await tap('#close')
 await tab(0);await tap('[data-n="0"]');assert.equal(await p.locator('#body [data-pal="'+(12-k)+'"]').count(),0)
 await tap('#close');await p.reload();assert.equal(await p.evaluate(()=>state.gone),12-k)
 assert.equal(await game(),start);await tab(2);await tap('#merge')
 }
 await tab(0)
 for(const id of ['Cas','Cru']){
 await p.selectOption('#books',id);await size();await tap('#gain')
 assert.equal(await p.evaluate(()=>progress(id).cardReady),true)
 await tap('#readNow');await tap('#alone');await tap('#postcard');await capture('postcard');await tap('#close')
 await tap('#postcard');await tap('#close');assert.equal(await count(),3)
 }
 assert.equal(await p.evaluate(()=>M.completedPostcards(state.game,M.day).length),2)
 await p.selectOption('#books','Ori')
 for(let i=0;i<4;i++){await tap('#gain');await tap('#close')}
 for(const id of ['Ori','Cas','Cru']){
 await p.selectOption('#books',id)
 for(let i=0;i<5;i++){
 await tap('[data-n="'+i+'"]');await tap('#body [data-pal="2"]')
 assert.equal(await p.locator('#display .echo').count(),1);await size()
 if(reducedMotion==='reduce')assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
 await tap('#return')
 }}
 assert.equal(await count(),17)
 await tap('#help');await tap('#clear');await tap('#clear');await p.reload()
 assert.equal(await count(),0);assert.equal(await game(),start)
 assert.equal(await p.evaluate(()=>localStorage.getItem('tiny-dust-club-v1')),'unmodified')
 assert.deepEqual(errors,[])
 console.log(width,height,reducedMotion,'OK 15 chapters, 3 readers, 2 merge directions, 3 unlocked cards, restore and reset')
 await p.close()
}
}finally{await b.close()}
})()
