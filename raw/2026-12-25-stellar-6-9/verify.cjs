const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
p.setDefaultTimeout(5000)
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const ev=s=>p.evaluate(s),act=i=>p.locator('.actor').nth(i).click(),btn=i=>p.locator('#dock button').nth(i).click(),opt=i=>p.locator('#panel button').nth(i).click()
async function fit(){assert(await ev('document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight&&(!sheet.open||sheet.scrollHeight<=sheet.clientHeight+1)'),width+' '+await ev('document.documentElement.scrollHeight'))}
await p.goto('file://'+__dirname+'/night.html')
await ev('advance(2);render()');await fit()
if(width===320||width===390)await p.screenshot({path:width+'.png'})
await act(1);await btn(1);await btn(0);assert(await ev('!state.mem[1]&&!teaching'))
await act(0);await btn(1);await ev('advance(3);render()');await fit()
if(width===390)await p.screenshot({path:'teach.png'})
await ev('advance(3.1);render()');assert(await ev('state.mem[0]?.game===1&&!state.mem[1]'))
await p.click('#book');await fit()
assert.equal(await p.locator('.grid button').count(),50)
if(width===390)await p.screenshot({path:'book.png'})
await p.locator('.grid button').nth(36).click();const top=await ev('bookTop')
await opt(0);await opt(1);assert(await ev('state.goal===36&&state.observed===1&&Math.abs(panel.scrollTop-bookTop)<2'))
await ev('advance(89.4-state.time);render()');assert(await ev('current().learned&&current().from===0&&actors[0].querySelector(".trail .reply")!==null'))
await p.click('#close');if(width===390)await p.screenshot({path:'memory.png'})
await ev('advance(8);render()');assert(await ev('state.learned===1&&!state.mem[0].pending'))
await act(1);await btn(0);await ev('advance(6.1);render()')
await p.click('#away');await opt(0);await fit()
assert(await ev('state.selected===-1&&state.trace?.from===1&&state.trace.game===0&&state.learned===2'))
if(width===390)await p.screenshot({path:'return.png'})
await btn(0);await p.click('#journal');await fit();await p.click('#close');await p.click('#book')
await p.locator('.grid button').nth(1).click();await opt(0);assert(await ev('state.selected===0&&state.visits.at(-1).actions[0].kind==="수령"'))
await p.click('#menu');await opt(0);await p.locator('textarea').first().fill('다시 본 밤이');const dl=p.waitForEvent('download');await opt(0)
assert((await (await dl).suggestedFilename()).endsWith('.txt'));await p.click('#close')
await p.reload()
assert(await ev('state.goal===36&&state.mem[0].game===1&&state.mem[1].game===0&&state.visits.at(-1).route==="새로고침"'))
const data=await ev(`(()=>{
 const clear=()=>{state=fresh();teaching=pet=null;advance(0);controls();render()}
 clear()
 let centers=0,history=[]
 for(let j=0;j<=600;j++){
 if(j)advance(.5);render()
 if(j<600&&current()?.start===state.time)history.push([state.time,current().from,current().kind,current().to])
 for(let i=0;i<3;i++){
 const el=actors[i],r=el.getBoundingClientRect()
 if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.actor')!==el)throw Error('hit '+j+' '+i)
 centers++
 }
 }
 if(state.turns!==6||history.length!==18)throw Error('timeline')
 const counts=state.pair.slice()
 const windows=Array.from({length:271},(_,i)=>history.filter(e=>e[0]>=i&&e[0]+10<=i+30))
 let cases=0
 for(let i=0;i<3;i++)for(let g=0;g<2;g++)for(let gap of [5,300,604800]){
 clear();tap(i);teach(g);advance(6.1);leave();back('test',gap)
 if(gap===5&&(state.trace||state.learned))throw Error('short')
 if(gap===300&&!(state.trace?.from===i&&state.trace.game===g&&state.learned===1))throw Error('return')
 if(gap>86400&&(state.trace||state.learned!==1))throw Error('stale')
 if(state.mem.some((v,j)=>v&&i!==j))throw Error('other')
 cases++
 }
 clear();tap(0);teach(0);advance(3);leave();back('test',300);if(state.mem[0])throw Error('unfinished')
 clear();advance(2);tap(2);advance(9);if(state.turns)throw Error('interrupted')
 clear();advance(2);tap(1);advance(9);if(state.turns!==1)throw Error('spectator')
 clear();tap(1);teach(1);advance(6.1);leave();back('test',300);advance(30.1);render()
 if(state.trace||field.querySelector('.keepsake'))throw Error('expiry')
 return {centers,cases,counts,any:windows.filter(x=>x.length).length,duo:windows.filter(x=>x.some(e=>e[2]===0)).length,history}
})()`)
if(width===390)console.log(JSON.stringify(data))
await p.click('#menu');await opt(1);await opt(0);assert(await ev('!state.goal&&!state.mem.some(Boolean)&&!state.log.length'))
assert.deepEqual(errors,[])
console.log(width,height,data.centers,data.cases,'OK')
await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
