const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[320,568],[390,844],[360,640],[430,932]].map(async([width,height])=>{
const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
p.setDefaultTimeout(3000)
const errors=[];p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
const ev=s=>p.evaluate(s),act=i=>p.locator('.actor').nth(i).click(),click=i=>p.locator('#dock button').nth(i).click()
await p.goto('file://'+__dirname+'/night.html')
async function fit(){assert(await ev('document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth'),width+' '+await ev('mode+" "+document.documentElement.scrollHeight'))}
await act(1);await click(0);await click(0);assert(await ev('!localStorage.getItem(key)&&mode==="choose"'))
await act(0);await fit()
if(width===390)await p.screenshot({path:'choose.png'})
await click(1);await ev('advance(3)');await fit();await p.click('#pause')
if(width===390)await p.screenshot({path:'teach.png'})
await p.click('#pause');await ev('advance(6)');await fit()
await p.reload();assert(await ev('mode==="gap"&&card.uid===0&&card.play===1'))
await ev('card.echo=1;card.late=false;card.flip=1')
await click(1);await ev('advance(15)');await fit()
if(width===320||width===390)await p.screenshot({path:width+'.png'})
await act(1);await act(0);assert(await ev('first.i===1&&document.querySelectorAll(".trail").length===1'))
await ev('advance(30)');await fit();await p.fill('textarea','<b>기억</b>');await click(0);await fit();await click(0);await click(0);await click(1);await fit()
assert(await ev('memo==="<b>기억</b>" && !rest.querySelector("b") && !localStorage.getItem(key)&&card.overlap===6'))
await click(1);await ev('advance(4)');await fit();await click(0);assert(await ev('!document.querySelector(".trail")'))
await click(1);assert(await ev('document.querySelector(".trail")!==null'))
if(width===390){
 const original=await b.newPage({offline:true})
 await original.goto('file://'+__dirname+'/../2026-12-24-stellar-6-2/night.html')
 const prior=await original.evaluate(()=>schedule(true,3))
 assert.deepEqual(await ev('events'),prior)
 for(const uid of [0,1]){
 const own=prior.filter(e=>e.who===uid),play=own.find(e=>e.start>=50&&e.kind===0)
 const times=Array.from({length:271},(_,i)=>i),begin=play.start+2
 console.log(uid,own.map(e=>e.start).join(','),'target',play.start,'full',times.filter(i=>i<=begin&&i+30>=begin+6).length,'any',times.filter(i=>i<begin+6&&i+30>begin).length)
 }
 await original.close()
}
const tests=await ev(`(()=>{
 let count=0
 for(let uid of [0,1])for(let game of [0,1])for(let echo of [0,1])for(let late of [true,false])for(let pos of [0,1]){
 start();chosen=uid;teach(game);advance(6);Object.assign(card,{echo,late,flip:pos});visit()
 if(target()!==[249,65][uid])throw Error("wrong time")
 let frames=0
 for(let j=0;j<60;j++){
 const tr=field.querySelectorAll('.trail')
 if(tr.length){if(tr.length!==1||!actors[uid].contains(tr[0]))throw Error("wrong actor");frames++}
 advance(.5)
 }
 if(frames!==(echo&&!late?12:0)||card.overlap!==(late?0:6))throw Error("wrong exposure")
 count++
 }
 for(let end of [3,14,24]){card.late=false;visit();advance(end);finish();if(card.overlap!==[0,2,6][[3,14,24].indexOf(end)])throw Error("partial")}
 return count
})()`)
assert.deepEqual(errors,[]);console.log(width,height,tests,'조건 및 조기 종료 3건 통과');await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
