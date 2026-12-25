const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'), assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 if(process.env.REAL){const p=await b.newPage({viewport:{width:390,height:844},offline:true});await p.goto("file://"+__dirname+"/night.html");await p.waitForSelector("textarea",{timeout:35000});console.log("390 × 844 무입력 첫 질문",await p.evaluate(()=>elapsed),"ms");return}
 await Promise.all([[320,568],[390,844],[430,932],[360,640]].map(async ([width,height])=>{
 const p=await b.newPage({viewport:{width,height},reducedMotion:width===360?'reduce':'no-preference',offline:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto('file://'+__dirname+'/night.html')
 const ev=s=>p.evaluate(s),btn=i=>p.locator('#panel button').nth(i).click()
 await p.click('#pause');let t=await ev('elapsed');await p.waitForTimeout(130);assert.equal(await ev('elapsed'),t)
 await p.click('#pause')
 async function fit(){assert(await ev('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight'),width+' overflow '+await ev('document.documentElement.scrollHeight'))}
 for(let c of [0,1]){
 await ev('start('+c+')')
 for(let n of [0,1]){
 await fit()
 assert.equal(await ev('round'),n)
 assert(await ev('Array.from({length:121},(_,i)=>{draw(i/4);let [a,b]=[...document.querySelectorAll(".actor")].map(x=>x.getBoundingClientRect());return a.left>=0&&b.right<=innerWidth&&a.right<=b.left+1}).every(Boolean)'),'bounds '+width)
 if(width===390&&!c){await ev('elapsed=5300');await p.waitForTimeout(90);await p.screenshot({path:n?'blue.png':'moon.png'})}
 await ev('elapsed=30000');await p.waitForSelector('textarea');await fit()
 await p.fill('textarea','관찰');await btn(c?2:n)
 }
 await btn(1);assert((await p.inputValue('textarea')).includes('관찰'))
 }
 assert.deepEqual(errors,[]);console.log(width,height,'OK')
 await p.close()
 }))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
