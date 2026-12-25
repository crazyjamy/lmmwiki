const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([0,1].map(async g=>{
const p=await b.newPage({viewport:{width:390,height:844},offline:true})
await p.addInitScript(v=>{Math.random=()=>v},g?.8:.2)
await p.goto('file://'+__dirname+'/night.html')
await p.locator('.actor').first().click();await p.locator('#dock button').last().click()
await p.waitForFunction(()=>phase==='away')
await p.locator('#dock button').last().click()
const state=await p.evaluate(async()=>{
const start=performance.now(),changes=[]
while(phase==='return'&&performance.now()-start<40000){
 const s=$('subtitle').textContent
 if(changes.at(-1)?.[1]!==s)changes.push([+elapsed.toFixed(2),s])
 await new Promise(r=>setTimeout(r,80))
}
return {ms:Math.round(performance.now()-start),phase,changes,initial}
})
console.log(JSON.stringify(state));assert.equal(state.phase,'answer');assert.equal(state.initial.first,null);assert.equal(state.initial.bookAt,null);assert.equal(state.changes.length,1+g)
await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
