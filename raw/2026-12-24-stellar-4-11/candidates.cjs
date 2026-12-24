const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),M=require('./fixture.cjs'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(2500)
 await p.addInitScript(a=>localStorage.setItem('stellar-410-home-v1',JSON.stringify(a)),M.fresh(50,true,false))
 await p.goto(require('url').pathToFileURL(require('path').resolve(process.env.RAW||'.','home-4-10.html')).href)
 await p.waitForTimeout(350)
 for(const uid of [3,2,49,50]){
 const t=await p.evaluate(uid=>{
 const target=places.find(d=>d.d.uid===uid),f=document.querySelector('#field').getBoundingClientRect()
 const candidates=[]
 for(const i of [-12,-6,0,6,12])for(const j of [-12,-6,0,6,12]){
 const x=Math.round(f.left+target.x+i),y=Math.round(f.top+target.y+j)
 const count=places.filter(d=>Math.abs(d.x+f.left-x)<21&&Math.abs(d.y+f.top-y)<21).length
 if(count>=2)candidates.push({x,y,count})
 }
 return candidates.sort((a,b)=>b.count-a.count)[0]||{x:target.x+f.left,y:target.y+f.top,count:1}
 },uid)
 assert(t);await p.touchscreen.tap(t.x,t.y);if(t.count>1)await p.waitForSelector('dialog[open] #pick'+uid)
 const count=await p.locator('dialog .item').count()
 if(uid===3)await p.screenshot({path:'candidates.png'})
 if(count)await p.tap('#pick'+uid);assert.equal(await p.locator('.pick').getAttribute('data-uid'),String(uid));console.log('PASS',uid,'candidates',count)
 }
 }finally{await b.close()}
})()
