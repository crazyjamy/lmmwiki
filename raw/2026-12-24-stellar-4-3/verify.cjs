const fs=require('fs'),assert=require('assert/strict')
const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height,reducedMotion] of [[320,568,'no-preference'],[390,844,'no-preference'],[390,568,'reduce'],[320,844,'no-preference'],[820,900,'no-preference']]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion})
 p.setDefaultTimeout(3000)
 const errors=[];p.on('pageerror',e=>errors.push(String(e)))
 p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push('network')})
 await p.goto(require('node:url').pathToFileURL(process.cwd()+'/space-4-3.html').href)
 const tap=async i=>{const b=await p.locator('[data-id="'+i+'"]').boundingBox();await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)}
 const click=async sel=>p.locator(sel).tap()
 const mode=i=>p.locator('nav button').nth(i).tap()
 const before=await p.evaluate(()=>JSON.stringify(s))
 const check=async()=>assert.equal(await p.evaluate(()=>JSON.stringify(s)),before)
 if(width===320&&height===568)await p.screenshot({path:'home.png'})
 for(const m of [0,1]){
 await mode(m)
 const result=await p.evaluate(()=>{
 const r=field.getBoundingClientRect()
 const out={miss:0,centers:0,direct:0,wrongDirect:0,max:0,total:0,other:0}
 for(let p of places){
 const b=q('[data-id="'+p.id+'"]').getBoundingClientRect()
 for(let x of [-12,-6,0,6,12])for(let y of [-12,-6,0,6,12]){
 let u=b.x+b.width/2+x,v=b.y+b.height/2+y,inside=field.contains(document.elementFromPoint(u,v))
 let a=inside?candidates(u-r.x,v-r.y):[]
 if(!inside)out.other++
 if(!a.includes(p.id))out.miss++
 if(!x&&!y){if(a.includes(p.id))out.centers++;if(a.length===1)out.direct++}
 if(a.length===1&&a[0]!==p.id)out.wrongDirect++
 out.max=Math.max(out.max,a.length);out.total+=a.length
 }}
 if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow')
 return out
 })
 console.log(width,height,m,result)
 assert.equal(result.centers,50);assert.equal(result.miss,0);assert.equal(result.wrongDirect,0)
 for(const id of [2,10,49,50]){
 await click('#task');await tap(id)
 if(await p.locator('dialog[open]').count()){
 await p.waitForTimeout(350);if((m===0?width===320&&height===568:width===390&&height===844)&&id===2)await p.screenshot({path:m?'near.png':'unfold.png'})
 await click('[data-pick="'+id+'"]')
 }
 assert.equal(await p.evaluate(()=>selected),id)
 await check()
 }
 }
 await mode(0);await click('#task');await click('#context');await click('#list')
 await p.fill('input','움브라');assert.equal(await p.locator('[data-pick]').count(),2)
 await click('[data-pick="10"]');await click('#list');await click('[data-pick="2"]')
 assert.deepEqual(await p.evaluate(()=>[history.at(-1).miss,history.at(-1).hint]),[1,true])
 await mode(2)
 for(const style of ['solo','auto','near']){
 await click('#task');await click('[data-style="'+style+'"]');await click('#back');await click('#close');await check()
 await click('#task');await click('[data-style="'+style+'"]')
 if(width===390&&height===844&&style==='near')await p.screenshot({path:'move.png'})
 await click('#keep');assert.equal(await p.locator('#keep').getAttribute('aria-pressed'),'true');await click('#apply')
 assert.deepEqual(await p.evaluate(()=>[item(10).pair,local().length,Model.gold(s),s.dusts.length]),[style==='near'?2:0,style==='solo'?1:2,2055,50])
 await click('#task');await click('#task');await click('#context');await check()
 }
 await mode(0);await click('#context')
 assert.equal(await p.evaluate(()=>new Set(s.dusts.map(d=>d.id)).size),50)
 await click('#reset');await check()
 if(reducedMotion==='reduce')assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
 assert.deepEqual(errors,[])
 console.log(width,height,'touch, search, undo and roster OK');await p.close()
 }
 }finally{await browser.close()}
})()
