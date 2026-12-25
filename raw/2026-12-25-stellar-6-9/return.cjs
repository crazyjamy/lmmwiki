const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const ctx=await b.newContext({viewport:{width:390,height:844},offline:true})
const url='file://'+__dirname+'/night.html'
let p=await ctx.newPage();await p.goto(url)
await p.locator('.actor').first().click();await p.locator('#dock button').nth(1).click()
await p.waitForFunction(()=>!!state.mem[0])
await p.close({runBeforeUnload:true})
await new Promise(r=>setTimeout(r,96000))
p=await ctx.newPage();await p.goto(url)
const out=await p.evaluate(()=>({visit:state.visits.at(-1),trace:state.trace,log:state.log}))
console.log(JSON.stringify(out));assert.equal(out.trace.from,0);assert.equal(out.trace.game,1);assert.equal(out.visit.route,'다시 열기')
await p.locator('.actor').first().click();await p.click('#journal');await p.click('#close')
await p.waitForFunction(()=>state.trace===null,null,{timeout:35000})
const result=await p.evaluate(()=>({actions:state.visits.at(-1).actions,learned:state.learned,el:!!field.querySelector('.keepsake')}))
console.log(JSON.stringify(result));assert.equal(result.learned,1);assert(!result.el);assert.equal(result.actions[0].who,'u17')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
