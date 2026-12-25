const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
const p=await browser.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const ev=s=>p.evaluate(s),fit=async()=>assert(await ev('document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth'),width+' '+await ev('phase+" "+document.documentElement.scrollHeight'))
await p.goto('file://'+__dirname+'/night.html')
await p.click('#pause');await ev('jump(4.7)');await fit()
if(width===320||width===390)await p.screenshot({path:width+'.png'})
await p.waitForTimeout(100);assert.equal(await ev('seconds'),4.7)
await ev('jump(30)');await fit()
await p.fill('textarea','<b>관찰</b>');await p.click('#next');await fit()
await p.locator('#dock button').last().click();await p.click('#pause');await fit()
await p.click('#record');assert(await ev('!$("readout").querySelector("b")&&$("readout").textContent.includes(memo)'))
await p.click('#close')
for(let r of [0,1,2]){
 await p.locator('#rules button').nth(r).click()
 await ev('jump(20.7)')
 if(width===390&&r===1)await p.screenshot({path:'second.png'})
 for(let layout=0;layout<4;layout++){
 await fit()
 assert(await ev('room==='+layout+'&&rule==='+r))
 const state=await ev(`(()=>{
 for(let e of plan){
 jump(e.start+5)
 const happy=[0,1].filter(i=>field.children[i].classList.contains('happy')&&!field.children[i].hidden)
 if(JSON.stringify(happy)!==JSON.stringify(e.to===null?[]:[e.to]))throw Error("reply")
 }
 for(let t of [0,14,29,31,60,114,200,299]){
 jump(t)
 if(room===3&&field.children[1-familiar].hidden!==(t<30))throw Error("new")
 }
 jump(300);return $('stats').textContent
 })()`)
 assert(state.startsWith('5:00'));await p.click('#room')
 }
}
await p.click('#pause');assert(await ev('seconds<1&&!paused'))
const totals=await ev(`(()=>{
let result=[]
for(let f of [0,1])for(let layout=0;layout<4;layout++)for(let r=0;r<3;r++){
 const list=build(r,layout,f),ids=list.map(e=>e.to)
 if(list.length!==10||list.some((e,i)=>e.start!==times[i]))throw Error('schedule')
 const counts=[f,1-f].map(k=>ids.filter(x=>x===k).length)
 if(layout===1&&counts.join()!= '0,10'||layout===2&&counts.join()!='0,0'||layout===0&&counts.join()!==['5,5','10,0','7,3'][r])throw Error('counts')
 if(!f)result.push([layout,r,counts,list.find(e=>e.to===1)?.start??null])
}
return result})()`)
if(width===390)console.log(JSON.stringify(totals))
assert.deepEqual(errors,[]);console.log(width,height,'12장면 × 10차례 · 24가지 배정 통과')
await p.close()
}))
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
