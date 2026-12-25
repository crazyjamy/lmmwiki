const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([0,1,2].map(async r=>{
 const p=await b.newPage({viewport:{width:390,height:844},offline:true})
 await p.addInitScript(v=>{let j=0;Math.random=()=>j++===0?(v+.5)/3:.7},r)
 await p.goto('file://'+__dirname+'/night.html')
 const state=await p.evaluate(async()=>{
 const start=performance.now(),changes=[]
 while(phase==='watch'&&performance.now()-start<40000){
 const face=actors[0].dataset.face
 if(face!==changes.at(-1)?.[1])changes.push([+t.toFixed(2),face])
 await new Promise(r=>setTimeout(r,50))
 }
 return {rule,phase,ms:Math.round(performance.now()-start),changes}
 })
 console.log(JSON.stringify(state))
 assert.equal(state.rule,r);assert.equal(state.phase,'answer')
 assert.deepEqual(state.changes.map(x=>x[1]),r?['base',r===1?'calm':'happy','base']:['base'])
 await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
