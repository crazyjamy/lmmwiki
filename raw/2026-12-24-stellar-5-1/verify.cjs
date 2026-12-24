const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{await Promise.all([[320,568],[390,844],[820,1024]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:width===820?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>{console.log(String(e));errors.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 p.on('dialog',d=>d.accept());p.setDefaultTimeout(3000)
 const tap=async id=>{try{await p.tap('#'+id)}catch(e){console.log(id,(await p.innerText('body')).slice(-160));throw e}}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar-51-find-v1')))
 const check=async()=>{assert.deepEqual(errors,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&(!document.querySelector('dialog').open||document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth)))}
 const shot=k=>p.screenshot({path:width+'-'+k+'.png'})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/find-5-1.html').href)
 for(const n of [3,20,50])for(const moa of [0,1]){
 await tap('config');await p.selectOption('#scale',String(n));await p.selectOption('#fairy',String(moa));await tap('reset');await check()
 if(n===50&&!moa)await shot('home')
 await tap('findStar');await tap('known');await check();if(n===20&&moa)await shot('known')
 await p.fill('#findtext','구름 그리기');assert.equal(await p.locator('#results .item').count(),1)
 await tap('pick3');assert.equal((await state()).s.selectedUid,3)
 const before=await state()
 await tap(moa?'moa':'coins2')
 if(!moa){assert.equal(await p.locator('#allgold').count(),0);assert.equal(await p.locator('#body .item').first().getAttribute('id'),'gold3');if(n===50)await shot('single')}
 await check();await tap(moa?'allgold':'gold3')
 const paid=await state();assert(paid.s.gold>before.s.gold);assert.equal(paid.s.selectedUid,3)
 await tap(moa?'moa':'coins2');assert.equal(await p.locator('#body .item').count(),moa?0:n-2)
 await tap('back');await tap('travel');await tap('receive');await tap('letters')
 assert.equal(await p.locator('.journal-postcard').count(),2)
 await check()
 if(n===20&&moa)await shot('letters')
 await tap('moreFriends');await tap('away');await check();assert.equal(await p.locator('#results .item').count(),1);await tap('back')
 assert.equal((await state()).s.selectedUid,3)
 }
 await tap('findStar');await tap('known');const before=await state();await tap('blind');await check()
 await p.waitForTimeout(1400);await shot('blind');await tap('again');await tap('unsure');await tap('back')
 assert.deepEqual(await state(),before)
 await tap('play');await tap('roll');await tap('back');await p.reload();await tap('config');await tap('blind');await tap('left')
 assert((await p.innerText('#body')).includes('같은 놀이'));await tap('back');await check()
 assert.equal((await state()).s.selectedUid,3)
 console.log(width,height,'PASS 6 settings, search, scope, receipt, unchanged memory on replay, same-play control')
 await p.close()
}))}finally{await b.close()}
})()
