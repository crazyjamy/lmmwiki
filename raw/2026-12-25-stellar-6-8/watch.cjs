const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const url='file://'+__dirname+'/night.html'
await Promise.all([0,1].map(async g=>{
const ctx=await b.newContext({viewport:{width:390,height:844},offline:true})
let p=await ctx.newPage();p.on('pageerror',e=>console.error(e.message))
await p.goto(url);await p.locator('.actor').first().click();await p.locator('#dock button').last().click()
await p.waitForFunction(()=>phase==='away')
await p.evaluate(r=>{visit.group=r;visit.swap=0;save()},g)
await p.close({runBeforeUnload:true})
await new Promise(r=>setTimeout(r,78500))
p=await ctx.newPage();await p.goto(url)
const data=await p.evaluate(()=>({route:visit.route,span:visit.span,exists:!!document.querySelector('.keepsake'),text:sim?.text,phase}))
console.log(g,JSON.stringify(data));assert.equal(data.phase,'return');assert.equal(data.exists,!!g);assert(data.span>=75)
await p.waitForFunction(()=>phase==='answer',null,{timeout:35000})
const seen=await p.evaluate(()=>({elapsed:visit.elapsed,actions:visit.actions}))
console.log(g,JSON.stringify(seen));assert.equal(seen.elapsed,30);assert.equal(seen.actions.length,0)
await ctx.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
