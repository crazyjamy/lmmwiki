const {chromium}=require('../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
 for(const width of [320,390,360]){
  const p=await b.newPage({viewport:{width,height:760},reducedMotion:width===320?'reduce':'no-preference'})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(6500)
  const click=s=>p.locator(s).first().click()
  const storage=()=>p.evaluate(()=>JSON.stringify({...localStorage}))
  const gap=async(sec)=>p.evaluate(sec=>{awayAt36=Date.now()-sec*1000;return36()},sec)
  const home=async()=>{await p.evaluate(()=>window.scrollTo(0,0));await p.waitForFunction(()=>onScreen34&&!reading)}
  await p.goto(url+'#lab');await home()
  const passed=await p.evaluate(()=>{
   let cases=0
   for(const dt of [0,30,59,60,300,86399,86400,604800])for(let mask=0;mask<8;mask++){
    const plan=plan36(dt,mask&1,mask&2,mask&4?'gift':null)
    if(plan.first!==(dt<60?'continue':mask&1?'letter':mask&2?'pass':'idle'))throw Error('first')
    if(!!plan.memory!==(dt>=86400&&mask===4))throw Error('history')
    cases++
   }
   return cases
  })
  assert.equal(passed,64)
  await click('#open35');await click('[data-who="2"]');await click('#go35');await click('#close35')
  await click('#away36 summary')
  const before=await storage()
  for(const [dt,gold] of [[30,4],[300,79],[86400,480],[604800,480]]){
   await click('[data-gap="'+dt+'"]')
   assert((await p.innerText('#facts36')).includes(gold+'골드'))
   assert.equal((await p.innerText('#plan36')).includes('로제타'),dt>=86400)
  }
  assert.equal(before,await storage())
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(process.env.CAP36){await p.locator('#away36').scrollIntoViewIfNeeded();await p.screenshot({path:'/tmp/away'+width+'.png'})}
  await click('#mixed36');assert(!await p.evaluate(()=>spaced36))
  await click('#spaced36');assert(await p.evaluate(()=>spaced36))
  await home()
  await p.evaluate(()=>{quiet();t=6;answer34(2);recordPass({play:'roll',waiting:true})})
  await gap(30);assert(!await p.evaluate(()=>!!scene34))
  await p.evaluate(()=>{focusIndex=2;setGroup(false)})
  await gap(300);assert(!await p.evaluate(()=>!!scene34||!!meeting||together))
  await p.evaluate(()=>{focusIndex=0;setGroup(false)})
  assert.equal(await p.evaluate(()=>current36(300).first),'letter')
  await p.evaluate(()=>setGroup(true))
  const pending=await storage()
  await click('[data-gap="300"]');await click('#scene36')
  assert(await p.evaluate(()=>scene34&&!scene34.live))
  assert.equal(pending,await storage())
  await home();await p.evaluate(()=>quiet())
  await gap(300);await p.waitForFunction(()=>seen34===2)
  assert(await p.evaluate(()=>receipt.waiting))
  await p.evaluate(()=>quiet())
  await gap(86400);await p.waitForFunction(()=>!receipt.waiting)
  assert(!await p.isVisible('#reminder36'))
  await p.evaluate(()=>quiet())
  await gap(604800);await p.waitForFunction(()=>!!shown36)
  assert.match(await p.innerText('#reminder36'),/로제타/)
  await click('#reminder36');assert.match(await p.innerText('#body35'),/볼까지는 못 가렸어/)
  await click('#close35');await home();await gap(604800)
  assert(!await p.isVisible('#reminder36'))
  const log=await p.evaluate(()=>JSON.parse(localStorage.getItem('stellar35.journal.v1')))
  assert.deepEqual(log.people[2].cards,[1]);assert.deepEqual(log.stock,[4,4,4])
  assert.deepEqual(errors,[]);console.log(width,passed,'ok')
  await p.close()
 }
}finally{await b.close()}
})()
