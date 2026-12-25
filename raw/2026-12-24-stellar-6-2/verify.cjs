const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[360,640],[430,932]]){
 const p=await browser.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto('file://'+__dirname+'/night.html')
 const ev=s=>p.evaluate(s)
 await p.click('#pause');let stopped=await ev('t');await p.waitForTimeout(120);assert.equal(await ev('t'),stopped)
 if(width===390){
 const report=await ev(`[0,1,2].map(v=>{
 let a=schedule(v,3,v===2)
 const windows=Array.from({length:271},(_,i)=>a.filter(e=>e.start>=i&&e.start+10<=i+30))
 const longGap=l=>Math.max(...l.map((x,i)=>x.start-(i?l[i-1].start+10:0)),300-l.at(-1).start-10)
 return {mode:'ABC'[v],full:windows.filter(x=>x.length).length,two:windows.filter(x=>x.length>1).length,
 samePrevious:a.filter((e,i)=>e.kind===a[i-1]?.kind).length,sameThird:a.filter((e,i)=>e.kind===a[i-3]?.kind).length,
 maxGap:longGap(a),perStar:[0,1,2].map(i=>({name:ids[i],maxGap:longGap(a.filter(e=>e.who===i)),repeats:a.filter(e=>e.who===i).filter((e,j,l)=>l[j-1]?.kind===e.kind).length,full:windows.filter(w=>w.some(e=>e.who===i)).length,counts:[0,1,2].map(k=>a.filter(e=>e.who===i&&e.kind===k).length)}))}
 })`)
 for(const x of report){assert.equal(x.full,271);for(const i of x.perStar)assert.deepEqual(i.counts,[2,2,2])}
 console.log(JSON.stringify(report,null,2))
 }
 for(let mode of ['a','b','c'])for(let count of [3,1]){
 if(await ev('n')!==count)await p.click('#group')
 await p.click('#'+mode)
 const res=await ev(`(()=>{
 let hits=0,bad=0,frames=0,active=0
 for(let j=0;j<=600;j++){
 seek(j/2);frames++
 if(document.documentElement.scrollHeight>innerHeight||document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+document.documentElement.scrollHeight)
 let live=actors.filter(a=>a.dataset.state!=='-1')
 if(live.length>1)throw Error('two events')
 active+=live.length
 for(let a of actors){const r=a.getBoundingClientRect();hits++;if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.actor')!==a)bad++}
 }
 return {frames,hits,bad,active}})()`)
 assert.equal(res.bad,0);assert.equal(res.active,360)
 console.log(width,mode,count,res)
 for(let i=0;i<count;i++){await p.locator('.actor').nth(i).click();assert.equal(await ev('selected'),i)}
 await ev('seek(4);selected=-1;draw()')
 if(mode==='b'&&count===3&&[320,390].includes(width))await p.screenshot({path:width+'.png'})
 if(mode==='b'&&count===1&&width===390){await ev('seek(18)');await p.screenshot({path:'rest.png'})}
 }
 await p.click('#group');await p.click('#jump');assert(await ev('t<=270'))
 await p.locator('.actor').nth(1).click();await ev('seek(123)');await p.click('#a');assert(await ev('t===123 && selected===1'))
 await p.click('#pause');await p.click('#open');await p.waitForTimeout(350);await p.click('#back');await p.click('#take')
 assert(await ev('t>123.3 && selected===1 && b===false'))
 await ev('seek(299.9)');await p.waitForFunction(()=>t===300)
 await p.click('#pause');assert(await ev('t<1 && !paused'))
 assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
