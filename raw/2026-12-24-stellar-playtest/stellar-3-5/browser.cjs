const {chromium}=require('../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [320,390,360]){
 const p=await b.newPage({viewport:{width,height:760},reducedMotion:width===320?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.setDefaultTimeout(3500)
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar35.journal.v1')))
 const click=x=>p.locator(x).first().click()
 const who=i=>click('[data-who="'+i+'"]'),mode=i=>click('[data-mode="'+i+'"]')
 let accept=false
 p.on('dialog',d=>accept?d.accept():d.dismiss())
 await p.goto(url);await click('#open35')
 await mode(1)
 for(let i=0;i<3;i++){
  await who(i);await click('#preview35')
  assert.equal(await read(),null)
  assert.match(await p.innerText('#status35'),[/옆에/,/한 바퀴/,/고마워/][i])
  if(width===320)assert.equal(await p.locator('#stars35').evaluate(x=>x.getAnimations({subtree:true}).length),0)
 }
 await mode(0)
 for(let i=0;i<3;i++){await who(i);await click('#go35')}
 await click('#compare35 summary')
 assert.equal(await p.locator('#compare35 .paper35').count(),3)
 assert.equal((await read()).people[0].after,false)
 if(process.env.CAPTURE35)await p.screenshot({path:'/tmp/journal35-'+width+'.png'})
 for(let i=0;i<3;i++){
  await who(i);await mode(2);await click('#read35');await mode(0)
  assert.equal((await read()).people[i].after,false)
  await p.selectOption('#route35',String([1,2,0][i]))
  await click('#go35');await click('#go35')
  const person=(await read()).people[i]
  assert(person.after);assert.equal(person.cards.length,i?2:1)
  assert(await p.locator('#journal35').evaluate(x=>x.scrollWidth<=x.clientWidth))
 }
 await mode(1)
 for(let i=0;i<3;i++){
  await who(i)
  if(i===1){await click('#give35');assert.equal((await read()).stock[0],3);accept=true}
  await click('#give35');assert(await p.isDisabled('#give35'))
  assert.equal((await read()).stock[0],3-i)
 }
 if(process.env.CAPTURE35)await p.screenshot({path:'/tmp/gift35-'+width+'.png'})
 await click('#close35');await p.reload()
 await click('#touch1');assert.match(await p.innerText('#reply34'),/한 바퀴/)
 assert((await read()).people[1].last.shown)
 await click('#touch0');assert.match(await p.innerText('#reply34'),/옆에/)
 await click('#open35');await mode(1);assert(await p.isDisabled('#give35'))
 await click('#archive35 summary');assert.match(await p.innerText('#history35'),/나한테 주는 거야/)
 await click('#journal35 > details:last-child summary');await click('#reset35');assert.equal((await read()).stock[0],4)
 assert.deepEqual(errors,[])
 console.log(width,'passed');await p.close()
 }
 }finally{await b.close()}
})()
