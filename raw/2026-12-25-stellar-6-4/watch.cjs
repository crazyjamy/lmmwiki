const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:390,height:844},offline:true})
await p.goto('file://'+__dirname+'/night.html')
const out=await p.evaluate(async()=>{
const start=performance.now(),answers=[],positions=[]
let prior=null
while(phase==='watch'&&performance.now()-start<39000){
const id=[0,1].find(i=>field.children[i].classList.contains('happy')&&Math.abs(seconds-(seconds<15?7:23))<1)
if(id!=null&&id!==prior){answers.push(id);positions.push(field.children[id].style.left)}
prior=id
await new Promise(r=>setTimeout(r,100))
}
return {ms:performance.now()-start,answers,positions,expected:plan.slice(0,2).map(e=>e.to),phase,blind,familiar,mirror}
})
console.log(JSON.stringify(out));assert.deepEqual(out.answers,out.expected);assert.equal(out.phase,'question')
}finally{await b.close()}
})()
