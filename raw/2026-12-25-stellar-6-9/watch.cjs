const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([0,1].map(async play=>{
 const p=await b.newPage({viewport:{width:390,height:844},offline:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto('file://'+__dirname+'/night.html')
 const start=Date.now()
 const wait=async n=>p.waitForFunction(n=>state.time>=n,n,{timeout:320000})
 const snap=async label=>console.log(play,label,Date.now()-start,JSON.stringify(await p.evaluate(()=>({t:state.time,turns:state.turns,learned:state.learned,mem:state.mem,goal:state.goal,views:state.observed,pair:state.pair,log:state.log}))))
 await wait(30);await snap('30s')
 if(play){
 await p.locator('.actor').first().click()
 await p.locator('#dock button').nth(1).click()
 await wait(38);await p.click('#book');await p.locator('.grid button').nth(36).click();await p.locator('#panel button').first().click()
 await wait(58);await p.click('#close')
 await wait(97);await p.click('#journal');await wait(102);await p.click('#close')
 }
 await wait(120);await snap('120s')
 if(play){
 await p.locator('.actor').nth(1).click()
 await p.locator('#dock button').first().click()
 await wait(135);await p.click('#book');await p.locator('.grid button').nth(1).click();await p.locator('#panel button').first().click()
 }
 await wait(300);await snap('300s')
 assert.deepEqual(errors,[])
 assert(await p.evaluate(n=>n?state.learned>=2&&state.goal===36&&state.selected===0:state.turns===6,play))
 await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
