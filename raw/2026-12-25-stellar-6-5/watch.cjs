const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([0,1].map(async r=>{
 const p=await b.newPage({viewport:{width:390,height:844},offline:true})
 await p.addInitScript(v=>{Math.random=()=>v},r?.8:.2)
 await p.goto('file://'+__dirname+'/night.html')
 const result=await p.evaluate(async()=>{
 const start=performance.now(),states=[]
 while(phase==='watch'&&performance.now()-start<40000){
 const s=actors.map(el=>el.classList.contains('happy')?'웃음':el.classList.contains('social-nap')?'잠':'·').join(' ')
 if(s!==states.at(-1)?.[1])states.push([t.toFixed(2),s])
 await new Promise(r=>setTimeout(r,80))
 }
 return {phase,rule,ms:Math.round(performance.now()-start),states}
 })
 console.log(JSON.stringify(result));assert.equal(result.rule,r);assert.equal(result.phase,'answer')
 assert.equal(result.states.filter(s=>s[1].startsWith('웃음')).length,r+1)
 await p.close()
 }))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
