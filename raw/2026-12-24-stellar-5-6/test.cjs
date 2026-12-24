const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const file=f=>require('node:url').pathToFileURL(process.cwd()+'/'+f).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[390,844],[320,568],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(3500)
 const errs=[]
 p.on('pageerror',e=>{console.log(e.message);errs.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errs.push(r.url())})
 const tap=s=>p.locator(s).first().tap()
 const count=async(s,n)=>assert.equal(await p.locator(s).count(),n)
 const shot=async name=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(width===390)await p.screenshot({path:name+'.png'})}
 const tile=i=>'[data-i="'+i+'"]'
 const center=async i=>p.locator(tile(i)).evaluate(el=>{el.scrollIntoView({block:'center'});return el.getBoundingClientRect().top})
 const drift=async(old)=>{
 await p.goto(file(old?'../2026-12-24-stellar-5-5/together.html':'catalog.html')+(old?'':'#n2'))
 const y=await center(36)
 await tap(tile(36));await tap('#set')
 await p.getByText(/도감 목록으로/).first().tap()
 return Math.round((await p.locator(tile(36)).boundingBox()).y-y)
 }
 console.log(width,'37번 목표 설정 후 세로 이동(px) · 5-5',await drift(true),'5-6',await drift(false))
 await tap('#end');await Promise.all([p.waitForEvent('load'),p.getByText('47종',{exact:true}).tap()])
 await count('.tile',50);await count('#goal',0)
 await shot('late')
 await tap('.jump summary');await p.locator('.skip').nth(3).tap()
 await count('[data-i="30"].focused',1)
 const f=j=>p.locator('.filters button').nth(j).tap()
 await f(2);await count('.tile',3);await shot('missing')
 await tap(tile(36));await tap('#set');await tap('#back');await count('.focused[data-i="36"]',1)
 await tap('#goal');await tap('#preview');await tap('#meet');await tap('#listBack')
 await count('.tile',2);await count('[data-i="49"].focused',1)
 await f(0);await tap(tile(1));await count('.who',4)
 for(const id of ['night','moon','dawn','mist']){
 await tap('[data-uid="'+id+'"]')
 assert.equal(await p.evaluate(()=>state.last),id)
 if(width===390&&id==='moon'){await tap('.game');await p.waitForFunction(()=>state.plays.moon===0)}
 await tap('#listBack');await tap(tile(1))
 }
 await shot('four');await tap('#back');await f(4);await count('.tile',1);await tap('.tile');await count('.who',0)
 await tap('#end');await Promise.all([p.waitForEvent('load'),p.getByText('50종',{exact:true}).tap()])
 await f(2);await count('.tile',0);await shot('complete')
 await f(1);await count('.tile',50)
 for(const i of [0,12,28,36,49]){
 const before=await center(i)
 await tap(tile(i));await tap('#back')
 const after=(await p.locator(tile(i)).boundingBox()).y
 assert.ok(Math.abs(before-after)<2,[width,i,before,after].join())
 }
 await tap('#album');await tap('.entry');await tap('#next');await count('.journal-postcard',1)
 assert.deepEqual(errs,[])
 console.log(width,height,'통과 · 47종 미발견 3→2, 움브라 4마리, 배웅, 완성, 위치 5곳, 엽서')
 await p.close()
 }
 }finally{await b.close()}
})()
