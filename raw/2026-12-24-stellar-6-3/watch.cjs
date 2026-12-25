const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:390,height:844},offline:true})
await p.goto('file://'+__dirname+'/night.html')
await p.locator('.actor').nth(1).click()
await p.locator('#dock button').nth(0).click()
await p.waitForFunction(()=>mode==='gap')
await p.evaluate(()=>{card.echo=1;card.late=false;card.flip=1})
await p.locator('#dock button').last().click()
const res=await p.evaluate(async()=>{
 let time=performance.now(),changes=[],prev=-1
 while(mode==='watch'&&performance.now()-time<40000){
 let who=actors.findIndex(a=>a.querySelector('.trail'))
 if(who!==prev){changes.push([elapsed,who]);prev=who}
 await new Promise(r=>setTimeout(r,100))
 }
 return {changes,ms:performance.now()-time,mode,first}
})
console.log(JSON.stringify(res))
assert.equal(res.mode,'answer');assert.equal(res.first,null);assert.deepEqual(res.changes.map(c=>c[1]),[1,-1])
}finally{await b.close()}
})()
