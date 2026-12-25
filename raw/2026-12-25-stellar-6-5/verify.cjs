const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const ev=s=>p.evaluate(s),fit=async()=>assert(await ev('document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth'),width+' '+await ev('phase+" "+document.documentElement.scrollHeight'))
await p.goto('file://'+__dirname+'/night.html')
await p.click('#pause');await ev('jump(2.5)');await fit()
if(width===320||width===390)await p.screenshot({path:width+'.png'})
await p.waitForTimeout(90);assert.equal(await ev('t'),2.5)
await ev('jump(30)');await fit()
await p.fill('textarea','<b>관찰</b>');await p.click('#next');await fit()
await p.locator('#dock button').nth(1).click();await p.click('#pause');await fit()
await p.click('#record');assert(await ev('!$("readout").querySelector("b")&&$("readout").textContent.includes(memo)&&interest==="달이"'))
await p.click('#close')
await p.locator('#rules button').nth(2).click()
await p.click('#again');assert.equal(await ev('t'),65)
await ev('jump(71.2)');await fit()
if(width===390)await p.screenshot({path:'split.png'})
await p.click('#leave');assert(await ev('actors[2].hidden&&cut.home===1'))
await ev('jump(75)');assert(await ev('!actors[2].hidden&&!cut'))
await ev('jump(3,true)');await p.locator('.actor').nth(2).click()
assert(await ev('cut.home===0&&actors[2].classList.contains("happy")'))
await ev('jump(16,true)');await p.locator('.actor').nth(2).click()
assert(await ev('actors[2].classList.contains("happy")&&!actors[2].classList.contains("social-nap")'))
const count=await ev(`(()=>{
 let cases=0
 for(let r=0;r<3;r++){
 choose(r)
 for(let e of plays){
 jump(e.start+6.2,true)
 if((+$('second').style.opacity>0)!==(ending(e,r)==='두 빛'))throw Error('split')
 if((+$('light').style.opacity>0)!==(r!==0))throw Error('return')
 for(let at of [.4,2.7,4.2,6.2,8.4]){
 for(const type of [0,1,2,3]){
 jump(e.start+at,true)
 const i=[e.from,e.to,e.to,3-e.from-e.to][type]
 interrupt(i,type===2)
 if(type===3){if(cut)throw Error('observer cancelled')}
 else{
 if(!cut||cut.home===i||actors[i].hidden!==(type===2))throw Error('interrupt')
 jump(e.start+at+1.5)
 if(+$('light').style.opacity>0||+$('second').style.opacity>0)throw Error('stale light')
 }
 jump(e.start+10)
 if(cut||actors.some(el=>el.hidden))throw Error('did not reset')
 cases++
 }
 }
 }
 }
 return cases
})()`)
assert.equal(count,360)
await ev('jump(300,true)');await p.click('#pause');assert(await ev('t<1&&!paused'))
if(width===390){
 const prior=await b.newPage({offline:true});await prior.goto('file://'+__dirname+'/../2026-12-24-stellar-6-2/night.html')
 assert.deepEqual(await prior.evaluate(()=>schedule(true,3)),await ev('events.map(({start,kind,from})=>({start,kind,who:from}))'));await prior.close()
 console.log(await ev(`(()=>{
 const pair=plays.map(e=>[e.from,e.to].sort().join(''))
 const seq=a=>[a.length-new Set(a).size,a.filter((v,j)=>v===a[j-1]).length]
 const window=Array.from({length:271},(_,i)=>plays.filter(e=>e.start>=i&&e.start+10<=i+30))
 return {pair,repeat:seq(pair),full:window.filter(a=>a.length).length,ends:labels.map((_,r)=>{const a=plays.map(e=>ending(e,r));return [seq(a),seq(a.map((v,j)=>pair[j]+v))]})}
})()`).then(x=>JSON.stringify(x)))
}
assert.deepEqual(errors,[]);console.log(width,height,count,'interrupt cases OK')
await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
