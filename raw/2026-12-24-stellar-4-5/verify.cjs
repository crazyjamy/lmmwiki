const assert=require('node:assert/strict'),{chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const url=require('node:url').pathToFileURL(process.cwd()+'/merge-4-5.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 console.log(b.version())
 for(const [width,height,reducedMotion] of [[320,568,'reduce'],[390,844,'no-preference'],[360,740,'no-preference'],[820,900,'no-preference']]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
 p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push('network')})
 const tap=id=>p.locator('#'+id).tap(),choose=k=>p.locator('[data-id="'+k+'"]').tap()
 const verifySize=async()=>{const info=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]);assert.deepEqual(info,[width,height])}
 const same=async()=>assert.equal(await p.evaluate(()=>JSON.stringify(base)),orig)
 const size=width===390||width===320
 await p.goto(url)
 const orig=await p.evaluate(()=>JSON.stringify(base))
 await p.evaluate(()=>{localStorage.setItem('tiny-dust-club-v1','untouched');localStorage.setItem('stellar-44-personal-v1','untouched')})
 assert.equal(await p.isDisabled('#review'),true)
 await verifySize()
 if(size)await p.screenshot({path:width+'-before.png'})
 await tap('both');await tap('done');await same()
 for(const m of [1,0,2])for(const k of [2,10]){
 await p.selectOption('#mode',String(m))
 await choose(12-k);await tap('review');await tap('flip')
 assert.equal(await p.evaluate(()=>kept),k)
 if(size&&m===1&&k===2)await p.screenshot({path:width+'-preview.png'})
 await tap('cancel');await same()
 assert.equal(await p.evaluate(()=>localStorage.getItem(key)),null)
 await tap('review')
 await p.evaluate(()=>{let c=q('#confirm');c.click();c.click()})
 await verifySize()
 const actual=await p.evaluate(()=>[result.s.dusts.length,result.s.dusts[0].uid,result.s.gold,result.s.sparkles,result.s.dusts[0].readStories,result.s.zones.current,current])
 assert.deepEqual(actual,[1,k,132,6,[0,2],k===2?0:1,k])
 await same()
 const snap=await p.evaluate(()=>JSON.stringify(result))
 await tap('show');assert.equal(await p.evaluate(()=>current),m===2?12-k:k)
 await tap('record');await tap('close')
 if(m===1){
 await tap('memory')
 if(size&&k===2)await p.screenshot({path:width+'-archive.png'})
 await tap('leave');assert.equal(await p.evaluate(()=>current),k)
 await tap('memory');await tap('teach');await tap('abort')
 assert.equal(await p.evaluate(()=>switched),false)
 await tap('memory');await tap('teach')
 await p.waitForFunction(()=>switched&&!dialog.open,null,{timeout:6500})
 assert.equal(await p.evaluate(()=>current),12-k)
 if(size&&k===2)await p.screenshot({path:width+'-after.png'})
 }else assert.equal(await p.locator('#memory').count(),0)
 await p.reload()
 assert.equal(await p.evaluate(()=>current),m===1?12-k:k)
 assert.equal(await p.evaluate(()=>JSON.stringify(result)),snap)
 if(m===1&&k===2){
 await tap('memory');await tap('teach')
 await p.waitForFunction(()=>!switched&&!dialog.open,null,{timeout:6500})
 assert.equal(await p.evaluate(()=>current),k)
 }
 await tap('reset');await tap('stay');await tap('reset');await tap('restart')
 await same();assert.equal(await p.evaluate(()=>localStorage.getItem(key)),null)
 await verifySize()
 }
 assert.deepEqual(await p.evaluate(()=>['tiny-dust-club-v1','stellar-44-personal-v1'].map(x=>localStorage.getItem(x))),['untouched','untouched'])
 assert.deepEqual(errors,[])
 console.log(width,height,reducedMotion,'OK six paths, swap, cancel, double confirm, archive, abort, relearn, reload, reset')
 await p.close()
 }
 }finally{await b.close()}
})()
