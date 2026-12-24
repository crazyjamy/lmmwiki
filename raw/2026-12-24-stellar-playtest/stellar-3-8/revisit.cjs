const {chromium}=require('../dustgame/node_modules/playwright-core')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(path.resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
const start=Date.parse('2026-12-24T12:00:00+09:00')
const results=[]
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
for(const width of [320,390]){
 const p=await b.newPage({viewport:{width,height:760},hasTouch:true,isMobile:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(6000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(t=>{const offset=Number(sessionStorage.getItem('testOffset')||0);Date.now=()=>t+offset},start)
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar37.home.v1')))
 const go=async a=>{const sel=a[0]==='#'?a:(await p.isVisible('#sheet37')?'#sheet37 ':'')+'[data-do="'+a+'"]';await p.locator(sel).first().tap()}
 const reopen=async sec=>{
  // pagehide uses the prior frozen time, next document uses new time.
  await p.evaluate(sec=>sessionStorage.setItem('testOffset',String(sec*1000)),sec)
  await p.reload();await p.waitForFunction(()=>onScreen34)
 }
 await p.goto(url);await p.waitForFunction(()=>onScreen34)
 await go('#roll')
 await p.waitForFunction(()=>receipt?.waiting,null,{timeout:12500})
 for(const a of ['story','answer:0','close','gift','offer:0','give:0','close'])await go(a)
 const before=await state()
 for(const days of [1,7,30,90,365]){
  await reopen(days*86400)
  const view=await p.evaluate(()=>scene34?'letter':meeting?.visit==='open'?'pass':!document.querySelector('#reminder36').hidden?'memory':'idle')
  if(view==='letter')await p.waitForFunction(()=>seen34===1)
  if(view==='pass')await p.waitForFunction(()=>!receipt.waiting)
  if(view==='memory')await p.waitForFunction(()=>!!shown36)
  const s=await state()
  const gap=await p.evaluate(()=>gap36);assert.equal(gap,(days-([0,1,7,30,90][[1,7,30,90,365].indexOf(days)]))*86400);const report={width,days,gap,view,who:s.who,events:s.people[0].events,read:s.people[0].read,known:s.known.length,gold:s.gold,balances:s.people.map(v=>v.gold),stock:s.stock}
  results.push(report)
  assert.deepEqual(s.stock,before.stock);assert.deepEqual(s.log,before.log)
  assert.deepEqual(s.people[0].read,before.people[0].read)
  assert.deepEqual(s.people.map(v=>v.gold),[90,78,69])
  assert.equal(s.gold,60)
 }
 await go('trip');await go('depart:1')
 await reopen(372*86400);const pending=await state()
 assert.equal(pending.trip.r,1);assert.equal(pending.spark,6)
 assert(!await p.isVisible('#touch0'))
 await go('trip');await go('back');await go('close')
 const done=await state();assert.equal(done.spark,12);assert(done.people[0].after)
 await reopen(372*86400+1);assert.equal((await state()).spark,12)
 assert.deepEqual(errors,[])
 console.log(width,results.filter(r=>r.width===width).map(r=>r.view),'7d trip claimed once')
 await p.close()
}
fs.writeFileSync(path.join(__dirname,'revisit.json'),JSON.stringify(results,null,1))
}finally{await b.close()}
})()
